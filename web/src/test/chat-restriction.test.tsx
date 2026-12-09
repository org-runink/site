import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const config = vi.hoisted(() => ({
  value: { assistant: { endpoint: "https://chat.example.org" }, contact: null } as {
    assistant: { endpoint: string } | null;
    contact: null;
  },
}));
vi.mock("@/lib/site-config", async (orig) => ({
  ...(await orig<typeof import("@/lib/site-config")>()),
  loadSiteConfig: () => Promise.resolve(config.value),
}));

import { HomeAssistants } from "@/components/home/HomeAssistants";
import { askPulseAssistant, askRuninkAssistant } from "@/lib/assistant-client";
import { isChatRestricted, resetChatRestriction } from "@/lib/chat-restriction";

const turns = [{ role: "user" as const, content: "Tell me about PULSE" }];
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
const NEUTRAL = "I can't continue this chat; you can leave your details for a person.";

beforeEach(() => {
  resetChatRestriction();
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  resetChatRestriction();
});

describe("the restricted field", () => {
  it("is true only when the service says true; absent or anything else is false", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(json({ reply: "a", restricted: true }))
        .mockResolvedValueOnce(json({ reply: "b", restricted: false }))
        .mockResolvedValueOnce(json({ reply: "c" }))
        .mockResolvedValueOnce(json({ reply: "d", restricted: "true" }))
        .mockResolvedValueOnce(json({ reply: "e", restricted: 1 })),
    );
    const out = [];
    for (let i = 0; i < 5; i++)
      out.push((await askPulseAssistant({ data: { messages: turns } })).restricted);
    expect(out).toEqual([true, false, false, false, false]);
  });

  it("ignores fields it does not know", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        json({
          reply: "hello",
          persona: "pulse",
          future_field: { a: 1 },
          tools: ["x"],
          extra: 7,
        }),
      ),
    );
    const r = await askPulseAssistant({ data: { messages: turns } });
    expect(r.reply).toBe("hello");
    expect(r.error).toBeNull();
    expect(r.restricted).toBe(false);
  });
});

describe("error bodies", () => {
  it.each([
    [400, { error: "kind" }],
    [400, { error: "invalid", field: "messages" }],
    [403, { error: "origin" }],
    [413, { error: "too_large" }],
    [415, { error: "content_type" }],
  ])(
    "%i is the neutral 'not available right now' state with the address, and never names a field",
    async (status, body) => {
      vi.stubGlobal("fetch", vi.fn().mockResolvedValue(json(body, status)));
      const r = await askRuninkAssistant({ data: { messages: turns } });
      expect(r.reply).toBeNull();
      expect(r.error).toBe(
        "The assistant is not available right now. Please write to contact@runink.org.",
      );
      expect(r.error).not.toMatch(/origin|invalid|kind|field|messages/i);
    },
  );

  it("429 names the wait, 503 says not available yet", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(json({ error: "rate_limited", retry_after: 7 }, 429))
        .mockResolvedValueOnce(json({ error: "unavailable" }, 503)),
    );
    expect((await askRuninkAssistant({ data: { messages: turns } })).error).toContain("7 seconds");
    expect((await askRuninkAssistant({ data: { messages: turns } })).error).toContain(
      "not available yet",
    );
  });

  it("a body that is not JSON still gives the neutral state", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("oops", { status: 403 })));
    expect((await askRuninkAssistant({ data: { messages: turns } })).error).toContain(
      "not available right now",
    );
  });
});

describe("a restricted conversation in the panel", () => {
  async function openPulse() {
    render(<HomeAssistants />);
    fireEvent.click(screen.getByRole("button", { name: "Open product chatbots" }));
    fireEvent.click(screen.getByRole("button", { name: /PULSE/ }));
  }
  async function ask(text: string) {
    fireEvent.change(await screen.findByLabelText("Your question"), { target: { value: text } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
  }

  it("shows the neutral reply and then only the request form, with the chat input gone", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(json({ reply: NEUTRAL, persona: "pulse", restricted: true })),
    );
    await openPulse();
    await ask("anything");
    expect(await screen.findByText(NEUTRAL)).toBeInTheDocument();
    expect(await screen.findByLabelText("Your name")).toBeInTheDocument();
    expect(screen.queryByLabelText("Your question")).toBeNull();
    expect(screen.queryByRole("tab")).toBeNull();
    expect(isChatRestricted()).toBe(true);
  });

  it("never mentions detection, flagging or defences", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(json({ reply: NEUTRAL, persona: "pulse", restricted: true })),
    );
    await openPulse();
    await ask("anything");
    await screen.findByLabelText("Your name");
    const text = document.body.textContent ?? "";
    expect(text).not.toMatch(
      /detect|flag|attack|abuse|suspicious|defen[cs]e|security|honeypot|blocked|banned|monitor/i,
    );
  });

  it("stays restricted across a new panel in the same tab, without any request", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(json({ reply: NEUTRAL, restricted: true })));
    await openPulse();
    await ask("anything");
    await screen.findByLabelText("Your name");
    cleanup();
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await openPulse();
    expect(await screen.findByLabelText("Your name")).toBeInTheDocument();
    expect(screen.queryByLabelText("Your question")).toBeNull();
    expect(screen.getByText(/leave your details for a person/)).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("an unrestricted answer leaves the chat input in place", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(json({ reply: "PULSE is a CRM." })));
    await openPulse();
    await ask("What is PULSE?");
    expect(await screen.findByText("PULSE is a CRM.")).toBeInTheDocument();
    expect(screen.getByLabelText("Your question")).toBeInTheDocument();
    expect(isChatRestricted()).toBe(false);
  });

  it("a 403 shows the neutral state and the address, and keeps the chat input", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(json({ error: "origin" }, 403)));
    await openPulse();
    await ask("hello");
    await waitFor(() =>
      expect(screen.getAllByText(/not available right now/).length).toBeGreaterThan(0),
    );
    expect(
      screen.getAllByRole("link", { name: "contact@runink.org" })[0]?.getAttribute("href"),
    ).toBe("mailto:contact@runink.org");
    expect(isChatRestricted()).toBe(false);
  });
});

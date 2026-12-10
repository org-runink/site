import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const config = vi.hoisted(() => ({
  value: { assistant: null, contact: null } as {
    assistant: { endpoint: string } | null;
    contact: null;
  },
}));
vi.mock("@/lib/site-config", async (orig) => ({
  ...(await orig<typeof import("@/lib/site-config")>()),
  loadSiteConfig: () => Promise.resolve(config.value),
}));

import { HomeAssistants } from "@/components/home/HomeAssistants";
import {
  NOT_AVAILABLE_NOW,
  TYPING_FLOOR_MS,
  askRuninkAssistant,
  sendInquiry,
  withTypingFloor,
} from "@/lib/assistant-client";

const turns = [{ role: "user" as const, content: "What does Runink build?" }];

beforeEach(() => {
  config.value = { assistant: null, contact: null };
});
afterEach(() => {
  vi.unstubAllGlobals();
});

describe("product chatbot picker", () => {
  it("offers Runink, FACE, PULSE, TIDDE, RIVER and RUNI, and no LUNA", () => {
    render(<HomeAssistants />);
    fireEvent.click(screen.getByRole("button", { name: "Open product chatbots" }));
    const names = screen.getAllByRole("button").map((b) => b.textContent ?? "");
    for (const n of ["RUNINK", "FACE", "PULSE", "TIDDE", "RIVER", "RUNI"])
      expect(names.some((t) => t.includes(n))).toBe(true);
    expect(names.some((t) => /luna/i.test(t))).toBe(false);
  });
});

describe("while the service is not configured", () => {
  it("the Runink assistant says it is not available and links the address", async () => {
    render(<HomeAssistants />);
    fireEvent.click(screen.getByRole("button", { name: "Open product chatbots" }));
    fireEvent.click(screen.getByRole("button", { name: /RUNINK/ }));
    const notice = await screen.findByRole("status");
    expect(notice).toHaveTextContent("not available yet");
    expect(
      screen.getAllByRole("link", { name: "contact@runink.org" })[0]?.getAttribute("href"),
    ).toBe("mailto:contact@runink.org");
  });

  it("the PULSE assistant says the same when a question is asked", async () => {
    render(<HomeAssistants />);
    fireEvent.click(screen.getByRole("button", { name: "Open product chatbots" }));
    fireEvent.click(screen.getByRole("button", { name: /PULSE/ }));
    fireEvent.change(screen.getByLabelText("Your question"), {
      target: { value: "What is PULSE?" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    await waitFor(
      () => expect(screen.getAllByText(/not available yet/).length).toBeGreaterThan(0),
      { timeout: TYPING_FLOOR_MS + 2500 },
    );
  });

  it("an information request is never reported as received or sent", async () => {
    render(<HomeAssistants />);
    fireEvent.click(screen.getByRole("button", { name: "Open product chatbots" }));
    fireEvent.click(screen.getByRole("button", { name: /RUNINK/ }));
    fireEvent.click(await screen.findByRole("tab", { name: "Information request" }));
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Ada" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ada@example.org" } });
    fireEvent.change(screen.getByLabelText("What would you like to know?"), {
      target: { value: "Please send an overview." },
    });
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(screen.getByRole("button", { name: "Send request" }));
    expect(await screen.findByText(/Requests are not available yet/)).toBeInTheDocument();
    expect(screen.queryByText(/received/i)).toBeNull();
    expect(screen.queryByText(/emailed|sent to/i)).toBeNull();
  });

  it("the form shows field errors and sends nothing when invalid", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<HomeAssistants />);
    fireEvent.click(screen.getByRole("button", { name: "Open product chatbots" }));
    fireEvent.click(screen.getByRole("button", { name: /RUNINK/ }));
    fireEvent.click(await screen.findByRole("tab", { name: "Information request" }));
    fireEvent.click(screen.getByRole("button", { name: "Send request" }));
    expect(await screen.findByText("Enter your name.")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("with the service configured", () => {
  beforeEach(() => {
    config.value = { assistant: { endpoint: "https://chat.example.org/" }, contact: null };
  });

  it("posts the site-chat message shape and reads only the reply", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          reply: "We build FACE.",
          // Anything else in the body is ignored by the page, whatever it says.
          persona: "reception",
          notice: "I'm bringing in our PULSE specialist for this.",
          tools: ["ask_a_person"],
          disclosed: true,
          restricted: true,
        }),
        { status: 200 },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);
    const r = await askRuninkAssistant({ data: { messages: turns } });
    expect(r).toEqual({ reply: "We build FACE.", error: null });
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://chat.example.org/site-chat/runink/v1/message");
    const body = JSON.parse(String(init.body));
    expect(body.kind).toBe("reception");
    expect(body.messages).toEqual(turns);
    expect(["en", "fr", "es", "pt"]).toContain(body.lang);
    expect(typeof body.page).toBe("string");
    expect(new Headers(init.headers).get("x-runink-site-key")).toBeNull();
  });

  it("sends at most the latest 20 messages", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response(JSON.stringify({ reply: "ok" }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    await askRuninkAssistant({
      data: {
        messages: Array.from({ length: 25 }, (_, i) => ({
          role: "user" as const,
          content: `q${i}`,
        })),
      },
    });
    expect(
      JSON.parse(String((fetchMock.mock.calls[0] as [string, RequestInit])[1].body)).messages,
    ).toHaveLength(20);
  });

  it("maps 503 to not available and 429 to a wait message", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(
          new Response(JSON.stringify({ error: "unavailable" }), { status: 503 }),
        )
        .mockResolvedValueOnce(
          new Response(JSON.stringify({ error: "rate_limited", retry_after: 12 }), { status: 429 }),
        ),
    );
    expect((await askRuninkAssistant({ data: { messages: turns } })).error).toContain(
      "not available yet",
    );
    expect((await askRuninkAssistant({ data: { messages: turns } })).error).toContain("12 seconds");
  });

  it("shows every other 4xx as the one neutral state, with no status or reason", async () => {
    for (const status of [400, 403, 404, 413, 415, 422]) {
      vi.stubGlobal(
        "fetch",
        vi
          .fn()
          .mockResolvedValue(
            new Response(JSON.stringify({ error: "bad_request", field: "messages" }), { status }),
          ),
      );
      const r = await askRuninkAssistant({ data: { messages: turns } });
      expect(r).toEqual({ reply: null, error: NOT_AVAILABLE_NOW });
      expect(r.error).not.toMatch(/bad_request|messages|origin|\b4\d\d\b/i);
    }
  });

  it("holds every result back to the typing floor, errors included", async () => {
    vi.useFakeTimers();
    try {
      let done = false;
      const p = withTypingFloor(Promise.resolve("fast")).then((v) => {
        done = true;
        return v;
      });
      await vi.advanceTimersByTimeAsync(TYPING_FLOOR_MS - 1);
      expect(done).toBe(false);
      await vi.advanceTimersByTimeAsync(1);
      expect(await p).toBe("fast");

      const failed = withTypingFloor(Promise.reject(new Error("boom")));
      const caught = failed.catch((e: Error) => e.message);
      await vi.advanceTimersByTimeAsync(TYPING_FLOOR_MS - 1);
      let settled = false;
      void caught.then(() => (settled = true));
      await vi.advanceTimersByTimeAsync(0);
      expect(settled).toBe(false);
      await vi.advanceTimersByTimeAsync(1);
      expect(await caught).toBe("boom");
    } finally {
      vi.useRealTimers();
    }
  });

  it("the panel keeps chat and form open whatever the reply carries, and has no trap field", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(
          new Response(
            JSON.stringify({ reply: "A fixed reply.", restricted: true, notice: "n", tools: [] }),
            { status: 200 },
          ),
        ),
    );
    render(<HomeAssistants />);
    fireEvent.click(screen.getByRole("button", { name: "Open product chatbots" }));
    fireEvent.click(screen.getByRole("button", { name: /RUNINK/ }));
    fireEvent.change(screen.getByLabelText("Your question"), { target: { value: "Hello there" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    // The indicator is up while the floor runs, then only the reply text is shown.
    expect(await screen.findByText("Typing…")).toBeInTheDocument();
    expect(
      await screen.findByText("A fixed reply.", {}, { timeout: TYPING_FLOOR_MS + 2500 }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Your question")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Information request" }));
    expect(document.querySelector('input[name="website"]')).toBeNull();
    expect(document.querySelector(".asst-trap")).toBeNull();
    expect(screen.queryByText(/can't continue|restricted/i)).toBeNull();
    expect(sessionStorage.length).toBe(0);
  });

  it("reports an inquiry as received only on 202 with a reference", async () => {
    const fields = {
      name: "Ada",
      email: "ada@example.org",
      message: "Please send an overview.",
      consent: true as const,
    };
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({ reference: "RQ-123" }), { status: 202 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ reference: "RQ-124" }), { status: 200 }))
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ error: "unavailable" }), { status: 503 }),
      );
    vi.stubGlobal("fetch", fetchMock);
    expect(await sendInquiry(fields)).toEqual({ status: "received", reference: "RQ-123" });
    expect(await sendInquiry(fields)).toEqual({ status: "failed" });
    expect(await sendInquiry(fields)).toEqual({ status: "unavailable" });
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://chat.example.org/site-chat/runink/v1/inquiry");
    expect(JSON.parse(String(init.body))).toMatchObject({
      name: "Ada",
      kind: "reception",
      consent: true,
    });
  });
});

describe("page launchers", () => {
  it("opens the Runink assistant from the corner launcher and says so when it is not set up", async () => {
    const { RuninkLauncher } = await import("@/components/assistant/RuninkChatbot");
    render(<RuninkLauncher />);
    fireEvent.click(screen.getByRole("button", { name: "Open Runink assistant" }));
    expect(await screen.findByRole("dialog", { name: "Runink assistant" })).toBeTruthy();
  });

  it("opens the PULSE assistant from its launcher", async () => {
    const { PulseLauncher } = await import("@/components/pulse/PulseChatbot");
    render(<PulseLauncher />);
    fireEvent.click(screen.getByRole("button", { name: "Open PULSE assistant" }));
    expect(await screen.findByRole("dialog", { name: "PULSE assistant" })).toBeTruthy();
  });
});

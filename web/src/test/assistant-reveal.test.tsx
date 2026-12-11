import { act, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AssistantMessage } from "@/components/assistant/AssistantMessage";
import {
  closeMarkers,
  delayAfter,
  FOLLOW_THRESHOLD_PX,
  PAUSE_MAJOR_MS,
  PAUSE_MINOR_MS,
  TYPING_MIN_MS,
  WORD_TICK_MS,
  tokenize,
} from "@/components/assistant/reveal";
import { useReveal } from "@/components/assistant/useReveal";
import { TYPING_FLOOR_MS } from "@/lib/assistant-client";

function setReduced(on: boolean) {
  window.matchMedia = ((q: string) => ({
    matches: on,
    media: q,
    addEventListener: () => {},
    removeEventListener: () => {},
  })) as unknown as typeof window.matchMedia;
}

beforeEach(() => {
  vi.useFakeTimers();
  setReduced(false);
});
afterEach(() => {
  vi.useRealTimers();
  setReduced(false);
});

describe("reveal constants and helpers", () => {
  it("keeps the agreed numbers in one place", () => {
    expect([
      TYPING_MIN_MS,
      WORD_TICK_MS,
      PAUSE_MINOR_MS,
      PAUSE_MAJOR_MS,
      FOLLOW_THRESHOLD_PX,
    ]).toEqual([1500, 40, 160, 320, 48]);
    expect(TYPING_FLOOR_MS).toBe(TYPING_MIN_MS);
  });
  it("tokenizes into whole words and loses nothing", () => {
    const t = "Hello **big** world.\n\nNext";
    expect(tokenize(t).join("")).toBe(t);
    expect(tokenize(t)).toHaveLength(4);
  });
  it("pauses after punctuation", () => {
    expect(delayAfter("word ")).toBe(WORD_TICK_MS);
    expect(delayAfter("word, ")).toBe(WORD_TICK_MS + PAUSE_MINOR_MS);
    expect(delayAfter("word: ")).toBe(WORD_TICK_MS + PAUSE_MINOR_MS);
    expect(delayAfter("word. ")).toBe(WORD_TICK_MS + PAUSE_MAJOR_MS);
    expect(delayAfter("done?) ")).toBe(WORD_TICK_MS + PAUSE_MAJOR_MS);
    expect(delayAfter("word\n\n")).toBe(WORD_TICK_MS + PAUSE_MAJOR_MS);
  });
  it("closes open markers for display only", () => {
    expect(closeMarkers("a **bold")).toBe("a **bold**");
    expect(closeMarkers("a **")).toBe("a ");
    expect(closeMarkers("run `ls")).toBe("run `ls`");
    expect(closeMarkers("x\n```rs\nfn")).toBe("x\n```rs\nfn\n```");
    expect(closeMarkers("intro\n- ")).toBe("intro\n");
    expect(closeMarkers("plain text")).toBe("plain text");
  });
});

describe("useReveal", () => {
  it("shows one word, then one more per tick with the pauses", () => {
    const { result } = renderHook(() => useReveal("One, two three.", true));
    expect(result.current.shown).toBe("One, ");
    expect(result.current.revealing).toBe(true);
    act(() => void vi.advanceTimersByTime(WORD_TICK_MS + PAUSE_MINOR_MS - 1));
    expect(result.current.shown).toBe("One, ");
    act(() => void vi.advanceTimersByTime(1));
    expect(result.current.shown).toBe("One, two ");
    act(() => void vi.advanceTimersByTime(WORD_TICK_MS));
    expect(result.current.shown).toBe("One, two three.");
    expect(result.current.revealing).toBe(false);
  });
  it("shows everything at once when not animated or under reduced motion", () => {
    expect(renderHook(() => useReveal("a b c", false)).result.current.shown).toBe("a b c");
    setReduced(true);
    const r = renderHook(() => useReveal("a b c", true)).result.current;
    expect(r.shown).toBe("a b c");
    expect(r.revealing).toBe(false);
  });
  it("stop shows the full text and reports done once", () => {
    const onDone = vi.fn();
    const { result } = renderHook(() => useReveal("a b c d", true, { onDone }));
    act(() => result.current.stop());
    expect(result.current.shown).toBe("a b c d");
    expect(onDone).toHaveBeenCalledTimes(1);
    act(() => void vi.advanceTimersByTime(5000));
    expect(onDone).toHaveBeenCalledTimes(1);
  });
  it("clears its timer on unmount", () => {
    const { unmount } = renderHook(() => useReveal("a b c d", true));
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe("AssistantMessage", () => {
  it("offers Show full answer only while revealing, and it works", () => {
    render(<AssistantMessage text="one two three four" animate />);
    expect(screen.queryByText(/four/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show full answer" }));
    expect(screen.getByText("one two three four")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Show full answer" })).toBeNull();
  });
  it("renders earlier messages at once with no control", () => {
    render(<AssistantMessage text="one two three four" animate={false} />);
    expect(screen.getByText("one two three four")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("renders an unfinished bold span without throwing", () => {
    render(<AssistantMessage text="a **bold phrase here" animate />);
    expect(screen.getByText(/a/)).toBeInTheDocument();
  });
});

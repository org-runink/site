import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";

const engine = vi.hoisted(() => {
  const handle = () => ({ pause: vi.fn(), revert: vi.fn() });
  const timeline = { add: vi.fn(), pause: vi.fn() };
  timeline.add.mockImplementation(() => timeline);
  return {
    set: vi.fn(),
    animate: vi.fn(() => handle()),
    createTimeline: vi.fn(() => timeline),
    createAnimatable: vi.fn(() => ({ x: vi.fn(), y: vi.fn(), revert: vi.fn() })),
    cleanInlineStyles: vi.fn(),
    stagger: vi.fn((n: number) => `stagger(${n})`),
    timeline,
  };
});
vi.mock("../motion/engine", () => engine);

import { fit } from "@/motion/fit";
import { MOTION } from "../motion/config";
import { REDUCED_QUERY, reducedMotion } from "../motion/reduced";
import { startHomeMotion } from "../motion/home";

function mockMedia(reduced: boolean, finePointer = true) {
  window.matchMedia = vi.fn((query: string) => ({
    matches: query === REDUCED_QUERY ? reduced : finePointer,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
    onchange: null,
  })) as unknown as typeof window.matchMedia;
}

const PAGE = `
  <section class="hero">
    <div class="hero-copy">
      <span class="sovereign-label">label</span>
      <h1>Title</h1>
      <p>Line</p>
      <div class="home-hero-actions"><a data-motion="magnetic">a</a></div>
    </div>
    <div class="hero-bottom">strip</div>
  </section>
  <div class="cycle-grid" data-motion="reveal"><article>1</article><article>2</article></div>
  <svg><foreignObject class="facility-plaque-space"></foreignObject></svg>`;

let observers: Array<{ cb: IntersectionObserverCallback; el: Element[] }> = [];

beforeEach(() => {
  document.body.innerHTML = PAGE;
  observers = [];
  Object.values(engine).forEach(
    (f) => typeof f === "function" && "mockClear" in f && f.mockClear(),
  );
  engine.timeline.add.mockClear();
  engine.timeline.pause.mockClear();
  (globalThis as { IntersectionObserver: unknown }).IntersectionObserver = class {
    private record: { cb: IntersectionObserverCallback; el: Element[] };
    constructor(cb: IntersectionObserverCallback) {
      this.record = { cb, el: [] };
      observers.push(this.record);
    }
    observe(el: Element) {
      this.record.el.push(el);
    }
    unobserve() {}
    disconnect() {}
  };
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("the motion config", () => {
  it("has only positive timings, whole-number staggers and a single easing curve", () => {
    for (const ms of Object.values(MOTION.duration)) expect(ms).toBeGreaterThan(0);
    for (const ms of Object.values(MOTION.stagger)) expect(Number.isInteger(ms)).toBe(true);
    expect(MOTION.ease).toMatch(/^cubicBezier\(/);
  });

  it("ends the sign's power-on at full brightness", () => {
    expect(MOTION.neon.steps.at(-1)).toBe(1);
    for (const step of MOTION.neon.steps) {
      expect(step).toBeGreaterThanOrEqual(0);
      expect(step).toBeLessThanOrEqual(1);
    }
  });

  it("keeps the magnet within a small, bounded pull", () => {
    expect(MOTION.magnet.pull).toBeGreaterThan(0);
    expect(MOTION.magnet.pull).toBeLessThan(0.5);
    expect(MOTION.magnet.max).toBeLessThanOrEqual(16);
  });
});

describe("reduced motion", () => {
  it("is reported when the reader asks for it", () => {
    mockMedia(true);
    expect(reducedMotion()).toBe(true);
    mockMedia(false);
    expect(reducedMotion()).toBe(false);
  });

  it("starts nothing and touches nothing, so the page stays the finished page", () => {
    mockMedia(true);
    const before = document.body.innerHTML;
    const stop = startHomeMotion(document);
    expect(engine.set).not.toHaveBeenCalled();
    expect(engine.animate).not.toHaveBeenCalled();
    expect(engine.createTimeline).not.toHaveBeenCalled();
    expect(engine.createAnimatable).not.toHaveBeenCalled();
    expect(observers).toHaveLength(0);
    expect(document.body.innerHTML).toBe(before);
    expect(() => stop()).not.toThrow();
  });
});

describe("with motion allowed", () => {
  beforeEach(() => mockMedia(false));

  it("hides nothing until the moment it plays, and the hero plays in order", () => {
    const stop = startHomeMotion(document);
    // The reveal group is not armed until it is seen.
    const articles = document.querySelectorAll(".cycle-grid article");
    expect(articles).toHaveLength(2);
    const armedGroups = engine.set.mock.calls.filter(
      ([targets]) => Array.isArray(targets) && targets.includes(articles[0]),
    );
    expect(armedGroups).toHaveLength(0);
    // The hero is armed at play, with opacity and transform only, and five steps are queued.
    expect(engine.set).toHaveBeenCalledWith(expect.any(Array), {
      opacity: 0,
      translateY: fit(MOTION.distance.hero, window.innerWidth),
    });
    expect(engine.timeline.add).toHaveBeenCalledTimes(5);
    const offsets = engine.timeline.add.mock.calls.map((call) => (call as unknown[])[2]);
    expect(offsets).toEqual([0, 1, 2, 3, 4].map((i) => i * MOTION.stagger.hero));
    stop();
  });

  it("reveals a group the first time it is seen, with a stagger, then leaves it alone", () => {
    const stop = startHomeMotion(document);
    const record = observers[0];
    expect(record).toBeDefined();
    const group = document.querySelector(".cycle-grid") as Element;
    record!.cb(
      [{ isIntersecting: true, target: group } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    );
    expect(engine.set).toHaveBeenCalledWith(Array.from(group.children), {
      opacity: 0,
      translateY: fit(MOTION.distance.reveal, window.innerWidth),
    });
    expect(engine.animate).toHaveBeenCalledWith(
      Array.from(group.children),
      expect.objectContaining({
        opacity: 1,
        translateY: 0,
        duration: MOTION.duration.reveal,
        ease: MOTION.ease,
      }),
    );
    stop();
  });

  it("clears every inline style it set when stopped", () => {
    const sign = document.querySelector(".facility-plaque-space") as SVGElement;
    const h1 = document.querySelector("h1") as HTMLElement;
    sign.style.opacity = "0.4";
    h1.style.opacity = "0";
    h1.style.transform = "translateY(18px)";
    startHomeMotion(document)();
    expect(sign.style.opacity).toBe("");
    expect(h1.style.opacity).toBe("");
    expect(h1.style.transform).toBe("");
  });

  it("does not lean buttons toward the pointer on a touch screen", () => {
    mockMedia(false, false);
    startHomeMotion(document);
    expect(engine.createAnimatable).not.toHaveBeenCalled();
  });
});

describe("useHomeMotion", () => {
  it("never loads the motion code for a reader who prefers reduced motion", async () => {
    mockMedia(true);
    const started = vi.fn(() => () => {});
    vi.doMock("../motion/home", () => ({ startHomeMotion: started }));
    const { useHomeMotion } = await import("../motion/useHomeMotion");
    renderHook(() => useHomeMotion());
    await new Promise((r) => setTimeout(r, 20));
    expect(started).not.toHaveBeenCalled();
    vi.doUnmock("../motion/home");
  });

  it("starts it, and stops it on unmount, otherwise", async () => {
    mockMedia(false);
    const stop = vi.fn();
    const started = vi.fn(() => stop);
    vi.doMock("../motion/home", () => ({ startHomeMotion: started }));
    const { useHomeMotion } = await import("../motion/useHomeMotion");
    const { unmount } = renderHook(() => useHomeMotion());
    await waitFor(() => expect(started).toHaveBeenCalledTimes(1));
    unmount();
    expect(stop).toHaveBeenCalledTimes(1);
    vi.doUnmock("../motion/home");
  });
});

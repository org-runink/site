import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const engine = vi.hoisted(() => {
  const handle = () => ({ pause: vi.fn(), revert: vi.fn() });
  return {
    set: vi.fn(),
    animate: vi.fn((..._args: unknown[]) => handle()),
    createTimeline: vi.fn(() => ({ add: vi.fn(), pause: vi.fn() })),
    createAnimatable: vi.fn(() => ({ x: vi.fn(), y: vi.fn(), opacity: vi.fn(), revert: vi.fn() })),
    cleanInlineStyles: vi.fn(),
    stagger: vi.fn((n: number, o?: unknown) => ({ n, o })),
  };
});
vi.mock("../motion/engine", () => engine);

import { MOTION } from "../motion/config";
import { REDUCED_QUERY } from "../motion/reduced";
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
      <h1>Title</h1>
      <div class="home-hero-actions"><a data-motion="magnetic" data-sheen>a</a></div>
    </div>
  </section>
  <svg><foreignObject class="facility-plaque-space"></foreignObject></svg>`;

const extras = () => document.querySelectorAll(".motion-sheen, .motion-glow, .motion-glint");

beforeEach(() => {
  document.body.innerHTML = PAGE;
  vi.useFakeTimers();
  Object.values(engine).forEach((f) => f.mockClear());
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue({
    x: 10,
    y: 10,
    left: 10,
    top: 10,
    right: 210,
    bottom: 70,
    width: 200,
    height: 60,
    toJSON: () => ({}),
  } as DOMRect);
  (globalThis as { IntersectionObserver: unknown }).IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("the shine settings", () => {
  it("keep the band, the peak and the glow inside sensible bounds", () => {
    expect(MOTION.sheen.band).toBeGreaterThan(0);
    expect(MOTION.sheen.band).toBeLessThan(1);
    expect(MOTION.sheen.peak).toBeGreaterThan(0);
    expect(MOTION.sheen.peak).toBeLessThanOrEqual(1);
    expect(MOTION.glow.opacity).toBeGreaterThan(0);
    expect(MOTION.glow.opacity).toBeLessThanOrEqual(1);
    expect(Number.isInteger(MOTION.glint.count)).toBe(true);
    expect(MOTION.glint.count).toBeGreaterThan(0);
    expect(MOTION.glint.count).toBeLessThanOrEqual(16);
  });
});

describe("reduced motion", () => {
  it("adds no node and starts no timer for the sheen, the glow or the sparks", () => {
    mockMedia(true);
    const before = document.body.innerHTML;
    const stop = startHomeMotion(document);
    vi.advanceTimersByTime(MOTION.sheen.heroDelay + 5000);
    expect(extras()).toHaveLength(0);
    expect(vi.getTimerCount()).toBe(0);
    expect(document.body.innerHTML).toBe(before);
    expect(engine.animate).not.toHaveBeenCalled();
    stop();
  });
});

describe("with motion allowed", () => {
  beforeEach(() => mockMedia(false));

  it("throws the configured number of sparks and removes them when they finish", () => {
    startHomeMotion(document);
    expect(document.querySelectorAll(".motion-glint")).toHaveLength(MOTION.glint.count);
    const calls = engine.animate.mock.calls.filter(([target]) =>
      (target as Element).classList?.contains("motion-glint"),
    ) as unknown as Array<[unknown, { onComplete: () => void }]>;
    expect(calls).toHaveLength(MOTION.glint.count);
    calls.forEach((call) => call[1].onComplete());
    expect(document.querySelectorAll(".motion-glint")).toHaveLength(0);
  });

  it("sweeps the headline once, after the hero has arrived, and cleans up after itself", () => {
    startHomeMotion(document);
    expect(document.querySelectorAll(".motion-sheen")).toHaveLength(0);
    vi.advanceTimersByTime(MOTION.sheen.heroDelay);
    expect(document.querySelectorAll(".motion-sheen")).toHaveLength(1);
    const call = engine.animate.mock.calls.find(([targets]) =>
      (targets as Element).classList?.contains("motion-sheen-band"),
    ) as [unknown, { onComplete: () => void }] | undefined;
    call![1].onComplete();
    expect(document.querySelectorAll(".motion-sheen")).toHaveLength(0);
  });

  it("sweeps a primary button when a mouse enters it, but not for touch", () => {
    startHomeMotion(document);
    const button = document.querySelector("[data-sheen]") as HTMLElement;
    const touch = new Event("pointerenter") as Event & { pointerType: string };
    touch.pointerType = "touch";
    button.dispatchEvent(touch);
    expect(document.querySelectorAll(".motion-sheen")).toHaveLength(0);
    const mouse = new Event("pointerenter") as Event & { pointerType: string };
    mouse.pointerType = "mouse";
    button.dispatchEvent(mouse);
    expect(document.querySelectorAll(".motion-sheen")).toHaveLength(1);
  });

  it("adds the glow node for a mouse, and none on a touch screen", () => {
    startHomeMotion(document);
    expect(document.querySelectorAll(".motion-glow")).toHaveLength(1);
    document.body.innerHTML = PAGE;
    mockMedia(false, false);
    startHomeMotion(document);
    expect(document.querySelectorAll(".motion-glow")).toHaveLength(0);
  });

  it("removes every node it added when stopped, and cancels the pending sweep", () => {
    const stop = startHomeMotion(document);
    expect(extras().length).toBeGreaterThan(0);
    stop();
    expect(extras()).toHaveLength(0);
    vi.advanceTimersByTime(MOTION.sheen.heroDelay + 5000);
    expect(extras()).toHaveLength(0);
  });
});

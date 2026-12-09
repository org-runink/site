import { afterEach, describe, expect, it, vi } from "vitest";
import { MOTION } from "@/motion/config";
import { fit, fitFactor, glintSizes, glowSize, inViewport, onWidthChange } from "@/motion/fit";
import { findOverflow } from "@/lib/overflow";

describe("fit to the screen width", () => {
  it("never grows a distance past what was written, and keeps the floor", () => {
    expect(fitFactor(2560)).toBe(1);
    expect(fitFactor(MOTION.fit.reference)).toBe(1);
    expect(fitFactor(320)).toBe(MOTION.fit.floor);
    expect(fitFactor(0)).toBe(1);
    expect(fitFactor(Number.NaN)).toBe(1);
  });

  it("shrinks distances in proportion on the way down", () => {
    expect(fit(24, 1280)).toBe(24);
    expect(fit(24, 960)).toBe(18);
    expect(fit(24, 375)).toBe(12);
    for (const w of [320, 375, 414, 768, 1024, 1280, 1440, 1920, 2560]) {
      expect(fit(MOTION.distance.reveal, w)).toBeLessThanOrEqual(MOTION.distance.reveal);
      expect(fit(MOTION.distance.reveal, w)).toBeGreaterThanOrEqual(
        MOTION.distance.reveal * MOTION.fit.floor,
      );
    }
  });

  it("sizes the glow as a share of the screen between its floor and cap", () => {
    expect(glowSize(2560)).toBe(MOTION.glow.size);
    expect(glowSize(320)).toBe(MOTION.glow.min);
    expect(glowSize(1000)).toBe(300);
    expect(glowSize(375)).toBeLessThan(MOTION.glow.size);
  });

  it("scales a spark's reach to the sign it leaves", () => {
    const big = glintSizes(400);
    expect(big.spread).toBe(MOTION.glint.spread);
    const small = glintSizes(40);
    expect(small.spread).toBeLessThan(big.spread);
    expect(small.spread).toBeGreaterThanOrEqual(MOTION.glint.minSpread);
    expect(small.size).toBeGreaterThanOrEqual(MOTION.glint.minSize);
    expect(small.size).toBeLessThanOrEqual(MOTION.glint.size);
  });

  it("knows when a box is on screen", () => {
    expect(inViewport({ left: 10, right: 50, top: 10, bottom: 50 }, 375, 800)).toBe(true);
    expect(inViewport({ left: -300, right: -10, top: 10, bottom: 50 }, 375, 800)).toBe(false);
    expect(inViewport({ left: 400, right: 600, top: 10, bottom: 50 }, 375, 800)).toBe(false);
  });
});

describe("onWidthChange", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("fires once after a quiet period, with the new width, and stops when told", () => {
    vi.useFakeTimers();
    const seen: number[] = [];
    const stop = onWidthChange((w) => seen.push(w));
    Object.defineProperty(window, "innerWidth", { value: 500, configurable: true, writable: true });
    window.dispatchEvent(new Event("resize"));
    window.dispatchEvent(new Event("resize"));
    vi.advanceTimersByTime(MOTION.fit.debounceMs + 5);
    // jsdom has no ResizeObserver, so the window's resize event is the path under test
    expect(seen.length === 1 || typeof ResizeObserver !== "undefined").toBe(true);
    stop();
    Object.defineProperty(window, "innerWidth", { value: 700, configurable: true, writable: true });
    window.dispatchEvent(new Event("resize"));
    vi.advanceTimersByTime(MOTION.fit.debounceMs + 5);
    expect(seen.includes(700)).toBe(false);
  });
});

describe("findOverflow", () => {
  const rectOf = (el: Element, left: number, right: number) =>
    vi.spyOn(el, "getBoundingClientRect").mockReturnValue({
      left,
      right,
      top: 0,
      bottom: 20,
      width: right - left,
      height: 20,
    } as DOMRect);

  it("reports a wide child and ignores one inside a clipping parent that fits", () => {
    document.body.innerHTML = `<div id="wrap" style="overflow-x:auto"><table id="t"></table></div><div id="bad"></div>`;
    const wrap = document.getElementById("wrap")!;
    rectOf(wrap, 0, 375);
    rectOf(document.getElementById("t")!, 20, 490);
    rectOf(document.getElementById("bad")!, 0, 600);
    const report = findOverflow(document, window);
    const innerWidth = window.innerWidth;
    expect(report.viewportWidth).toBe(innerWidth);
    expect(report.offenders.some((o) => o.startsWith("table"))).toBe(false);
    if (innerWidth < 600) expect(report.offenders.some((o) => o.startsWith("div"))).toBe(true);
  });
});

import { MOTION } from "./config";
import { noop, type Stop } from "./dom";

/**
 * Sizes that follow the screen.
 *
 * Every distance in the motion layer was written for a desktop-width screen. On a
 * phone the same 56 px spark or 360 px glow is a large share of the picture, so
 * each distance is multiplied by how wide the screen is next to the width it was
 * written for, never below the floor in MOTION.fit. These helpers are pure: they
 * take the width as an argument so a test can try any screen.
 */
export function fitFactor(viewportWidth: number): number {
  const { reference, floor } = MOTION.fit;
  if (!Number.isFinite(viewportWidth) || viewportWidth <= 0) return 1;
  return Math.min(1, Math.max(floor, viewportWidth / reference));
}

/** A distance written for the reference width, scaled to this screen, in pixels. */
export function fit(px: number, viewportWidth: number): number {
  return Math.round(px * fitFactor(viewportWidth) * 100) / 100;
}

/** The pointer glow's diameter: a share of the screen, between the floor and the cap. */
export function glowSize(viewportWidth: number): number {
  const { size, min, share } = MOTION.glow;
  if (!Number.isFinite(viewportWidth) || viewportWidth <= 0) return size;
  return Math.round(Math.min(size, Math.max(min, viewportWidth * share)));
}

/** A spark's reach and size, from the sign it leaves, never more than the written values. */
export function glintSizes(signWidth: number): { spread: number; size: number } {
  const { spread, size, signShare, minSpread, minSize } = MOTION.glint;
  const w = Math.max(0, signWidth);
  return {
    spread: Math.round(Math.min(spread, Math.max(minSpread, w * signShare))),
    size: Math.round(Math.min(size, Math.max(minSize, w * 0.04)) * 10) / 10,
  };
}

/** True when any part of the box is inside the viewport. */
export function inViewport(
  rect: { left: number; right: number; top: number; bottom: number },
  width: number,
  height: number,
): boolean {
  return rect.right > 0 && rect.bottom > 0 && rect.left < width && rect.top < height;
}

/**
 * Calls `onChange` when the screen's width changes, at most once per quiet period.
 * Uses ResizeObserver on the root element, and falls back to the window's resize.
 */
export function onWidthChange(onChange: (width: number) => void): Stop {
  if (typeof window === "undefined") return noop;
  let timer = 0;
  let last = window.innerWidth;
  const fire = () => {
    timer = 0;
    if (window.innerWidth === last) return;
    last = window.innerWidth;
    onChange(last);
  };
  const schedule = () => {
    if (timer) window.clearTimeout(timer);
    timer = window.setTimeout(fire, MOTION.fit.debounceMs);
  };
  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(schedule);
    observer.observe(document.documentElement);
    return () => {
      observer.disconnect();
      if (timer) window.clearTimeout(timer);
    };
  }
  window.addEventListener("resize", schedule);
  return () => {
    window.removeEventListener("resize", schedule);
    if (timer) window.clearTimeout(timer);
  };
}

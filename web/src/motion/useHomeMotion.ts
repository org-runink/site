import { useEffect } from "react";
import type { Stop } from "./dom";
import { onReducedMotionOn, reducedMotion } from "./reduced";

/**
 * Starts the home page's motion in the browser, after hydration.
 *
 * The motion code, and Anime.js with it, is fetched with a dynamic import, so it
 * is not part of the first JavaScript a visitor downloads. It does not run during
 * server rendering and it does not run at all for a reader who prefers reduced
 * motion. If that preference is switched on while the page is open, everything
 * stops and the page returns to its finished state.
 */
export function useHomeMotion(): void {
  useEffect(() => {
    if (reducedMotion()) return;
    let stop: Stop | null = null;
    let cancelled = false;
    void import("./home").then(({ startHomeMotion }) => {
      if (!cancelled && !reducedMotion()) stop = startHomeMotion(document);
    });
    const unsubscribe = onReducedMotionOn(() => {
      stop?.();
      stop = null;
    });
    return () => {
      cancelled = true;
      stop?.();
      unsubscribe();
    };
  }, []);
}

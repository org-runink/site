import { useEffect } from "react";
import type { Stop } from "./dom";
import { onReducedMotionOn, reducedMotion } from "./reduced";

/**
 * Starts the shared ambient motion in the browser, after hydration, and starts it
 * again whenever `key` changes, so moving from one room to the next re-arms the
 * reveals and the depth against the markup that is now on the page.
 *
 * The motion code, and Anime.js with it, is fetched with a dynamic import, so it
 * is not part of the first JavaScript a visitor downloads. It does not run during
 * server rendering and it does not run at all for a reader who prefers reduced
 * motion. If that preference is switched on while the page is open, everything
 * stops and the page returns to its finished state.
 */
export function useSiteMotion(key: string): void {
  useEffect(() => {
    if (reducedMotion()) return;
    let stop: Stop | null = null;
    let cancelled = false;

    // One frame, so the route's markup is on the page before anything is measured.
    const raf = requestAnimationFrame(() => {
      void import("./site").then(({ startSiteMotion }) => {
        if (!cancelled && !reducedMotion()) stop = startSiteMotion(document);
      });
    });
    const unsubscribe = onReducedMotionOn(() => {
      stop?.();
      stop = null;
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      stop?.();
      unsubscribe();
    };
  }, [key]);
}

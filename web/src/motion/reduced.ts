/**
 * prefers-reduced-motion, as one function and one subscription.
 *
 * The rule for the whole layer: a reader who asks for reduced motion sees the
 * finished page, the same one a reader without JavaScript sees. Nothing is
 * shortened or softened, because nothing starts. Server rendering counts as
 * reduced, so no animation code can run before the browser has been asked.
 */
export const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

export function reducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return true;
  return window.matchMedia(REDUCED_QUERY).matches;
}

/** Calls `fn` when the reader switches reduced motion on. Returns the unsubscribe. */
export function onReducedMotionOn(fn: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return () => {};
  const query = window.matchMedia(REDUCED_QUERY);
  const handler = () => {
    if (query.matches) fn();
  };
  query.addEventListener("change", handler);
  return () => query.removeEventListener("change", handler);
}

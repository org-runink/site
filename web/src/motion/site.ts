import type { Stop } from "./dom";
import { reducedMotion } from "./reduced";
import { revealGroups } from "./reveal";
import { sheen } from "./sheen";

/**
 * The ambient layer every redesigned page shares: the band of light that crosses
 * the headline and the primary buttons, and the groups that arrive as they come
 * on screen.
 *
 * Nothing here follows the pointer. The light that trailed the mouse, the depth
 * that leaned the pictures and the buttons that leaned toward the cursor were all
 * taken out: together they made the page fidget under the hand instead of sitting
 * still. Motion on this site belongs to arriving and to being chosen, not to
 * where the mouse happens to be.
 *
 * This is the part that keeps moving after the entrance is over. The entrance
 * itself belongs to the component that owns the markup (src/lib/motion.ts), so a
 * room can time its own arrival; everything here is page-wide and selector-driven,
 * which is why it can run from the root route for every page at once.
 *
 * Under reduced motion this returns before touching anything: the page stays the
 * finished page.
 */
export function startSiteMotion(root: ParentNode = document): Stop {
  if (reducedMotion()) return () => {};
  const stops = [revealGroups(root), sheen(root)];
  let stopped = false;
  return () => {
    if (stopped) return;
    stopped = true;
    stops.forEach((stop) => stop());
  };
}

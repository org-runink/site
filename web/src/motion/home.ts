import { heroEntrance } from "./hero";
import { magneticButtons } from "./magnetic";
import { neonPowerOn } from "./neon";
import { reducedMotion } from "./reduced";
import { revealGroups } from "./reveal";
import type { Stop } from "./dom";

/**
 * Everything that moves on the home page, started together.
 *
 * Under reduced motion this returns before touching anything: the page stays the
 * finished page.
 */
export function startHomeMotion(root: ParentNode = document): Stop {
  if (reducedMotion()) return () => {};
  const stops = [heroEntrance(root), neonPowerOn(root), revealGroups(root), magneticButtons(root)];
  let stopped = false;
  return () => {
    if (stopped) return;
    stopped = true;
    stops.forEach((stop) => stop());
  };
}

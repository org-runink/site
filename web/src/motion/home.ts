import { heroEntrance } from "./hero";
import { heroGlow } from "./glow";
import { magneticButtons } from "./magnetic";
import { neonPowerOn } from "./neon";
import { reducedMotion } from "./reduced";
import { revealGroups } from "./reveal";
import { sheen } from "./sheen";
import type { Stop } from "./dom";

/**
 * Everything that moves on the home page, started together.
 *
 * Under reduced motion this returns before touching anything: the page stays the
 * finished page.
 */
export function startHomeMotion(root: ParentNode = document): Stop {
  if (reducedMotion()) return () => {};
  const stops = [
    heroEntrance(root),
    neonPowerOn(root),
    revealGroups(root),
    magneticButtons(root),
    sheen(root),
    heroGlow(root),
  ];
  let stopped = false;
  return () => {
    if (stopped) return;
    stopped = true;
    stops.forEach((stop) => stop());
  };
}

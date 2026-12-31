/** Plate point of the container ship berth (sunset plate, 1920×1088), independent of cropping and panorama scroll. */
export const TIDE_SHIP = { x: 1660, y: 440, plateWidth: 1920, plateHeight: 1088 } as const;
export const TIDE_ENTRY_MS = 2900;
export const TIDE_ENTRY_MOBILE_MS = 2500;
export function shipOnScreen(rect: { left: number; top: number; width: number; height: number }) {
  return {
    x: rect.left + (rect.width * TIDE_SHIP.x) / TIDE_SHIP.plateWidth,
    y: rect.top + (rect.height * TIDE_SHIP.y) / TIDE_SHIP.plateHeight,
  };
}
const ease = (n: number) => n * n * (3 - 2 * n);
const part = (t: number, a: number, b: number) => ease(Math.min(1, Math.max(0, (t - a) / (b - a))));
/**
 * Terminal choreography as 0..1 channels. Order is the decision: the slot lights
 * before anything moves, then the crane aligns, lowers, confirms and releases.
 * At t=total every channel is 1, which is exactly the settled hero.
 */
export function terminalAt(t: number, total: number) {
  const s = total / TIDE_ENTRY_MS;
  return {
    slot: part(t, 1000 * s, 1200 * s),
    align: part(t, 1250 * s, 1550 * s),
    drop: part(t, 1550 * s, 2250 * s),
    confirm: part(t, 2250 * s, 2400 * s),
    lift: part(t, 2400 * s, total),
  };
}
export const SETTLED = { slot: 1, align: 1, drop: 1, confirm: 1, lift: 1 } as const;

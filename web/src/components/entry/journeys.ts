/**
 * Browser-safe data for the PULSE and RIVER/RUNI entries: plate targets
 * (sunset plate, 1920×1088, independent of cropping and panorama scroll),
 * durations and the 0..1 choreography channels. At t = total every channel is
 * 1, which is exactly the settled decor shown by the destination page.
 */
export type JourneyId = "pulse" | "river" | "runi";
export const PLATE_SIZE = { width: 1920, height: 1088 } as const;

/** Every entry, gesture included, stays within this budget. */
export const MAX_ENTRY_MS = 2200;

export const JOURNEYS = {
  /** PULSE: the facade screens above the marker on the right-hand building. */
  pulse: { target: { x: 1545, y: 668 }, ms: 2200, mobileMs: 1300, zoom: 4, mobileZoom: 1.25 },
  /** RIVER and RUNI: the workshop door at the foot of the central building (not the facade centre). */
  river: { target: { x: 1065, y: 695 }, ms: 2200, mobileMs: 600, zoom: 4, mobileZoom: 1 },
  runi: { target: { x: 1065, y: 695 }, ms: 2200, mobileMs: 600, zoom: 4, mobileZoom: 1 },
} as const satisfies Record<
  JourneyId,
  {
    target: { x: number; y: number };
    ms: number;
    mobileMs: number;
    zoom: number;
    mobileZoom: number;
  }
>;

/** The two typed commands; their length drives the letter-by-letter reveal. */
export const TYPED = { river: "river up", runi: "go get runink/runi" } as const;

export const DESTINATIONS = {
  pulse: { to: "/products/$slug", params: { slug: "pulse" }, focus: "pulse-h1", section: null },
  river: { to: "/libraries", hash: "river", focus: "river-h2", section: "river" },
  runi: { to: "/libraries", hash: "runi", focus: "runi-h2", section: "runi" },
} as const;

export function targetOnScreen(
  id: JourneyId,
  rect: { left: number; top: number; width: number; height: number },
) {
  const t = JOURNEYS[id].target;
  return {
    x: rect.left + (rect.width * t.x) / PLATE_SIZE.width,
    y: rect.top + (rect.height * t.y) / PLATE_SIZE.height,
  };
}

/** Same smoothstep easing as FACE's sliding doors. */
const ease = (n: number) => n * n * (3 - 2 * n);
export const part = (t: number, a: number, b: number) =>
  ease(Math.min(1, Math.max(0, (t - a) / (b - a))));
const linear = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));

export type Channels = {
  camera: number;
  labels: number;
  signal: number;
  signalOut: number;
  campaign: number;
  format: number;
  iris: number;
  settle: number;
  power: number;
  /** RIVER/RUNI only: door close-up raccord, shutter rise, pass through the door, push to the screen, typing, status/tree. */
  door: number;
  shutter: number;
  through: number;
  push: number;
  type: number;
  status: number;
};

/** Channels driving CSS custom properties on the entry layer. */
export function channelsAt(id: JourneyId, t: number, total: number, mobile = false): Channels {
  if (id === "pulse") {
    const s = total / JOURNEYS.pulse.ms;
    return {
      camera: part(t, 0, 700 * s),
      labels: 1 - part(t, 0, 200 * s),
      signal: part(t, 300 * s, 480 * s), // one coral signal at the facade
      signalOut: part(t, 480 * s, 780 * s),
      campaign: part(t, 480 * s, 700 * s), // the signal lights the screen
      format: part(t, 820 * s, 1200 * s), // wide facade → portrait format
      iris: part(t, 1200 * s, 1750 * s), // into the control room
      settle: part(t, 1200 * s, total),
      power: part(t, 1650 * s, total), // consoles light up
      door: 0,
      shutter: 1,
      through: 1,
      push: 1,
      type: 1,
      status: 1,
    };
  }
  const settled = {
    camera: 0,
    labels: 0,
    signal: 0,
    signalOut: 0,
    campaign: 0,
    format: 0,
    settle: 1,
    power: 1,
    shutter: 1,
    through: 1,
    push: id === "runi" ? 1 : 0,
    type: 1,
    status: 1,
  };
  // Mobile: a short fade straight onto the final frame, no zoom, no door.
  if (mobile) return { ...settled, iris: part(t, 0, total), door: 0 };
  const s = total / JOURNEYS[id].ms;
  if (id === "river") {
    return {
      ...settled,
      camera: part(t, 0, 700 * s),
      labels: 1 - part(t, 0, 200 * s),
      iris: part(t, 450 * s, 750 * s), // raccord onto the drawn door close-up
      door: part(t, 450 * s, 750 * s),
      shutter: part(t, 750 * s, 1650 * s), // 0.9 s rise over the full door width
      through: part(t, 1350 * s, 1850 * s),
      settle: part(t, 1350 * s, total),
      power: part(t, 1650 * s, 1800 * s), // the screen lights up
      type: linear(t, 1800 * s, 2060 * s), // "river up", letter by letter
      status: part(t, 2060 * s, total),
      push: 0,
    };
  }
  return {
    ...settled,
    camera: part(t, 0, 650 * s),
    labels: 1 - part(t, 0, 200 * s),
    iris: part(t, 400 * s, 650 * s),
    door: part(t, 400 * s, 650 * s),
    shutter: part(t, 650 * s, 1150 * s), // same shutter, faster: 0.5 s
    through: part(t, 1000 * s, 1400 * s),
    settle: part(t, 1000 * s, total),
    push: part(t, 1100 * s, 1650 * s), // the camera carries on to the screen
    power: part(t, 1450 * s, 1600 * s),
    type: linear(t, 1600 * s, 1980 * s), // "go get runink/runi", letter by letter
    status: part(t, 1980 * s, total), // module tree in Go blue
  };
}

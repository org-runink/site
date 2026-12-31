import { describe, expect, it } from "vitest";
import {
  channelsAt,
  DESTINATIONS,
  JOURNEYS,
  MAX_ENTRY_MS,
  targetOnScreen,
} from "@/components/entry/journeys";

describe("PULSE and libraries entries", () => {
  it("lands RIVER and RUNI on their own library sections", () => {
    expect(DESTINATIONS.river).toMatchObject({ to: "/libraries", hash: "river" });
    expect(DESTINATIONS.runi).toMatchObject({ to: "/libraries", hash: "runi" });
  });
  it("lands PULSE on its product page", () => {
    expect(DESTINATIONS.pulse).toMatchObject({ to: "/products/$slug", params: { slug: "pulse" } });
  });
  it("aims at the plate target, not the screen centre, after cropping", () => {
    const p = targetOnScreen("pulse", { left: -300, top: 10, width: 960, height: 544 });
    expect(p.x).toBeCloseTo(-300 + 960 * (JOURNEYS.pulse.target.x / 1920));
    expect(p.y).toBeCloseTo(10 + 544 * (JOURNEYS.pulse.target.y / 1088));
  });
  it("keeps every entry, gesture included, within 2.2 s", () => {
    expect(MAX_ENTRY_MS).toBe(2200);
    for (const id of ["pulse", "river", "runi"] as const)
      expect(JOURNEYS[id].ms).toBeLessThanOrEqual(2200);
  });
  it("never zooms the city more than 4×", () => {
    for (const id of ["pulse", "river", "runi"] as const)
      expect(JOURNEYS[id].zoom).toBeLessThanOrEqual(4);
  });
  it("ends every journey exactly on the settled decor", () => {
    for (const id of ["pulse", "river", "runi"] as const) {
      const end = channelsAt(id, JOURNEYS[id].ms, JOURNEYS[id].ms);
      expect(end.power).toBe(1);
      expect(end.iris).toBe(1);
      expect(end.type).toBe(1);
    }
  });
  it("raises the RIVER shutter in 0.9 s and the RUNI shutter in 0.5 s", () => {
    const span = (id: "river" | "runi") => {
      let a = -1,
        b = -1;
      for (let t = 0; t <= 2200; t += 10) {
        const s = channelsAt(id, t, 2200).shutter;
        if (a < 0 && s > 0) a = t;
        if (b < 0 && s >= 1) b = t;
      }
      return b - a;
    };
    expect(span("river")).toBeCloseTo(900, -2);
    expect(span("runi")).toBeCloseTo(500, -2);
  });
  it("shows no iris for RIVER/RUNI and only RUNI pushes to the screen", () => {
    expect(channelsAt("river", 2200, 2200).push).toBe(0);
    expect(channelsAt("runi", 2200, 2200).push).toBe(1);
  });
  it("on mobile fades straight onto the final frame without zoom or door", () => {
    const mid = channelsAt("river", 300, JOURNEYS.river.mobileMs, true);
    expect(JOURNEYS.river.mobileZoom).toBe(1);
    expect(mid.door).toBe(0);
    expect(mid.shutter).toBe(1);
    expect(mid.type).toBe(1);
  });
  it("adapts the campaign to the second format before entering the régie", () => {
    const t = 1200;
    expect(channelsAt("pulse", t, JOURNEYS.pulse.ms).format).toBe(1);
    expect(channelsAt("pulse", t, JOURNEYS.pulse.ms).iris).toBe(0);
  });
});

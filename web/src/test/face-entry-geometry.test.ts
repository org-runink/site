import { describe, expect, it } from "vitest";
import { doorOnScreen, FACE_ENTRY_MS } from "@/components/face/face-entry-geometry";
describe("FACE entry registration", () => {
  it("targets the supplied door at plate pixel 760,662", () => {
    expect(doorOnScreen({ left: 0, top: 0, width: 1920, height: 1088 })).toEqual({
      x: 760,
      y: 662,
    });
  });
  it("includes the actual crop and panorama scroll, not a viewport percentage", () => {
    expect(doorOnScreen({ left: -460, top: -32, width: 960, height: 544 })).toEqual({
      x: -80,
      y: 299,
    });
  });
  it("keeps the moving sequence at 1.6 seconds", () => {
    expect(FACE_ENTRY_MS).toBe(1600);
  });
});

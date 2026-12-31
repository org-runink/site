import { describe, expect, it } from "vitest";
import { team } from "@/data/site";

const member = (name: string) => team.find((m) => m.name === name);

describe("Team member about sections", () => {
  it("lists only Daniel Paes and Wissam Farag", () => {
    expect(team.map((m) => m.name)).toEqual(["Daniel Paes", "Wissam Farag"]);
    for (const m of team) {
      expect(m.about.length).toBeGreaterThan(0);
      expect(m.about.some((para) => para.trim().length > 0)).toBe(true);
    }
  });

  it("keeps Wissam's supplied career facts in his about text", () => {
    const wissam = member("Wissam Farag");
    expect(wissam).toBeDefined();
    const text = wissam!.about.join(" ");
    expect(text).toContain(
      "Technology only counts when the people who use it can rely on it every day.",
    );
    expect(text).toContain("Microsoft 365");
    expect(text).toContain("banking and public-sector authorities");
    expect(text).not.toContain("[TO COMPLETE]");
  });

  it("keeps Daniel's founder copy in his about text", () => {
    const text = member("Daniel Paes")!.about.join(" ");
    expect(text).toContain("twenty years");
    expect(text).toContain("Founded Runink");
    expect(text).toContain("FINOS Ambassador");
    expect(text).not.toContain("[TO COMPLETE]");
  });
});

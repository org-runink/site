import { describe, expect, it } from "vitest";
import { team } from "@/data/site";

const member = (name: string) => team.find((m) => m.name === name);

describe("Team member about sections", () => {
  it("gives every team member about paragraphs", () => {
    expect(team.map((m) => m.name)).toEqual(["Daniel Paes", "Wissam Farag", "Meryem Tenhim"]);
    for (const m of team) {
      expect(m.about.length).toBeGreaterThan(0);
      expect(m.about.some((para) => para.trim().length > 0)).toBe(true);
    }
  });

  it("keeps Wissam's supplied career facts in his about text", () => {
    const wissam = member("Wissam Farag");
    expect(wissam).toBeDefined();
    const text = wissam!.about.join(" ");
    expect(text).toContain("Technology only counts when the people who use it can rely on it every day.");
    expect(text).toContain("Microsoft 365");
    expect(text).toContain("gouv banque / autorité banque d'affaires");
    expect(text).not.toContain("[TO COMPLETE]");
  });

  it("keeps Daniel's founder copy in his about text", () => {
    const text = member("Daniel Paes")!.about.join(" ");
    expect(text).toContain("twenty years");
    expect(text).toContain("Founded Runink");
    expect(text).toContain("FINOS Ambassador");
    expect(text).not.toContain("[TO COMPLETE]");
  });

  it("keeps Meryem's supplied copy in her about text", () => {
    const text = member("Meryem Tenhim")!.about.join(" ");
    expect(text).toContain("Brings clients and delivery teams closer together.");
    expect(text).toContain("Has spent her career in large international organisations.");
    expect(text).toContain("Trained in marketing and commercial strategy");
    expect(text).not.toContain("[TO COMPLETE]");
  });
});

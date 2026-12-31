import { describe, expect, it } from "vitest";
import { libraries } from "@/data/site";

describe("RIVER offering", () => {
  it("uses the official installer guide as its offering destination", () => {
    expect(libraries.find((library) => library.id === "river")?.installer).toBe(
      "https://docs.runink.org/river/user-guide/install",
    );
  });
  it("does not offer a library install command for RIVER", () => {
    expect(libraries.find((library) => library.id === "river")?.install).toBeNull();
  });
});

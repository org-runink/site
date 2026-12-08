import { describe, expect, it } from "vitest";
import { partners } from "@/data/site";

describe("partners", () => {
  it("lists only currently approved public partners, and none are approved", () => {
    expect(partners).toEqual([]);
  });
});

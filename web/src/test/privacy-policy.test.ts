import { describe, expect, it } from "vitest";
import { privacyPolicy } from "@/data/privacy";

describe("Demo enquiry retention policy", () => {
  it("sets the owner-selected retention period to seven days", () => {
    expect(privacyPolicy.demoRetentionDays).toBe(7);
  });
});

import { describe, expect, it } from "vitest";
import { contactDefaults } from "@/data/site";

describe("contact form defaults", () => {
  it("preselects the product from ?product=", () => {
    expect(contactDefaults({ product: "tide" }).product).toBe("tide");
  });
  it("preselects quote from ?intent=quote", () => {
    expect(contactDefaults({ intent: "quote" }).intent).toBe("quote");
  });
  it("preselects the invoice-audit request from ?intent=invoices", () => {
    expect(contactDefaults({ product: "face", intent: "invoices" })).toEqual({
      product: "face",
      intent: "invoices",
    });
  });
  it("ignores unknown values and defaults to a demo", () => {
    expect(contactDefaults({ product: "x", intent: "y" })).toEqual({ product: "", intent: "demo" });
  });
});

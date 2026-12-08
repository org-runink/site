import { describe, expect, it } from "vitest";
import { products, sharedLogo } from "@/components/runink-products";

describe("Runink product availability", () => {
  it("makes Face available", () => {
    expect(products.find((p) => p.id === "face")?.status).toBe("Available");
  });
  it("makes Tide available", () => {
    expect(products.find((p) => p.id === "tide")?.status).toBe("Available");
  });
  it("links Pulse to its product page", () => {
    const pulse = products.find((p) => p.id === "pulse");
    expect(pulse?.status).toBe("Internal");
    expect(pulse?.cta).toBe("Explore Pulse");
  });
  it("keeps River open source", () => {
    expect(products.find((p) => p.id === "river")?.status).toBe("Open source");
  });
  it("keeps Runi open source", () => {
    expect(products.find((p) => p.id === "runi")?.status).toBe("Open source");
  });
  it("has no Luna and five tools left", () => {
    expect(products.map((p) => p.id)).toEqual(["face", "tide", "pulse", "river", "runi"]);
  });
});

describe("Runink product suggestions", () => {
  it("suggests Tide and Pulse from Face", () => {
    expect(products.find((p) => p.id === "face")?.suggest).toEqual(["tide", "pulse"]);
  });
  it("only suggests products that exist", () => {
    for (const product of products) {
      for (const id of product.suggest) {
        expect(products.some((p) => p.id === id)).toBe(true);
      }
    }
  });
});

describe("Shared library mark", () => {
  it("sits midway between River and Runi", () => {
    expect(sharedLogo).toEqual({ x: 57, y: 36 });
  });
});

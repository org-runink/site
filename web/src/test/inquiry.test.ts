import { describe, expect, it } from "vitest";
import { checkInquiry } from "@/lib/inquiry";

const good = {
  name: "Ada Lovelace",
  email: "ada@example.org",
  message: "Please send me an overview.",
  consent: true,
};

describe("information request validation", () => {
  it("accepts a complete request and returns only the four fields", () => {
    expect(checkInquiry(good)).toEqual({
      ok: true,
      data: {
        name: "Ada Lovelace",
        email: "ada@example.org",
        message: "Please send me an overview.",
        consent: true,
      },
    });
  });
  it("names each missing or invalid field", () => {
    const r = checkInquiry({
      name: " ",
      email: "nope",
      message: "short",
      consent: false,
    });
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(Object.keys(r.errors).sort()).toEqual(["consent", "email", "message", "name"]);
    }
  });
  it("requires consent to be exactly true", () => {
    expect(checkInquiry({ ...good, consent: "on" }).ok).toBe(false);
  });
  it("has no hidden trap field: an unexpected field is an error, never a silent drop", () => {
    const r = checkInquiry({ ...good, website: "http://spam.example" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).length).toBeGreaterThan(0);
  });
  it("caps the message at 2000 characters", () => {
    expect(checkInquiry({ ...good, message: "x".repeat(2001) }).ok).toBe(false);
  });
});

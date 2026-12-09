import { describe, expect, it } from "vitest";
import { checkInquiry } from "@/lib/inquiry";

const good = {
  name: "Ada Lovelace",
  email: "ada@example.org",
  message: "Please send me an overview.",
  consent: true,
  website: "",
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
      website: "",
    });
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(Object.keys(r.errors).sort()).toEqual(["consent", "email", "message", "name"]);
      expect(r.spam).toBe(false);
    }
  });
  it("requires consent to be exactly true", () => {
    expect(checkInquiry({ ...good, consent: "on" }).ok).toBe(false);
  });
  it("drops a request whose trap field is filled, with no error to show", () => {
    expect(checkInquiry({ ...good, website: "http://spam.example" })).toEqual({
      ok: false,
      spam: true,
      errors: {},
    });
  });
  it("caps the message at 2000 characters", () => {
    expect(checkInquiry({ ...good, message: "x".repeat(2001) }).ok).toBe(false);
  });
});

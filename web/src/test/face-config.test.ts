import { describe, expect, it } from "vitest";
import {
  FACE_PRICING,
  FACE_SEATS,
  MARKETPLACE_URL,
  TRIAL_DATA_SOURCES,
  TRIAL_DAYS,
} from "@/config/site";

describe("Runink FACE public offer", () => {
  it("offers the supplied 14-day trial with up to 3 data sources", () => {
    expect(TRIAL_DAYS).toBe(14);
    expect(TRIAL_DATA_SOURCES).toBe(3);
  });

  it("does not invent a marketplace destination", () => expect(MARKETPLACE_URL).toBeNull());

  it("prices yearly seats at 75, 90 and 110 dollars by deployment", () => {
    expect(FACE_SEATS.map((seat) => [seat.name, seat.annual])).toEqual([
      ["In your cloud", 75],
      ["Managed by Runink", 90],
      ["On your premises", 110],
    ]);
  });

  it("prices month-to-month seats at 86 and 104 dollars, with premises yearly only", () => {
    expect(FACE_SEATS.map((seat) => seat.monthly)).toEqual([86, 104, null]);
  });

  it("starts paid plans at 10 seats and takes 10% off a three-year term", () => {
    expect(FACE_PRICING).not.toHaveProperty("minimumSeats");
    expect(FACE_PRICING.threeYearDiscountPercent).toBe(10);
  });

  it("leases air-gapped servers at 749 or 599 dollars on a 36-month term per 80 seats", () => {
    expect(FACE_PRICING.airGapped).toEqual({
      seat: 110,
      termMonths: 36,
      seatsPerServer: 80,
      servers: [
        { name: "GX10", monthly: 749 },
        { name: "EVO-X3", monthly: 599 },
      ],
    });
  });

  it("charges 20% only on recovered funds, with the supplied worked fee", () => {
    expect(FACE_PRICING.recoveryFeePercent).toBe(20);
    expect(FACE_PRICING.recoveryExample).toEqual({ recovered: 10000, fee: 2000 });
  });

  it("publishes no services price and keeps the worked seat example exactly as supplied", () => {
    expect("services" in FACE_PRICING).toBe(false);
    expect(FACE_PRICING.workedExample).toEqual({ users: 50, annualSeat: 75, monthly: 3750 });
  });
});

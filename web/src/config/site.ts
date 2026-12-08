// Runink FACE product-page configuration. Trial, destinations and public prices live only here.
export const TRIAL_DAYS = 14;
export const TRIAL_DATA_SOURCES = 3;
/** Set only when the real marketplace listing is available. */
export const MARKETPLACE_URL: string | null = null;

export const FACE_SEATS = [
  {
    name: "In your cloud",
    annual: 75,
    monthly: 86,
    description: "Runs in your own Google Cloud, Databricks or Snowflake account. Your data never arrives on our machines.",
  },
  {
    name: "Managed by Runink",
    annual: 90,
    monthly: 104,
    description: "Nothing to deploy. Sign up and connect your sources; the work runs on Runink's machines.",
  },
  {
    name: "On your premises",
    annual: 110,
    monthly: null,
    description: "Runs on your own machines. Nothing leaves the building.",
  },
] as const;

export const FACE_PRICING = {
  minimumSeats: 10,
  threeYearDiscountPercent: 10,
  recoveryFeePercent: 20,
  recoveryExample: { recovered: 10000, fee: 2000 },
  airGapped: {
    seat: 110,
    termMonths: 36,
    seatsPerServer: 80,
    servers: [
      { name: "GX10", monthly: 749 },
      { name: "EVO-X3", monthly: 599 },
    ],
  },
  services: {
    hourly: 200,
    blockHours: 50,
    landscapeAudit: 20000,
    landscapeBlocks: 2,
    onboarding: 30000,
    onboardingBlocks: 3,
  },
  workedExample: { users: 50, annualSeat: 75, monthly: 3750 },
} as const;

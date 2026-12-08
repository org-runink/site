// Public FACE pricing, taken from the FACE business model document (Nov 2026).
// Only customer-facing prices are published here: no margins, costs, partner payouts or internal notes.
export const pricingNote = "Prices in US dollars, per seat per month. One user is one seat. Nothing is paid before signature.";

export const offers = [
  { name: "In your cloud", price: "$75", unit: "per seat / month, yearly", monthly: "$86 month to month",
    summary: "Runs in your own Google Cloud, Databricks or Snowflake account. Compute stays on your cloud bill and your data never reaches Runink machines." },
  { name: "Managed by Runink", price: "$90", unit: "per seat / month, yearly", monthly: "$104 month to month",
    summary: "Nothing to deploy: sign up and connect your sources. Your data is processed on Runink machines, and we tell you so at signing." },
  { name: "On your premises", price: "$110", unit: "per seat / month, yearly", monthly: "Yearly only",
    summary: "Runs on your own machines or tenant. Nothing leaves the building, with no metering and no shared hardware in the path." },
  { name: "Air-gapped", price: "$110", unit: "per seat / month, yearly", monthly: "Plus one leased server per 80 seats",
    summary: "Runs on your premises with the network off. Runink models on a server Runink leases to you, with signed offline updates." },
];

export const included = [
  "Support and updates",
  "Long-term support",
  "A named success manager",
  "Quarterly reviews",
  "4-hour response on critical (P1) issues",
  "No compute units, overage or hidden fees",
];

export const extras = [
  { title: "Free trial", price: "Free for 14 days", body: "Up to 3 read-only data sources (Databricks, Snowflake, Google Cloud Storage, PostgreSQL or MySQL), with a bounded free audit. After day 14 it stays read-only, with no data loss." },
  { title: "Success fee", price: "20% of funds recovered", body: "On claims and short-pays FACE recovers for you. Billed only once the refund is secured. $10,000 recovered pays $2,000." },
  { title: "Leased server (air-gapped)", price: "$749 or $599 / month", body: "GX10 or EVO-X3 server, 36-month lease. Runink owns and replaces the machine; you provide power, space and network." },
  { title: "Services", price: "$200 / hour", body: "Sold in 50-hour blocks of $10,000: landscape audit and roadmap ($20,000), onboarding ($30,000, required on premises and air-gapped), consulting." },
];

export const comparison = {
  rows: ["Yearly price per seat", "Month to month", "Where your data is processed", "Deployment", "Leased server"],
  values: [
    ["$75", "$90", "$110", "$110"],
    ["$86", "$104", "Yearly only", "Yearly only"],
    ["Your cloud account", "Runink machines", "Your premises", "Your premises, offline"],
    ["In your tenant", "Nothing to deploy", "Onboarding required", "Onboarding required"],
    ["—", "—", "—", "1 per 80 seats"],
  ],
};

export const faq = [
  { q: "What counts as a seat?", a: "One user is one seat. Support, updates and the success plan are included in the seat price." },
  { q: "Is there a discount?", a: "A 3-year term is 10% off. Month to month costs about 15% more where it is offered." },
  { q: "Where does the software run?", a: "In your cloud account, on Runink's managed machines, on your premises, or fully air-gapped." },
  { q: "Do I pay before signing?", a: "No. Nothing is paid before signature, and the 14-day trial is free." },
  { q: "How do I get a quote?", a: "Send a quote request through the contact page. We will reply by email." },
];

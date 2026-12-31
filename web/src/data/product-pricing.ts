// SPDX-License-Identifier: LicenseRef-Runink-Proprietary
// SPDX-FileCopyrightText: 2026 Runink
//
// The published price of each tool, shown on its own product page.
//
// Every figure here is an owner decision taken from that product's business
// model: FACE (the list already on /pricing), TIDDE (13-14 November 2026),
// PULSE (price book of 6 November 2026, trial of 12 November), LUNA
// (15 November 2026). Nothing is computed, rounded or inferred here.
//
// Only customer-facing prices are published: no margins, costs, partner
// payouts, forecasts or internal notes ever belong in this file. TIDDE's plan
// says its service prices are shown publicly as "Upon request", and that is
// what this file does.

import { offers } from "./pricing";
import type { RoomId } from "./rooms";

export type Plan = {
  name: string;
  price: string;
  /** What the price is per. */
  unit: string;
  summary: string;
  /** A second line under the price, where the plan has one. */
  alt?: string;
};

export type Extra = { title: string; price: string; body: string };

export type ProductPricing = {
  intro: string;
  plans: Plan[];
  extras?: Extra[];
  note: string;
  /** Where the full table lives, when there is one. */
  moreHref?: string;
  moreLabel?: string;
};

const face: ProductPricing = {
  intro:
    "Priced per seat, by where FACE runs. One user is one seat, and nothing is paid before signature.",
  plans: offers.map((o) => ({
    name: o.name,
    price: o.price,
    unit: o.unit,
    alt: o.monthly,
    summary: o.summary,
  })),
  extras: [
    {
      title: "Free trial",
      price: "Free for 14 days",
      body: "Up to 3 read-only data sources, with a bounded free audit. After day 14 it stays read-only, with no data loss.",
    },
    {
      title: "Success fee",
      price: "20% of funds recovered",
      body: "On claims and short-pays FACE recovers for you, billed once the refund is secured. $10,000 recovered pays $2,000.",
    },
    {
      title: "Services",
      price: "$200 an hour",
      body: "Sold in 50-hour blocks of $10,000. Landscape audit and roadmap $20,000; onboarding $30,000.",
    },
  ],
  note: "US dollars, per seat per month. A three-year term takes 10% off the seat price.",
  moreHref: "/pricing",
  moreLabel: "The full FACE price table",
};

const tidde: ProductPricing = {
  intro:
    "One price per node, with support and updates included and nothing metered. A node is one machine that runs TIDDE; every node costs the same.",
  plans: [
    {
      name: "Node in your cloud",
      price: "$120",
      unit: "per node / month",
      alt: "Yearly contract",
      summary:
        "Runs in your own cloud, so that cloud bill stays yours. Unmetered. Support, updates, the success plan and a named manager are included.",
    },
    {
      name: "Node on your premises",
      price: "$140",
      unit: "per node / month",
      alt: "Yearly contract",
      summary:
        "Runs on your own machines. Unmetered, with the same support and updates. A fully sovereign set-up adds a leased machine.",
    },
    {
      name: "Trial",
      price: "Free",
      unit: "for 14 days",
      alt: "Up to 3 data sources",
      summary:
        "Then read-only, with no data loss. Obtained from a marketplace listing and never sold.",
    },
  ],
  extras: [
    {
      title: "Node as a service",
      price: "$749 or $599 a month",
      body: "The larger or the smaller machine on a 36-month term. Runink owns the machine and leases it; it is never sold.",
    },
    {
      title: "Sovereign care",
      price: "$200 per node a month",
      body: "Fully sovereign set-ups: one standard hour a month, priority cover within 24 hours, spare parts and remote hands. Billed separately.",
    },
    {
      title: "Services",
      price: "Upon request",
      body: "Landscape audit, onboarding, consulting and retainers, quoted for the work in front of you.",
    },
  ],
  note: "US dollars. Yearly contract. Existing customers keep their price until the first renewal after a change.",
};

const pulse: ProductPricing = {
  intro: "Priced per seat. No compute meter, no overage, and no fee on what PULSE finds or sends.",
  plans: [
    {
      name: "PULSE Cloud",
      price: "$109",
      unit: "per seat / month",
      alt: "Yearly contract",
      summary:
        "Runs in your own cloud, so compute stays on your bill. Standard support and updates are in the seat.",
    },
    {
      name: "PULSE On-Premises",
      price: "A quote",
      unit: "priced for your estate",
      alt: "Onboarding included",
      summary:
        "Runs on your own machines, priced for the estate it runs on. Ask and we will put a number on it.",
    },
    {
      name: "Trial",
      price: "Free",
      unit: "for 14 days",
      alt: "No card",
      summary: "Then read-only. Nothing is paid before signature.",
    },
  ],
  extras: [
    {
      title: "Services",
      price: "$200 an hour",
      body: "Audit, onboarding and consulting after signature, in 50-hour blocks. Landscape audit $20,000; onboarding $30,000; a 60-day paid pilot $20,000.",
    },
    {
      title: "Premium success plan",
      price: "+15% of software",
      body: "A named manager, with a $900 a month minimum. A three-year term takes 10% off.",
    },
  ],
  note: "US dollars, per seat per month. Nothing is paid before signature.",
};

const luna: ProductPricing = {
  intro:
    "One seat is one person. LUNA runs on your phone, and the free tier runs on the phone alone.",
  plans: [
    {
      name: "On the phone",
      price: "$0",
      unit: "free",
      alt: "No card, no conversation cap",
      summary:
        "The on-device model, with shorter replies. Streaks, journal and plans stay usable. Read-only 14 days after the account is created.",
    },
    {
      name: "Plus · monthly",
      price: "$6.99",
      unit: "a month",
      alt: "Cancel any time",
      summary: "The server-side model, with evolution on, and steps and growth on better hardware.",
    },
    {
      name: "Plus · annual",
      price: "$49.99",
      unit: "a year",
      alt: "About $4.17 a month",
      summary:
        "The same as monthly Plus, 40% under it. Priced for volume rather than for a few large subscriptions.",
    },
  ],
  note: "US dollars. Both paid plans are bought through the store. One seat is one person: no node, no compute unit, no overage.",
};

export const PRODUCT_PRICING: Partial<Record<RoomId, ProductPricing>> = {
  face,
  tidde,
  pulse,
  luna,
};

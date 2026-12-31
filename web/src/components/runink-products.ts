// Browser-safe product data + scene geometry for the Runink city.
// The plate and the mascot renders are placeholder asset paths: swap the files
// behind the .asset.json pointers and everything re-aligns on the same coordinates.

export type ProductId = "face" | "tide" | "pulse" | "river" | "runi";

export type ProductStatus = "Available" | "Internal" | "In development" | "Open source";

export type Product = {
  id: ProductId;
  name: string;
  role: string;
  /** What the letters stand for, only where our own material spells it out. */
  expansion?: string;
  status: ProductStatus;
  description: string;
  cta: string | null;
  /** hotspot centre, as a percentage of the plate */
  x: number;
  y: number;
  /** products suggested from this popup */
  suggest: readonly ProductId[];
};

export const products: readonly Product[] = [
  {
    id: "face",
    name: "FACE",
    role: "Logistics intelligence",
    expansion: "Fulfilment Autonomous Claims Engine",
    status: "Available",
    description:
      "Finds what you are owed and what went wrong in your shipments, and drafts the next step for one named person to approve. It reads the invoices, orders, carrier records and claim files you already keep.",
    cta: "Explore Face",
    x: 38.85,
    y: 52.6,
    suggest: ["tide", "pulse"],
  },
  {
    id: "tide",
    name: "TIDDE",
    role: "The brain of Runink",
    expansion: "Trusted Intelligence for Developer & Data Experience",
    status: "Available",
    description:
      "Takes the repeat questions off your engineering, platform and data teams, and puts the evidence in front of a named approver. Covers governance, infrastructure and decision arbitration, and includes FORGE, the studio that turns an approved chat into web apps and pipelines.",
    cta: "Explore TIDDE",
    x: 88,
    y: 44.5,
    suggest: ["river", "runi"],
  },
  {
    id: "pulse",
    name: "PULSE",
    role: "Marketing engine",
    expansion: "Prescriptive Unified Lead & Social Engine",
    status: "Internal",
    description:
      "Helps your team answer leads first: it finds the companies worth calling and drafts the reply, the campaign and the follow-up. A centralised engine for marketing campaigns, on a sovereign model; your team decides what goes out.",
    cta: "Explore Pulse",
    x: 79.2,
    y: 66.7,
    suggest: ["tide"],
  },
  {
    id: "river",
    name: "RIVER",
    role: "Arch Linux operating system",
    status: "Open source",
    description:
      "A desktop operating system you start from a USB stick, built for data and AI work. It is Runink's Arch Linux distribution, available through its installer.",
    cta: "Install RIVER",
    x: 54,
    y: 38,
    suggest: ["runi", "tide"],
  },
  {
    id: "runi",
    name: "RUNI",
    role: "Go packages for data and AI",
    status: "Open source",
    description:
      "Small building blocks that put data and AI work inside your own software. They are Go packages with zero dependencies.",
    cta: "View the packages",
    x: 60,
    y: 34,
    suggest: ["river", "tide"],
  },
];

/** The open-source libraries share one logo, parked midway between RIVER and RUNI. */
export const sharedLogo = {
  x: (products.find((p) => p.id === "river")!.x + products.find((p) => p.id === "runi")!.x) / 2,
  y: (products.find((p) => p.id === "river")!.y + products.find((p) => p.id === "runi")!.y) / 2,
} as const;

/** The plate's intrinsic size: every SVG layer below uses this coordinate space. */
export const PLATE = { width: 1920, height: 1088 } as const;

/** The learning loop, drawn on the asphalt and followed by the data packets. */
export const loopPath =
  "M 420 800 C 540 740 650 710 760 700 C 870 710 960 740 1050 760 C 1170 780 1290 790 1390 800 C 1300 880 1100 910 900 900 C 720 890 520 860 420 800";

/** Data cables from the data centre back to the tower. */
export const dataPath = "M 1140 360 C 1000 300 900 230 820 200";

/** Shuttle paths: each mascot travels its own leg of the loop and back. */
export const mascotPaths: Record<ProductId, string> = {
  face: "M 420 800 C 540 740 650 710 760 700",
  tide: "M 760 700 C 870 710 960 740 1050 760",
  pulse: "M 1050 760 C 1170 780 1290 790 1390 800",
  river: "M 1140 360 C 1000 300 900 230 820 200",
  runi: "M 1140 360 C 1000 300 900 230 820 200",
};

/** One full round trip for a walker, in seconds. */
export const WALK_SECONDS = 22;

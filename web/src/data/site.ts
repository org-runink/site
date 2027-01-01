// Product, library, team and contact content for the RUNINK sub-pages.
// Source: github.com/org-runink/site (content/products, content/river.md, data/leadership.yaml).
// Missing facts stay as visible [TO COMPLETE: ...] markers; never invent content.

import faceLogo from "@/assets/face-logo.png.asset.json";
import tideLogo from "@/assets/tidde-logo.png.asset.json";
import pulseLogo from "@/assets/pulse-logo.png.asset.json";

export const GITHUB_ORG = "https://github.com/org-runink";
export const CONTACT_EMAIL = "contact@runink.org";

export type ProductPage = {
  slug: "face" | "tide" | "pulse";
  name: string;
  expansion: string;
  promise: string;
  subtitle: [string, string];
  secondary: { label: string; href: string } | null;
  challenge: string;
  benefits: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  features: { title: string; body: string }[];
  seoTitle: string;
  seoDescription: string;
  logo: string | null;
  console: ConsoleConfig;
};

export type ConnectorStatus = "connected" | "syncing" | "idle";
/** Console settings. `fromRepo` false marks illustrative labels. */
export type ConsoleConfig = {
  fetch: { source: string; query: string; params: string[]; response: string[]; fromRepo: boolean };
  actions: { name: string; body: string; fromRepo: boolean }[];
  connectors: {
    name: string;
    type: string;
    status: ConnectorStatus;
    body: string;
    fromRepo: boolean;
  }[];
};

export const productPages: ProductPage[] = [
  {
    slug: "face",
    name: "Runink FACE",
    expansion: "Fulfilment Autonomous Claims Engine",
    promise: "Every overcharge, claim and stale order, drafted for one approval.",
    subtitle: [
      "FACE reads the invoices, orders, carrier records and claim files you already keep.",
      "It finds what you are owed and what broke, and drafts the next step. A named person approves it.",
    ],
    logo: faceLogo.url,
    console: {
      fetch: {
        source: "Operations (PostgreSQL)",
        query: "Which invoices bill above the contracted rate, and what should be disputed?",
        params: ["view: Generalist", "sample: quick"],
        fromRepo: true,
        response: [
          "Reading the sources…",
          "Comparing invoices against contracted rates…",
          "Illustrative: 3 invoices above contract",
          "Draft dispute prepared — waiting for approval",
        ],
      },
      actions: [
        { name: "Ask", body: "Ask a question and get the answer first.", fromRepo: true },
        { name: "Options", body: "See what you could do about it.", fromRepo: true },
        { name: "Why", body: "See the records and the rule behind each answer.", fromRepo: true },
        { name: "Actionable Twins", body: "Drafted actions waiting for approval.", fromRepo: true },
      ],
      connectors: [
        {
          name: "Operations",
          type: "PostgreSQL",
          status: "connected",
          body: "Orders, claims and route-plan records.",
          fromRepo: true,
        },
        {
          name: "Freight",
          type: "MySQL",
          status: "syncing",
          body: "Freight invoices and carrier records.",
          fromRepo: true,
        },
        {
          name: "Event bus",
          type: "Kafka",
          status: "connected",
          body: "Equipment and fleet sensor readings.",
          fromRepo: true,
        },
        {
          name: "Carrier checks",
          type: "Web research",
          status: "idle",
          body: "Pages read from FACE's own machines.",
          fromRepo: true,
        },
      ],
    },
    secondary: null,
    challenge:
      "A disputed invoice takes most of a morning, so only the big ones get done. A small claim costs more to build than it returns, so it expires. Scanned pages and spreadsheets are typed into another system by hand.",
    benefits: [
      {
        title: "Catch overcharges",
        body: "Every invoice is read against the receipt, the weight and your rates, and the dispute is assembled with each record.",
      },
      {
        title: "File claims in time",
        body: "The claim, the policy and the records are gathered, and the action is drafted inside the filing window.",
      },
      {
        title: "Stop retyping",
        body: "Spreadsheets are read with their formulas. Scanned pages are transcribed on FACE's own machines.",
      },
      {
        title: "Schedule the report",
        body: "Set the question up once. It runs when you choose and keeps a record of what it read.",
      },
    ],
    steps: [
      {
        title: "Read",
        body: "FACE reads the invoices, orders, carrier records and claim files you already keep.",
      },
      {
        title: "Draft",
        body: "It finds the overcharge, the claim about to expire or the broken rule, and drafts the next step.",
      },
      {
        title: "Approve",
        body: "A named person approves, edits or rejects the draft. Nothing is filed without that approval.",
      },
    ],
    features: [
      { title: "Ask", body: "Ask a question and get the answer first." },
      { title: "Options", body: "See what you could do about it." },
      { title: "Why", body: "See the records and the rule behind each answer." },
      {
        title: "Actionable Twins",
        body: "Drafted actions waiting for approval. A digital twin is a working copy of a real process.",
      },
      {
        title: "Carrier checks",
        body: "Web research run from FACE's own machines, with the pages it read attached to the finding.",
      },
      {
        title: "Your hosting",
        body: "Runs on your servers, your cloud account or Runink's shared machines. No outside AI service is called.",
      },
    ],
    seoTitle: "Runink FACE: freight overcharges and claims, caught in time",
    seoDescription:
      "Runink FACE reads your invoices and claim files, finds the overcharge and the expiring claim, and drafts the fix.",
  },
  {
    slug: "tide",
    name: "Runink TIDDE",
    expansion: "Trusted Intelligence for Developer & Data Experience",
    promise: "Know what broke, what shipped and which number is right.",
    subtitle: [
      "TIDDE takes the repeat questions off your engineering, platform and data teams.",
      "Helpers draft the answer or the fix, and a named person approves it.",
    ],
    logo: tideLogo.url,
    console: {
      fetch: {
        source: "Overview",
        query: "What is wrong right now, and where to look first?",
        params: ["scope: platform", "order: worst first"],
        fromRepo: true,
        response: [
          "Reading platform, delivery and data state…",
          "Building the Needs attention list…",
          "Illustrative: 1 figure not known (not drawn as zero)",
          "Fix drafted — waiting for a named approver",
        ],
      },
      actions: [
        {
          name: "Overview",
          body: "What is wrong right now, and where to look first.",
          fromRepo: true,
        },
        {
          name: "Delivery",
          body: "Is the platform up, and did the fix actually ship.",
          fromRepo: true,
        },
        {
          name: "AI oversight",
          body: "Which AI you run, what it may do, and who checked its work.",
          fromRepo: true,
        },
        { name: "FORGE", body: "Builds the small tools a team asks for.", fromRepo: true },
      ],
      connectors: [
        {
          name: "Connector A",
          type: "Platform",
          status: "connected",
          body: "Illustrative connector.",
          fromRepo: false,
        },
        {
          name: "Connector B",
          type: "Delivery",
          status: "syncing",
          body: "Illustrative connector.",
          fromRepo: false,
        },
        {
          name: "Connector C",
          type: "Data",
          status: "idle",
          body: "Illustrative connector.",
          fromRepo: false,
        },
      ],
    },
    secondary: { label: "Read the docs", href: "https://docs.runink.org/tidde/" },
    challenge:
      'The person on duty has a screen for each system and none for all of them. Finding the problem takes longer than fixing it. A dashboard that shows zero when it means "I did not look" gets the wrong person woken, or nobody.',
    benefits: [
      {
        title: "One screen on duty",
        body: "One Needs attention list, worst first, in place of one screen for each system.",
      },
      {
        title: "Not known is not zero",
        body: "A figure the console could not read is shown as not known, never drawn as a zero.",
      },
      {
        title: "A person approves",
        body: "Nothing is filed, changed or published until someone with the right to decide says yes.",
      },
      {
        title: "A second opinion",
        body: "Where a finding matters, an independent assessor reads the evidence first.",
      },
    ],
    steps: [
      { title: "Watch", body: "TIDDE reads the state of your platform, deliveries and data." },
      { title: "Propose", body: "Helpers draft the answer or the fix, with a plain reason." },
      { title: "Approve", body: "A named person approves. Every action is recorded with a name." },
    ],
    features: [
      { title: "Overview", body: "What is wrong right now, and where to look first." },
      { title: "Delivery", body: "Is the platform up, and did the fix actually ship." },
      {
        title: "AI oversight",
        body: "Which AI you run, what it may do, and who checked its work.",
      },
      {
        title: "Intelligence",
        body: "Which number is right, and where money or controls are slipping.",
      },
      { title: "FORGE", body: "Builds the small tools a team asks for without waiting its turn." },
      {
        title: "Your hosting",
        body: "Runs on your servers, your cloud account or Runink's shared machines. No plan sends your data to an outside AI service.",
      },
    ],
    seoTitle: "Runink TIDDE: what broke, what shipped, which number is right",
    seoDescription:
      "Runink TIDDE takes repeat questions off engineering and data teams. A person approves each change.",
  },
  {
    slug: "pulse",
    name: "Runink PULSE",
    expansion: "Prescriptive Unified Lead & Social Engine",
    promise: "Answer leads first, with marketing your own team runs.",
    subtitle: [
      "PULSE finds the companies worth calling and drafts the reply, the campaign and the follow-up.",
      "It shows which channel brings customers in. Your team decides what goes out.",
    ],
    logo: pulseLogo.url,
    console: {
      fetch: {
        source: "Lead finding",
        query: "Which companies are worth calling next?",
        params: ["rank: best first", "draft: first message"],
        fromRepo: true,
        response: [
          "Reading your site and social pages…",
          "Ranking companies worth calling…",
          "Illustrative: 5 companies ranked",
          "First replies drafted — your team decides what goes out",
        ],
      },
      actions: [
        {
          name: "Diagnose",
          body: "Know whether your site and social pages bring anyone in.",
          fromRepo: true,
        },
        { name: "Attract", body: "Find the next companies to call.", fromRepo: true },
        {
          name: "Create",
          body: "One brief becomes the month's posts, articles and emails.",
          fromRepo: true,
        },
        {
          name: "Retain",
          body: "See what each post brought in, and who may go quiet.",
          fromRepo: true,
        },
      ],
      connectors: [
        {
          name: "Connector A",
          type: "Website",
          status: "connected",
          body: "Illustrative connector.",
          fromRepo: false,
        },
        {
          name: "Connector B",
          type: "Social",
          status: "idle",
          body: "Illustrative connector. No channel publishes until you switch it on.",
          fromRepo: false,
        },
        {
          name: "Connector C",
          type: "Email",
          status: "syncing",
          body: "Illustrative connector.",
          fromRepo: false,
        },
      ],
    },
    secondary: null,
    challenge:
      "Messages from new leads sit until somebody has a minute. Campaign copy gets written at night, after the real work. Several tools each charge per seat, and it is still hard to say which channel brought a customer in.",
    benefits: [
      { title: "Diagnose", body: "Know whether your site and social pages bring anyone in." },
      {
        title: "Attract",
        body: "Find the next companies to call, with the first message drafted.",
      },
      { title: "Create", body: "One brief becomes the posts, articles and emails for the month." },
      { title: "Retain", body: "See what each post brought in, and who may go quiet." },
    ],
    steps: [
      { title: "Brief", body: "Your team writes one brief." },
      { title: "Draft", body: "PULSE drafts the replies, campaigns and follow-ups." },
      {
        title: "Decide",
        body: "Your team decides what goes out. No channel publishes until you switch it on.",
      },
    ],
    features: [
      { title: "Lead finding", body: "The companies worth calling, ranked." },
      { title: "Drafted replies", body: "A first reply ready while the lead is still warm." },
      { title: "Campaigns", body: "Posts, articles and emails from one brief." },
      { title: "Channel view", body: "Which channel brings customers in." },
      { title: "Per-seat pricing", body: "You pay per seat, not per tool." },
      {
        title: "Your hosting",
        body: "Your customer lists stay on the machines your plan names, and no outside AI service reads them.",
      },
    ],
    seoTitle: "Runink PULSE: answer leads first, spend less on agencies",
    seoDescription:
      "Runink PULSE finds the companies worth calling, drafts replies and campaigns, and shows which channel brings customers in.",
  },
];

export type Library = {
  id: "river" | "runi";
  name: string;
  role: string;
  install: string | null;
  license: string;
  github: string;
  docs: string | null;
  installer?: string;
  about: string[];
  commands?: {
    title: string;
    body: string;
    lines: string[];
  };
  principles?: {
    title: string;
    body: string;
    href?: string;
    linkLabel?: string;
  }[];
  /** Where the library sits inside a running data / AI estate. */
  enhances?: {
    heading: string;
    lead: string;
    items: { tag: string; title: string; body: string }[];
    paths?: {
      label: string;
      steps: { text: string; kind?: "far" | "hero" }[];
      note: string;
      highlight?: boolean;
    }[];
    href?: string;
    linkLabel?: string;
  };
};

export const libraries: Library[] = [
  {
    id: "river",
    name: "Runink River",
    role: "A full KDE Plasma desktop in River colours. Boot from USB, meet the Runink puppy, and choose Try or Install.",
    install: null,
    license: "MIT userspace · GPL-2.0-only kernel · CDDL-1.0 ZFS · CC-BY-4.0 artwork",
    github: "https://github.com/org-runink/river",
    docs: "https://docs.runink.org/river/",
    installer: "https://docs.runink.org/river/user-guide/install",
    about: [
      "Runink River is a fun desktop, and the Runink puppy lives here. Put it on a USB stick, start your computer from it and pick Try or Install. You get a full desktop straight away: KDE Plasma, dressed in River's colours, with the puppy herding its flock across the pasture wallpaper.",
      "Runink River ships the operating system, its packaging and its installer. Applications and platforms are not part of it: a downstream distribution can build on Runink River, and does so outside this repository. Nothing is installed until you say so. Like it? Click Install Runink River and it moves in for good.",
    ],
    commands: {
      title: "On Linux",
      body: "The one-line installer downloads the release, checks the signature against the fingerprint pinned in KEYS, checks the ISO's sha256 and, with --write, writes the stick after you confirm its serial.",
      lines: [
        "curl -fsSL https://raw.githubusercontent.com/org-runink/river/main/install.sh | sh -s -- --dry-run",
        "curl -fsSL https://raw.githubusercontent.com/org-runink/river/main/install.sh | sh -s -- --write /dev/sdX",
      ],
    },
    enhances: {
      heading: "A desktop that answers to you. Not to a cloud.",
      lead: "Under the puppy sits a machine you can actually read: its own kernel (linux-runink), its own signed [runink] package repository, s6 instead of systemd, and an encrypted ZFS disk. Nothing in the image reports usage or phones home.",
      paths: [
        {
          label: "A typical desktop",
          steps: [
            { text: "Power on" },
            { text: "systemd: init + logs + network + DNS + time + homes", kind: "far" },
            { text: "Telemetry & hosted services", kind: "far" },
            { text: "Desktop" },
          ],
          note: "One project runs half the machine: more code to review, more to break, more traffic you never asked for.",
        },
        {
          label: "Runink River",
          highlight: true,
          steps: [
            { text: "Power on" },
            { text: "s6: start + supervise, nothing else", kind: "hero" },
            { text: "linux-runink" },
            { text: "Encrypted ZFS" },
            { text: "KDE Plasma" },
          ],
          note: "Small init, signed packages, your key. Nothing phones home.",
        },
      ],
      items: [
        {
          tag: "s6 init",
          title: "Small enough to read.",
          body: "s6 starts the machine and looks after its services — nothing else. A service is a folder with a short script. A reproducible build of the whole image is planned: the ISO is not reproducible yet.",
        },
        {
          tag: "ZFS & encryption",
          title: "Your key never stays on the machine.",
          body: "The whole disk is encrypted ZFS. You unlock it at boot with your passphrase or the recovery key the installer gave you. There is no back door.",
        },
        {
          tag: "Boot environments",
          title: "An update went wrong? Roll back.",
          body: "Take a snapshot of the boot environment before you update and roll back to it by hand from the live USB stick. Installing each update into a new boot environment is not built yet.",
        },
        {
          tag: "Zero telemetry · firewall",
          title: "Closed by default. Quiet by design.",
          body: "No usage reports, no hosted calls. The firewall keeps ports shut — even SSH stays closed until you open it yourself.",
        },
      ],
      href: "https://docs.runink.org/river/",
      linkLabel: "Read the Runink River documentation",
    },
  },
  {
    id: "runi",
    name: "RUNI",
    role: "Small Go packages, and matching Rust crates, that put data and AI work right inside your handler.",
    install: null,
    license: "Apache-2.0",
    github: GITHUB_ORG,
    docs: "https://docs.runink.org/runi/user-guide/choosing",
    about: [
      "It is a set of small Go packages for the data and AI work that shows up inside a running service: describing a column, ranking documents, getting JSON out of a language model, forecasting a series, versioning a table, deciding whether a signal has genuinely changed.",
      "Runi brings statistical analysis, BM25 text ranking, time-series forecasting and LLM output repair directly into your Go handler — no heavy container image, no sidecar RPC round-trip, no cluster overhead between the request and the answer.",
      "Each package stands on its own. Take one, take them all, or copy a file out. Nothing needs more than the standard library. The same ideas are also published as Rust crates named runi-<topic> on crates.io, listed with their descriptions in the documentation.",
    ],
    enhances: {
      paths: [
        {
          label: "Without RUNI",
          steps: [
            { text: "Request" },
            { text: "Go handler" },
            { text: "Sidecar service", kind: "far" },
            { text: "Answer" },
          ],
          note: "Every small question pays a network hop and a heavier image.",
        },
        {
          label: "With RUNI",
          highlight: true,
          steps: [
            { text: "Request" },
            { text: "Go handler + RUNI", kind: "hero" },
            { text: "Answer" },
          ],
          note: "The quick questions never leave the pod.",
        },
      ],
      heading: "RUNI makes every service think fast.",
      lead: "The small, constant calls your services make — rank this, forecast that, fix this LLM JSON — stop travelling across the network and run where the request already is.",
      items: [
        {
          tag: "Data jobs",
          title: "Check the data where it flows.",
          body: "Statistics, BM25 ranking and forecasting run in the service itself, so results get checked on the way in and out — without booking cluster time for a one-line question.",
        },
        {
          tag: "Microservices",
          title: "No sidecar. No round-trip.",
          body: "The work lands in the handler itself. No extra service to orchestrate, no RPC hop, no heavy container image between the request and the answer.",
        },
        {
          tag: "Kubernetes pods and Linux edge nodes",
          title: "Sub-millisecond, where you already run.",
          body: "Data processing and agent loops execute natively inside the pod or on the edge node, with nothing added to the image but the standard library.",
        },
        {
          tag: "Local inference servers",
          title: "Your model talks. RUNI makes it make sense.",
          body: "Next to whichever local inference server you run, RUNI repairs the JSON, ranks the context and checks the output — so agent harnesses keep moving instead of crashing on a stray bracket.",
        },
      ],
      href: "https://pkg.go.dev/github.com/org-runink/runi#readme-benchmarks",
      linkLabel: "See what was measured, and on what hardware",
    },
    principles: [
      {
        title: "Zero dependencies",
        body: "Standard library only, in every package, without third-party dependencies locking you in. There is no transitive tree to audit and nothing to pin.",
      },
      {
        title: "Measured, not asserted",
        body: "Performance claims in the repository come with the benchmark that produced them and the hardware it ran on. See what was measured and how.",
        href: "https://pkg.go.dev/github.com/org-runink/runi#readme-benchmarks",
        linkLabel: "Read the benchmarks",
      },
    ],
  },
];

/*
 * The two dropdowns on the contact form.
 *
 * The products are the seven rooms of the tower, in the order the tower shows them. RUNI carries
 * "open-source libraries" in its label because it IS the libraries: there used to be a separate
 * "Libraries" entry beside it, so the same thing appeared twice and the reader had to guess which
 * one to pick. The old `open-source` value still arrives from older links and is mapped to runi
 * rather than dropped, so those links keep working.
 *
 * `tide` is TIDDE's value. It is the legacy spelling and it is wired through the whole site, so it
 * stays until that rename is done properly in one pass.
 */
export const productOptions = [
  { value: "face", label: "Runink FACE" },
  { value: "tide", label: "Runink TIDDE" },
  { value: "pulse", label: "Runink PULSE" },
  { value: "luna", label: "Runink LUNA" },
  { value: "river", label: "Runink River" },
  { value: "barn", label: "Runink BARN" },
  { value: "runi", label: "Runink RUNI — open-source libraries" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

/*
 * What someone wants from us. Every entry has to make sense for every product: the list used to
 * carry "Send one month of invoices", which is a FACE request and reads as nonsense next to RIVER
 * or BARN. It is now "Try it on my own data", which is the same offer in words that fit all seven,
 * and self-hosting has an entry of its own because RIVER, BARN and RUNI are installed rather than
 * bought.
 */
export const requestTypes = [
  { value: "demo", label: "A demo" },
  { value: "invoices", label: "Try it on my own data" },
  { value: "install", label: "Help installing or self-hosting" },
  { value: "quote", label: "Pricing or a quote" },
  { value: "support", label: "Support" },
  { value: "partnership", label: "Partnership" },
  { value: "information", label: "Something else" },
] as const;

/** Read ?product= and ?intent= into valid form defaults. */
export function contactDefaults(search: { product?: unknown; intent?: unknown }) {
  const normalized =
    search.product === "tidde"
      ? "tide"
      : search.product === "open-source"
        ? "runi"
        : search.product;
  const product = productOptions.some((o) => o.value === normalized) ? (normalized as string) : "";
  const intent = requestTypes.some((o) => o.value === search.intent)
    ? (search.intent as string)
    : "demo";
  return { product, intent };
}

export const team = [
  {
    name: "Daniel Paes",
    role: "Founder & CEO",
    photo: "daniel-paes",
    initials: "DP",
    tags: ["20+ yrs Architecture", "FINOS Ambassador"],
    about: [
      "Has spent more than twenty years running digital transformation and modernisation programmes for global organisations.",
      "Founded Runink and sets its architecture. He is a FINOS Ambassador (FINOS is the Fintech Open Source Foundation, part of the Linux Foundation).",
    ],
  },
  {
    name: "Wissam Farag",
    role: "CTO",
    photo: "wissam-farag",
    initials: "WF",
    tags: ["15 yrs Critical Infra", "Regulated Banking"],
    about: [
      "Technology only counts when the people who use it can rely on it every day.",
      "15 years of Microsoft 365 environments and critical, regulated virtual infrastructures across banking and public-sector authorities.",
    ],
  },
] as const;

/**
 * Only owner-approved public partners appear here. These four were confirmed by the owner as
 * approved partners on 2026-12-11; the list stays owner-approved only. Logos are the companies'
 * official brand-kit files, unmodified (see public/images/partners). `onLight` places a logo on a
 * white chip when only a dark-on-light version exists.
 */
export const partners: { name: string; logo: string; onLight?: boolean }[] = [
  { name: "Google Cloud", logo: "/images/partners/gcp.svg" },
  { name: "Amazon Web Services", logo: "/images/partners/aws.png", onLight: true },
  { name: "Snowflake", logo: "/images/partners/snowflake.svg" },
  { name: "Databricks", logo: "/images/partners/databricks.svg" },
];

/**
 * Runink BARN, as shown in the libraries section. Only the published Rust foundation crates are
 * listed: the names, versions, licence and descriptions are the ones crates.io serves for them
 * (checked 2026-12-10). They have no repository link there, so each links to its crates.io page.
 */
export const barn = {
  name: "Runink BARN",
  acronym: "Branchable Append-only Record Node-store",
  description:
    "Open Rust foundations for Runink BARN — append-only, versioned, sealed-at-rest storage, published on crates.io under Apache-2.0.",
  docsUrl: "https://docs.runink.org/barn/",
  license: "Apache-2.0",
  /** The plain-language "where it fits" block shown above the crates. Facts: docs.runink.org/barn (what is BARN, FAQ and limits). */
  fits: {
    heading: "BARN remembers every change your applications make.",
    lead: "BARN is the place where an application keeps its own data: its settings, its records, its state. Changes are added to the record instead of written over it, and every file is sealed with encryption before it is stored.",
    paths: [
      {
        label: "Without BARN",
        steps: [
          { text: "Application" },
          { text: "Its own database to run and secure", kind: "far" },
          { text: "Latest value only" },
        ],
        note: "Each application looks after its own database, and changing a record usually replaces the old one.",
      },
      {
        label: "With BARN",
        highlight: true,
        steps: [
          { text: "Application" },
          { text: "BARN tables", kind: "hero" },
          { text: "Sealed files on an object server" },
        ],
        note: "Changes are added, not written over. Older versions stay readable until you choose to clear them.",
      },
    ],
    items: [
      {
        tag: "History",
        title: "Go back to how it was.",
        body: "Every BARN table is versioned. Read it as it stood at an earlier version, until you choose to clear old history.",
      },
      {
        tag: "Sealed at rest",
        title: "Locked before it is stored.",
        body: "The store only ever holds ciphertext. There is no plain-text mode: without its key, BARN refuses to open.",
      },
      {
        tag: "Safe changes",
        title: "Nothing silently overwritten.",
        body: "Concurrent writers do not overwrite each other: a writer that loses a race re-reads and retries, and a grouped transaction is refused outright if a table it read has moved on. Tables kept in one group are saved together or not at all.",
      },
      {
        tag: "One place",
        title: "One store, not a database per app.",
        body: "Applications keep their settings, catalogues and state in BARN, so there is one layer to back up and one set of keys to rotate. Keep the keys with the backup: a copy of the data without them restores nothing. Look at it with a SQL client, read-only: changes go through the application that owns the data.",
      },
    ],
  },
  cratesHeading: "The crates BARN is built from",
  cratesLead:
    "The five BARN itself is assembled from, which you can use on their own. They are part of the twenty-one crates listed further down, on crates.io under Apache-2.0.",
  crates: [
    {
      name: "runi-barn",
      version: "0.2.0",
      description:
        "Append-only versioned key/value tables on an object store: Avro data files, a JSON commit log, time travel, every object sealed at rest.",
    },
    {
      name: "runi-seal",
      version: "0.1.0",
      description:
        "AES-256-GCM envelope encryption for data at rest: a random DEK per object, wrapped by a rotating KEK.",
    },
    {
      name: "runi-avro",
      version: "0.1.0",
      description:
        "Apache Avro binary encoding and Object Container Files (null and deflate codecs), std only.",
    },
    {
      name: "runi-delta",
      version: "0.1.0",
      description:
        "Embedded Delta Lake tables (Parquet data + _delta_log JSON), every file sealed at rest.",
    },
    {
      name: "runi-context",
      version: "0.1.0",
      description:
        "Cancellation and deadlines for blocking waits, the std-only analogue of Go's context.Context.",
    },
  ],
} as const;

export const crateUrl = (name: string) => `https://crates.io/crates/${name}`;

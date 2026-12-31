// Complete data for the 7 interactive Runink Tower rooms (Stitch redesign steps 1–9).
// Logos and room backgrounds are served from public/images/ via publicAsset().

import type { RoomMotionVariant } from "@/lib/motion";
import { publicAsset } from "@/lib/assets";

export type RoomId = "pulse" | "river" | "runi" | "luna" | "tidde" | "barn" | "face";
export type AccentTone = "amber" | "olive";

export type RoomEvidenceItem = {
  icon:
    | "camera"
    | "file"
    | "receipt"
    | "scale"
    | "clock"
    | "shield"
    | "lock"
    | "history"
    | "box"
    | "speed"
    | "server"
    | "linkoff"
    | "eyeoff"
    | "wifioff"
    | "heart"
    | "users"
    | "store"
    | "campaign"
    | "check"
    | "book";
  tone: AccentTone;
  label: string;
  note: string;
  badge?: string;
};

export type RoomTabCase = {
  id: string;
  tabLabel: string;
  eyebrow: string;
  badge: string;
  title: string;
  story: string;
  evidenceHeading: string;
  evidence: RoomEvidenceItem[];
  pattern: string;
  cardTitle: string;
  cardStatusDefault: string;
  cardStatusDone: string;
  cardMetric: string;
  meta: { label: string; value: string }[];
  summaryLabel: string;
  summary: string;
  footerNote: string;
  resetLabel: string;
  actionLabel: string;
  actionDoneLabel: string;
};

export type RoomDefinition = {
  id: RoomId;
  routeSlug: RoomId;
  name: string;
  shortName: string;
  floorOrder: number;
  floorLabel: string;
  roomLabel: string;
  towerSubtitle: string;
  accent: AccentTone;
  isOpenSource?: boolean;
  openSourceMeta?: {
    license: string;
    github: string;
    docs: string;
    summary: string;
    highlights: { label: string; detail: string }[];
  };
  logoFile: string;
  /** Which entrance this room plays when the reader walks into it. */
  motion: RoomMotionVariant;
  roomImageFile: string;
  roomImageAlt: string;
  // Tower cutaway coordinates & SVG leader line (viewBox 0 0 1000 562.5)
  hotspot: { left: string; top: string; widthClass: string; heightClass: string };
  cardPosition: { side: "left" | "right"; top: string };
  leaderPoints: string;
  // Landing story stage copy
  landingBadge: string;
  landingQuote: string;
  landingStory: string;
  landingChips: string[];
  storySvg: { leftCaption: string; leftBadge: string; rightCaption: string };
  // Tower cutaway detail panel
  towerDetailRoom: string;
  towerDetailStatus: string;
  towerDetailTitle: string;
  towerDetailDesc: string;
  towerDetailTags: string[];
  // Room page hero
  heroHeadlineTop: string;
  heroHeadlineAccent: string;
  heroBody: string;
  heroPrimaryCta: string;
  heroPrimaryHref: string;
  heroSecondaryCta: string;
  heroSecondaryHref: string;
  heroSecondaryExternal?: boolean;
  heroFootnote: string;
  // Strip under room hero
  stripTitle: string;
  stripBadge: string;
  stripStats: { label: string; value: string; accent?: AccentTone }[];
  stripItems: { title: string; meta: string; badge: string; caseId: string; tone: AccentTone }[];
  // Interactive desk section
  deskEyebrow: string;
  deskTitle: string;
  deskSectionId: string;
  cases: RoomTabCase[];
  // 3-step section
  stepsTitle: string;
  steps: { title: string; body: string }[];
  // 4 Q&A cards
  questions: { q: string; a: string }[];
  // Bottom CTA band
  ctaEyebrow: string;
  ctaTitle: string;
  ctaDesc: string;
  ctaBtnLabel: string;
  ctaBackLabel: string;
};

export const roomLogoUrl = (room: Pick<RoomDefinition, "logoFile">) =>
  publicAsset(`images/${room.logoFile}`);

export const roomImageUrl = (room: Pick<RoomDefinition, "roomImageFile">) =>
  publicAsset(`images/${room.roomImageFile}`);

export const ROOMS: RoomDefinition[] = [
  {
    id: "pulse",
    motion: "spotlight",
    routeSlug: "pulse",
    name: "Runink PULSE",
    shortName: "PULSE",
    floorOrder: 1,
    floorLabel: "Top Floor · Meeting Room",
    roomLabel: "Meeting Room",
    towerSubtitle: "Marketing & First Replies",
    accent: "amber",
    logoFile: "pulse-logo.png",
    roomImageFile: "room-pulse-bg.webp",
    roomImageAlt:
      "Inside the Top Floor Meeting Room with the Runink PULSE team reviewing warm leads and drafted replies",
    hotspot: { left: "50%", top: "22%", widthClass: "w-28", heightClass: "h-16" },
    cardPosition: { side: "right", top: "9%" },
    leaderPoints: "784,96 725,96 500,124",
    landingBadge: "Answer Before They Leave",
    landingQuote: "“Someone wanted to buy. Nobody answered.”",
    landingStory:
      "A buyer with money in hand wrote to you this morning. Whoever answers first usually keeps them. PULSE finds them, drafts the first reply in your voice while the message is still warm, and waits for your yes.",
    landingChips: ["Finds warm leads", "Writes first reply", "You stay in charge"],
    storySvg: {
      leftCaption: "Warm lead waiting in inbox.",
      leftBadge: "NO REPLY",
      rightCaption: "First reply drafted. Ready to send.",
    },
    towerDetailRoom: "Meeting Room · Top Floor",
    towerDetailStatus: "Warm Leads",
    towerDetailTitle: "Runink PULSE — Someone wanted to buy. Nobody answered.",
    towerDetailDesc:
      "Finds the buyers who are ready now, writes the first reply while the message is still warm, and shows what actually brought them in. You press send.",
    towerDetailTags: ["Finds warm leads", "Writes first reply", "You stay in charge"],
    heroHeadlineTop: "Someone tried to give you money today.",
    heroHeadlineAccent: "By tonight they will have given it to someone else.",
    heroBody:
      "The gap between a buyer writing to you and somebody answering is the gap a competitor walks through. PULSE finds the people who are ready now, drafts the first reply in your voice while the message is still warm, and shows you which message brought them in. Nothing leaves until you press send.",
    heroPrimaryCta: "Try the Reply Desk",
    heroPrimaryHref: "#reply-desk",
    heroSecondaryCta: "Test with your inbox",
    heroSecondaryHref: "/contact?product=pulse&intent=demo",
    heroFootnote: "Nothing sends without your click. Every reply sounds like your team.",
    stripTitle: "Warm Leads Spotted Today",
    stripBadge: "18 warm leads · 4m avg reply",
    stripStats: [
      { label: "First replies drafted", value: "18" },
      { label: "Approved by you", value: "100%", accent: "olive" },
    ],
    stripItems: [
      {
        title: "Northside Bakery",
        meta: "Asked about weekly pallets · 4m ago",
        badge: "Warm",
        caseId: "bakery",
        tone: "amber",
      },
      {
        title: "Harbor Freight Co.",
        meta: "Clicked pricing twice · 19m ago",
        badge: "Ready",
        caseId: "harbor",
        tone: "amber",
      },
      {
        title: "Pinewood Supply",
        meta: "Replied to spring note · 38m ago",
        badge: "Hot",
        caseId: "pinewood",
        tone: "olive",
      },
    ],
    deskEyebrow: "Thursday, 10:05 a.m. · See it work",
    deskTitle: "Spot the right buyer. Send the first reply fast.",
    deskSectionId: "reply-desk",
    cases: [
      {
        id: "bakery",
        tabLabel: "Northside Bakery",
        eyebrow: "LEAD 01 · WEB INQUIRY",
        badge: "Arrived 4m ago",
        title: "“Can you deliver 12 pallets every Tuesday?”",
        story:
          "A real buyer filled out your contact form while your sales team was in the morning meeting. Without PULSE, this message sits unread until afternoon—after they’ve already called someone else.",
        evidenceHeading: "Clues PULSE spotted right away",
        evidence: [
          {
            icon: "store",
            tone: "amber",
            label: "Northside Bakery",
            note: "3 miles from Door 2",
            badge: "Local fit",
          },
          {
            icon: "campaign",
            tone: "olive",
            label: "Came from",
            note: "Tuesday Delivery Postcard",
            badge: "Tracked",
          },
          {
            icon: "clock",
            tone: "amber",
            label: "Needs",
            note: "Weekly Tuesday morning drop",
            badge: "Slot open",
          },
        ],
        pattern: "Your Tuesday Delivery Postcard brought in 6 of this week’s 18 leads.",
        cardTitle: "First Reply Draft",
        cardStatusDefault: "Waiting for your click",
        cardStatusDone: "Approved · Sent to Samira Patel",
        cardMetric: "$2,400/mo",
        meta: [
          { label: "Replying to", value: "Samira Patel · Northside Bakery" },
          { label: "What brought them in", value: "Tuesday Delivery Postcard" },
        ],
        summaryLabel: "Friendly first reply",
        summary:
          "“Hi Samira—thanks for reaching out! We already run a Tuesday morning route three miles from your bakery and have room for 12 pallets starting next week. Would a quick 10-minute call at 2:00 p.m. work to lock in your rate?”",
        footerNote: "You stay in charge. Edit or approve with one tap.",
        resetLabel: "Reset",
        actionLabel: "Approve & Send Reply",
        actionDoneLabel: "Reply Sent",
      },
      {
        id: "harbor",
        tabLabel: "Harbor Freight Co.",
        eyebrow: "LEAD 02 · PRICING PAGE",
        badge: "Checked 19m ago",
        title: "Harbor Freight Co. opened your rate sheet twice.",
        story:
          "Their operations manager compared your pallet rates this morning and downloaded the service map. PULSE flags the real buying signal so you can follow up while you are top of mind.",
        evidenceHeading: "Clues PULSE spotted right away",
        evidence: [
          {
            icon: "store",
            tone: "amber",
            label: "Harbor Freight Co.",
            note: "40-pallet buyer",
            badge: "High fit",
          },
          {
            icon: "campaign",
            tone: "olive",
            label: "Came from",
            note: "Port Lane Comparison Guide",
            badge: "Tracked",
          },
          {
            icon: "clock",
            tone: "amber",
            label: "Checked",
            note: "Overnight cold-chain rates",
            badge: "Active",
          },
        ],
        pattern: "Buyers who read the Port Lane Guide reply 3x faster to a same-day note.",
        cardTitle: "First Reply Draft",
        cardStatusDefault: "Waiting for your click",
        cardStatusDone: "Approved · Sent to Devon Brooks",
        cardMetric: "$6,800/mo",
        meta: [
          { label: "Replying to", value: "Devon Brooks · Harbor Freight Co." },
          { label: "What brought them in", value: "Port Lane Comparison Guide" },
        ],
        summaryLabel: "Friendly first reply",
        summary:
          "“Hi Devon—saw you were looking at our overnight port lane rates today. If you’re planning next month’s cold-chain runs, I can send over a one-page quote for your exact volume before 3:00 p.m. Want me to put that together?”",
        footerNote: "You stay in charge. Edit or approve with one tap.",
        resetLabel: "Reset",
        actionLabel: "Approve & Send Reply",
        actionDoneLabel: "Reply Sent",
      },
      {
        id: "pinewood",
        tabLabel: "Pinewood Supply",
        eyebrow: "LEAD 03 · SPRING CAMPAIGN",
        badge: "Replied 38m ago",
        title: "“We’re switching carriers next Monday—got room?”",
        story:
          "Pinewood Supply replied directly to your spring check-in email asking about next Monday’s pickup. PULSE drafted a clear answer with your open dock time so you never miss the handoff.",
        evidenceHeading: "Clues PULSE spotted right away",
        evidence: [
          {
            icon: "store",
            tone: "olive",
            label: "Pinewood Supply",
            note: "Returning buyer",
            badge: "Hot",
          },
          {
            icon: "campaign",
            tone: "amber",
            label: "Came from",
            note: "Spring Route Check-In Note",
            badge: "Tracked",
          },
          {
            icon: "clock",
            tone: "olive",
            label: "Needs",
            note: "Monday 8:00 a.m. dock pickup",
            badge: "Slot open",
          },
        ],
        pattern: "Spring Route Check-In Note turned 4 past buyers into active orders.",
        cardTitle: "First Reply Draft",
        cardStatusDefault: "Waiting for your click",
        cardStatusDone: "Approved · Sent to Carla Gomez",
        cardMetric: "$4,100/mo",
        meta: [
          { label: "Replying to", value: "Carla Gomez · Pinewood Supply" },
          { label: "What brought them in", value: "Spring Route Check-In Note" },
        ],
        summaryLabel: "Friendly first reply",
        summary:
          "“Hi Carla—great to hear from you! Yes, we have an 8:00 a.m. pickup slot open next Monday and can hold it for your team today. Just reply with your pallet count and we’ll confirm the truck.”",
        footerNote: "You stay in charge. Edit or approve with one tap.",
        resetLabel: "Reset",
        actionLabel: "Approve & Send Reply",
        actionDoneLabel: "Reply Sent",
      },
    ],
    stepsTitle: "First to reply, without sounding like a robot.",
    steps: [
      {
        title: "Spot",
        body: "PULSE watches your forms, emails, and pages so real buyers are lifted straight to the top of your list.",
      },
      {
        title: "Draft",
        body: "It writes a warm, clear first reply using your real schedule and rates—never canned marketing fluff.",
      },
      {
        title: "You Approve",
        body: "Nothing goes out until you click send, and PULSE shows which message actually won the customer.",
      },
    ],
    questions: [
      {
        q: "“Does it send on its own?”",
        a: "Never. Every reply waits for your click so your team always has the final say.",
      },
      {
        q: "“Who does it pick first?”",
        a: "Real buyers asking clear questions or checking pricing—never spam or cold bots.",
      },
      {
        q: "“Will it sound robotic?”",
        a: "No. It uses your own plain words, your routes, and your real open times.",
      },
      {
        q: "“Do we see what worked?”",
        a: "Yes. PULSE shows plainly which note, postcard, or page brought each buyer in.",
      },
    ],
    ctaEyebrow: "Start with Runink PULSE",
    ctaTitle: "Never let a warm lead go cold waiting on a reply.",
    ctaDesc:
      "Tell us who you want to reach. We’ll show you how PULSE spots the right buyers, drafts the first friendly reply, and keeps you in charge.",
    ctaBtnLabel: "Request a demo for PULSE",
    ctaBackLabel: "Back to Reply Desk",
  },
  {
    id: "river",
    motion: "vault",
    routeSlug: "river",
    name: "Runink River",
    shortName: "River",
    floorOrder: 2,
    floorLabel: "Floor 3 · Security Room",
    roomLabel: "Security Room",
    towerSubtitle: "Safe, Private Computers",
    accent: "olive",
    logoFile: "river-logo.png",
    roomImageFile: "room-river-bg.webp",
    roomImageAlt:
      "Inside the Floor 3 Security Room for Runink River showing locked-down workstations and local keys",
    hotspot: { left: "38.5%", top: "39.5%", widthClass: "w-24", heightClass: "h-16" },
    cardPosition: { side: "left", top: "25%" },
    leaderPoints: "216,185 268,185 385,222",
    landingBadge: "Safe Computers",
    landingQuote: "“Your computers shouldn't report back to strangers.”",
    landingStory:
      "A clean, locked-down computer system for your team. Plug it in, unlock it with your own key, and work with zero tracking.",
    landingChips: ["Zero tracking", "Unlocks with your key", "Clean from day one"],
    storySvg: {
      leftCaption: "Devices leaking data outside.",
      leftBadge: "TRACKED",
      rightCaption: "Locked with your own key.",
    },
    towerDetailRoom: "Security Room · Floor 3",
    towerDetailStatus: "Safe Computers",
    towerDetailTitle: "Runink River — Your computers shouldn't report back to strangers.",
    towerDetailDesc:
      "A clean, locked-down computer system that only unlocks with your own key. Zero tracking, zero snooping, ready to run from day one.",
    towerDetailTags: ["Zero tracking", "Unlocks with your key", "Clean from day one"],
    heroHeadlineTop: "Your computers talk all day.",
    heroHeadlineAccent: "River keeps it inside.",
    heroBody:
      "Most office computers quietly send your notes, lists, and files to outside servers you never agreed to. River locks your work with your own key so nothing leaves your walls without your say-so.",
    heroPrimaryCta: "Try the Gatekeeper",
    heroPrimaryHref: "#river-gate",
    heroSecondaryCta: "Read River docs",
    heroSecondaryHref: "https://docs.runink.org/river/",
    heroSecondaryExternal: true,
    heroFootnote: "Runs on your own computers or ours. Locked with your key, never ours.",
    stripTitle: "Protected Devices Today",
    stripBadge: "3 desks guarded · 0 outside leaks",
    stripStats: [
      { label: "Quiet blocks today", value: "84" },
      { label: "Outside leaks", value: "0", accent: "olive" },
    ],
    stripItems: [
      {
        title: "Front Desk Laptop",
        meta: "37 silent pings stopped · Locked",
        badge: "Safe",
        caseId: "frontdesk",
        tone: "olive",
      },
      {
        title: "Finance Spreadsheet PC",
        meta: "29 silent pings stopped · Locked",
        badge: "Safe",
        caseId: "finance",
        tone: "olive",
      },
      {
        title: "Warehouse Dispatch Tablet",
        meta: "18 silent pings stopped · Locked",
        badge: "Safe",
        caseId: "dispatch",
        tone: "olive",
      },
    ],
    deskEyebrow: "Wednesday, 11:05 a.m. · See it work",
    deskTitle: "Three quiet leaks stopped. Zero work interrupted.",
    deskSectionId: "river-gate",
    cases: [
      {
        id: "frontdesk",
        tabLabel: "Front Desk Laptop",
        eyebrow: "DESK 01 · RECEPTION",
        badge: "37 pings blocked",
        title: "Everyday apps were phoning home every few minutes.",
        story:
          "Even when nobody was using the browser, three background helpers tried to send typing habits, open file names, and printer lists to outside tracking servers. River stopped every one silently.",
        evidenceHeading: "What River caught by 11:06 a.m.",
        evidence: [
          {
            icon: "eyeoff",
            tone: "amber",
            label: "Background helper",
            note: "Tried to send open file list",
            badge: "Blocked",
          },
          {
            icon: "wifioff",
            tone: "amber",
            label: "Ad tracker",
            note: "Tried to ping outside server",
            badge: "Blocked",
          },
          {
            icon: "shield",
            tone: "olive",
            label: "Office printer & email",
            note: "Kept running locally",
            badge: "Allowed",
          },
        ],
        pattern: "Staff never saw a pop-up or slowdown—only outside trackers were stopped.",
        cardTitle: "Your Key Only",
        cardStatusDefault: "Sealed inside your walls",
        cardStatusDone: "Trusted address added · Key stays yours",
        cardMetric: "0 leaks",
        meta: [
          { label: "Key held by", value: "Your Team Only" },
          { label: "What leaves", value: "Only addresses you approve" },
        ],
        summaryLabel: "Plain-English summary",
        summary:
          "The Front Desk Laptop is locked with your company’s own key. Your email, shipping portal, and local printer work normally, while 37 silent background trackers were stopped at the door.",
        footerNote: "You hold the key. Even Runink cannot peek inside.",
        resetLabel: "Keep strict lock",
        actionLabel: "Approve Trusted Address",
        actionDoneLabel: "Address Approved",
      },
      {
        id: "finance",
        tabLabel: "Finance PC",
        eyebrow: "DESK 02 · ACCOUNTING",
        badge: "29 pings blocked",
        title: "Spreadsheet add-ins tried to copy numbers outside.",
        story:
          "A free spreadsheet helper tried to upload Q4 payroll sheets to an outside cloud server for smart tips. River blocked the upload immediately while keeping the spreadsheet open.",
        evidenceHeading: "What River caught by 11:06 a.m.",
        evidence: [
          {
            icon: "eyeoff",
            tone: "amber",
            label: "Sheet add-in",
            note: "Tried to upload Q4_Payroll.xlsx",
            badge: "Blocked",
          },
          {
            icon: "wifioff",
            tone: "amber",
            label: "Telemetry agent",
            note: "Tried to log keystrokes",
            badge: "Blocked",
          },
          {
            icon: "shield",
            tone: "olive",
            label: "Local accounting folder",
            note: "Kept synced to BARN",
            badge: "Allowed",
          },
        ],
        pattern: "Payroll numbers never left the accounting desk.",
        cardTitle: "Your Key Only",
        cardStatusDefault: "Sealed inside your walls",
        cardStatusDone: "Trusted bank portal added · Key stays yours",
        cardMetric: "0 leaks",
        meta: [
          { label: "Key held by", value: "Your Team Only" },
          { label: "What leaves", value: "Only addresses you approve" },
        ],
        summaryLabel: "Plain-English summary",
        summary:
          "The Finance PC keeps every spreadsheet inside your own network. When an add-in tried to send Q4 payroll outside, River stopped it silently without interrupting your work.",
        footerNote: "You hold the key. Even Runink cannot peek inside.",
        resetLabel: "Keep strict lock",
        actionLabel: "Approve Trusted Address",
        actionDoneLabel: "Address Approved",
      },
      {
        id: "dispatch",
        tabLabel: "Dispatch Tablet",
        eyebrow: "DESK 03 · LOADING DOCK",
        badge: "18 pings blocked",
        title: "Dock tablets stayed fast without leaking routes.",
        story:
          "Warehouse tablets were sending live delivery routes and customer addresses to a third-party map tracker. River kept local dock routing instant and cut off the outside tracker.",
        evidenceHeading: "What River caught by 11:06 a.m.",
        evidence: [
          {
            icon: "eyeoff",
            tone: "amber",
            label: "Map tracker",
            note: "Tried to share customer stops",
            badge: "Blocked",
          },
          {
            icon: "wifioff",
            tone: "amber",
            label: "Crash reporter",
            note: "Tried to bundle dock photos",
            badge: "Blocked",
          },
          {
            icon: "shield",
            tone: "olive",
            label: "Dock scanner & printer",
            note: "Kept running locally",
            badge: "Allowed",
          },
        ],
        pattern: "Delivery schedules stay private to your own dispatchers.",
        cardTitle: "Your Key Only",
        cardStatusDefault: "Sealed inside your walls",
        cardStatusDone: "Trusted carrier portal added · Key stays yours",
        cardMetric: "0 leaks",
        meta: [
          { label: "Key held by", value: "Your Team Only" },
          { label: "What leaves", value: "Only addresses you approve" },
        ],
        summaryLabel: "Plain-English summary",
        summary:
          "The Warehouse Dispatch Tablet talks only to your own dock server and label printer. All 18 outside tracking pings were blocked without slowing down a single scan.",
        footerNote: "You hold the key. Even Runink cannot peek inside.",
        resetLabel: "Keep strict lock",
        actionLabel: "Approve Trusted Address",
        actionDoneLabel: "Address Approved",
      },
    ],
    stepsTitle: "Safe computers without slowing anyone down.",
    steps: [
      {
        title: "Watch",
        body: "River watches what tries to leave your computers in the background—catching silent trackers and snooping helpers.",
      },
      {
        title: "Lock",
        body: "Your files and messages stay sealed with a key only your team holds—never handed to outside cloud companies.",
      },
      {
        title: "Keep",
        body: "Your team keeps using the exact same laptops, printers, and tools—without anyone else listening in.",
      },
    ],
    questions: [
      {
        q: "“Will it block normal work?”",
        a: "No. Your approved sites, email, and printers run normally—only uninvited leaks are stopped.",
      },
      {
        q: "“Can anyone read our key?”",
        a: "Never. Your key stays on your own hardware—not even Runink can unlock your files.",
      },
      {
        q: "“Do we need new laptops?”",
        a: "No. River runs quietly on the computers and tablets your team already uses.",
      },
      {
        q: "“Where do files stay?”",
        a: "On your own computers or ours—never shared or sent outside your walls.",
      },
    ],
    ctaEyebrow: "Start with Runink River",
    ctaTitle: "Give your team computers that answer only to you.",
    ctaDesc:
      "We’ll show you what is quietly leaving your office network today and how River locks it down with your own key in minutes.",
    ctaBtnLabel: "Request a demo for River",
    ctaBackLabel: "Back to Gatekeeper",
  },
  {
    id: "runi",
    motion: "blueprint",
    routeSlug: "runi",
    name: "Runink RUNI",
    shortName: "RUNI",
    floorOrder: 3,
    floorLabel: "Floor 3 · AI Lab",
    roomLabel: "AI Lab",
    towerSubtitle: "Open-Source Libraries · Apache-2.0",
    accent: "olive",
    isOpenSource: true,
    openSourceMeta: {
      license: "Apache-2.0",
      github: "https://github.com/org-runink/runi",
      docs: "https://docs.runink.org/runi/user-guide/choosing",
      summary:
        "RUNI is an open-source library room, separate from Runink's commercial products. It ships standalone, zero-dependency Go packages—and matching Rust crates (`runi-<topic>`)—that put statistics, BM25 ranking, forecasting, and LLM output repair directly inside your own service.",
      highlights: [
        {
          label: "Zero dependencies",
          detail: "Standard library only in every package—no transitive tree to audit or pin.",
        },
        {
          label: "Apache-2.0 open source",
          detail:
            "Take one package, take them all, or copy a single file straight into your handler.",
        },
        {
          label: "Measured, not asserted",
          detail: "Every performance figure publishes its benchmark and the hardware it ran on.",
        },
        {
          label: "Go & Rust parity",
          detail: "Run the same ideas in Go handlers or as `runi-<topic>` crates on crates.io.",
        },
      ],
    },
    logoFile: "runi-logo.png",
    roomImageFile: "room-runi-bg.webp",
    roomImageAlt:
      "Inside the Floor 3 AI Lab open-source room for Runink RUNI Go packages and Rust crates",
    hotspot: { left: "58.5%", top: "39.5%", widthClass: "w-24", heightClass: "h-16" },
    cardPosition: { side: "right", top: "30%" },
    leaderPoints: "784,213 720,213 585,222",
    landingBadge: "Open Source · Apache-2.0",
    landingQuote: "“Zero-dependency packages right inside your handler.”",
    landingStory:
      "RUNI is our open-source room: small Go packages and matching Rust crates that run statistics, BM25 ranking, forecasting, and LLM JSON repair right inside your own service—no sidecar, no network hop.",
    landingChips: ["Apache-2.0", "Stdlib only", "Go & Rust"],
    storySvg: {
      leftCaption: "Sidecar RPC round-trips for small checks.",
      leftBadge: "EXTRA HOP",
      rightCaption: "Runs inside your own handler.",
    },
    towerDetailRoom: "AI Lab · Floor 3 · Open Source",
    towerDetailStatus: "Apache-2.0 Library",
    towerDetailTitle: "Runink RUNI — Open-source Go packages and Rust crates.",
    towerDetailDesc:
      "Standalone, zero-dependency building blocks for data and AI work inside running services. Separate from Runink's commercial products—read the source, run the benchmarks, and ship it yourself under Apache-2.0.",
    towerDetailTags: ["Apache-2.0", "Zero dependencies", "Go & Rust"],
    heroHeadlineTop: "Open-source data & AI libraries.",
    heroHeadlineAccent: "Right inside your handler.",
    heroBody:
      "RUNI is Runink's dedicated open-source room—kept separate from our commercial apps. It gives engineers standalone, standard-library Go packages and matching Rust crates for statistics, BM25 ranking, forecasting, and LLM output repair without sidecars or network hops.",
    heroPrimaryCta: "Explore the Benchmarks",
    heroPrimaryHref: "#answer-desk",
    heroSecondaryCta: "View RUNI on GitHub",
    heroSecondaryHref: "https://github.com/org-runink/runi",
    heroSecondaryExternal: true,
    heroFootnote: "Apache-2.0 open source · Standard library only · Go packages & Rust crates.",
    stripTitle: "Open-Source Room · Apache-2.0",
    stripBadge: "Stdlib only · 0 external deps",
    stripStats: [
      { label: "External dependencies", value: "0", accent: "olive" },
      { label: "Source license", value: "Apache-2.0", accent: "olive" },
    ],
    stripItems: [
      {
        title: "BM25 Ranking & Retrieval",
        meta: "Runs in-process inside Go or Rust",
        badge: "Stdlib",
        caseId: "returns",
        tone: "olive",
      },
      {
        title: "Time-Series & Stats Checks",
        meta: "Column profiling & forecasting",
        badge: "Measured",
        caseId: "carrier",
        tone: "olive",
      },
      {
        title: "LLM JSON Output Repair",
        meta: "Keeps local agent harnesses moving",
        badge: "Apache-2.0",
        caseId: "lane",
        tone: "olive",
      },
    ],
    deskEyebrow: "Open-Source Building Blocks · In-Process",
    deskTitle: "No sidecar. No round-trip. Read the source yourself.",
    deskSectionId: "answer-desk",
    cases: [
      {
        id: "returns",
        tabLabel: "BM25 Ranking",
        eyebrow: "MODULE 01 · RETRIEVAL",
        badge: "In-process",
        title: "Rank documents inside the request handler.",
        story:
          "Instead of deploying a separate vector sidecar or paying an RPC hop just to rank context chunks, RUNI executes BM25 scoring directly inside your Go service or Rust binary.",
        evidenceHeading: "What RUNI keeps simple",
        evidence: [
          {
            icon: "book",
            tone: "olive",
            label: "Standard library only",
            note: "Zero third-party imports to audit",
            badge: "Verified",
          },
          {
            icon: "speed",
            tone: "olive",
            label: "Sub-millisecond local calls",
            note: "No network hop or extra pod",
            badge: "In-process",
          },
          {
            icon: "check",
            tone: "olive",
            label: "Apache-2.0 license",
            note: "Vendor one file or import the module",
            badge: "Open",
          },
        ],
        pattern: "Published benchmarks always include the exact hardware used to measure them.",
        cardTitle: "Library Room Card",
        cardStatusDefault: "Open source · Apache-2.0",
        cardStatusDone: "Benchmark reference bookmarked",
        cardMetric: "0 deps",
        meta: [
          { label: "Language targets", value: "Go packages · Rust crates" },
          { label: "Distribution", value: "GitHub · pkg.go.dev · crates.io" },
        ],
        summaryLabel: "Engineering summary",
        summary:
          "Import only the package you need. RUNI stays out of your deployment topology—no sidecar container, no daemon to babysit, and no proprietary SaaS lock-in.",
        footerNote: "Independent open-source room—no sales contract required.",
        resetLabel: "Clear pin",
        actionLabel: "Bookmark Reference",
        actionDoneLabel: "Bookmarked",
      },
      {
        id: "carrier",
        tabLabel: "Stats & Forecasting",
        eyebrow: "MODULE 02 · SIGNAL CHECKS",
        badge: "Measured",
        title: "Describe columns and detect drift where data flows.",
        story:
          "Small statistical questions shouldn't wait on a cluster job. RUNI profiles series, forecasts trends, and flags real signal shifts directly inside your pipeline worker.",
        evidenceHeading: "What RUNI keeps simple",
        evidence: [
          {
            icon: "speed",
            tone: "olive",
            label: "Deterministic math",
            note: "Reproducible across runs and nodes",
            badge: "Stdlib",
          },
          {
            icon: "file",
            tone: "olive",
            label: "Tiny binary footprint",
            note: "Ideal for Kubernetes pods & edge Linux",
            badge: "Lean",
          },
          {
            icon: "check",
            tone: "olive",
            label: "Published benchmarks",
            note: "Inspect results on pkg.go.dev",
            badge: "Measured",
          },
        ],
        pattern:
          "Check inputs and outputs inline without spinning up an external analytics service.",
        cardTitle: "Library Room Card",
        cardStatusDefault: "Open source · Apache-2.0",
        cardStatusDone: "Benchmark reference bookmarked",
        cardMetric: "Stdlib only",
        meta: [
          { label: "Deployment", value: "Pods, edge nodes, or CLI tools" },
          { label: "License", value: "Apache-2.0" },
        ],
        summaryLabel: "Engineering summary",
        summary:
          "Drop RUNI directly into existing Go workers or Rust services. Zero runtime surprises, zero transitive dependencies, and full source transparency.",
        footerNote: "Independent open-source room—no sales contract required.",
        resetLabel: "Clear pin",
        actionLabel: "Bookmark Reference",
        actionDoneLabel: "Bookmarked",
      },
      {
        id: "lane",
        tabLabel: "LLM JSON Repair",
        eyebrow: "MODULE 03 · LOCAL INFERENCE",
        badge: "Apache-2.0",
        title: "Keep local agent loops running cleanly.",
        story:
          "Local models occasionally drop a bracket or emit trailing text. RUNI repairs and validates structured JSON output right beside your inference server so harnesses keep moving.",
        evidenceHeading: "What RUNI keeps simple",
        evidence: [
          {
            icon: "server",
            tone: "olive",
            label: "Pairs with any local server",
            note: "No external API calls required",
            badge: "Local",
          },
          {
            icon: "shield",
            tone: "olive",
            label: "Explicit failure states",
            note: "Never fabricates missing fields",
            badge: "Honest",
          },
          {
            icon: "check",
            tone: "olive",
            label: "Apache-2.0 license",
            note: "Read, fork, or contribute freely",
            badge: "Open",
          },
        ],
        pattern: "Runs directly beside the model server with zero added network latency.",
        cardTitle: "Library Room Card",
        cardStatusDefault: "Open source · Apache-2.0",
        cardStatusDone: "Benchmark reference bookmarked",
        cardMetric: "Go + Rust",
        meta: [
          { label: "Rust naming", value: "runi-<topic> on crates.io" },
          { label: "Documentation", value: "docs.runink.org/runi" },
        ],
        summaryLabel: "Engineering summary",
        summary:
          "Validate and repair structured model output without heavyweight frameworks. Built for teams operating their own inference stack.",
        footerNote: "Independent open-source room—no sales contract required.",
        resetLabel: "Clear pin",
        actionLabel: "Bookmark Reference",
        actionDoneLabel: "Bookmarked",
      },
    ],
    stepsTitle: "How engineers adopt RUNI.",
    steps: [
      {
        title: "Pick one package",
        body: "Choose only the standalone Go package or Rust crate you need—every module stands on its own.",
      },
      {
        title: "Read the code",
        body: "Standard library only means zero transitive dependency trees to audit or pin before shipping.",
      },
      {
        title: "Run in-process",
        body: "Call it right inside your handler, Kubernetes pod, or edge node with no sidecar hop.",
      },
    ],
    questions: [
      {
        q: "“Is RUNI a commercial product?”",
        a: "No. RUNI is an open-source library room licensed under Apache-2.0, kept separate from Runink's commercial products.",
      },
      {
        q: "“What dependencies does it pull in?”",
        a: "None. Every package relies strictly on the standard library.",
      },
      {
        q: "“Are Rust crates available too?”",
        a: "Yes. Matching Rust crates are published as runi-<topic> on crates.io.",
      },
      {
        q: "“Where are the benchmarks?”",
        a: "Published directly in the repository README and on pkg.go.dev with the hardware used.",
      },
    ],
    ctaEyebrow: "Open Source · Apache-2.0",
    ctaTitle: "Inspect the source, run the benchmarks, keep it simple.",
    ctaDesc:
      "RUNI lives openly on GitHub and crates.io. Browse the documentation to choose the right standalone package for your service.",
    ctaBtnLabel: "View Libraries",
    ctaBackLabel: "Back to Modules",
  },
  {
    id: "luna",
    motion: "daylight",
    routeSlug: "luna",
    name: "Runink LUNA",
    shortName: "LUNA",
    floorOrder: 4,
    floorLabel: "Floor 2 · Collaborative Open",
    roomLabel: "Collaborative Open",
    towerSubtitle: "Private Daily & Health Help",
    accent: "amber",
    logoFile: "luna-logo.png",
    roomImageFile: "room-luna-bg.webp",
    roomImageAlt:
      "Inside the Floor 2 Collaborative Open space for Runink LUNA balancing private daily notes and team handoffs",
    hotspot: { left: "42%", top: "61%", widthClass: "w-28", heightClass: "h-16" },
    cardPosition: { side: "left", top: "48%" },
    leaderPoints: "216,315 275,315 420,343",
    landingBadge: "Yours Alone",
    landingQuote: "“Your worst day should not be someone else's data.”",
    landingStory:
      "What you eat, what you weigh, what you are avoiding this week: that record is the most valuable thing any app could hold about you. LUNA keeps it on your phone and turns up every day anyway.",
    landingChips: ["Strictly private", "Daily & health help", "Works with your team"],
    storySvg: {
      leftCaption: "Private notes shared with strangers.",
      leftBadge: "EXPOSED",
      rightCaption: "Private to you. Team stays aligned.",
    },
    towerDetailRoom: "Collaborative Open Space · Floor 2",
    towerDetailStatus: "Personal & Health",
    towerDetailTitle: "Runink LUNA — Your worst day should not be someone else's data.",
    towerDetailDesc:
      "A daily companion that remembers what steadies you and helps you hold on to it, while your notes, your weight and your health stay on your own phone.",
    towerDetailTags: ["Strictly private", "Daily & health help", "Works with your team"],
    heroHeadlineTop: "Your worst day should not be someone else's data.",
    heroHeadlineAccent: "LUNA keeps it on your phone.",
    heroBody:
      "What you eat, what you weigh, what you cannot face this week: that record is the most valuable thing any app could hold about you. LUNA keeps it on your own phone, and turns up every day as a companion that remembers what steadies you and helps you do it again.",
    heroPrimaryCta: "Try the Daily Desk",
    heroPrimaryHref: "#daily-desk",
    heroSecondaryCta: "Test with your routine",
    heroSecondaryHref: "/contact?product=luna&intent=demo",
    heroFootnote: "Private notes stay on your own device. Share only what you choose.",
    stripTitle: "Daily Rhythm Kept Private",
    stripBadge: "148 private check-ins · zero cloud leaks",
    stripStats: [
      { label: "Notes kept local", value: "100%", accent: "olive" },
      { label: "Team handoffs clear", value: "14/14" },
    ],
    stripItems: [
      {
        title: "Morning Focus",
        meta: "Private plan · 1 team update",
        badge: "8:15 a.m.",
        caseId: "morning",
        tone: "amber",
      },
      {
        title: "Health & Energy",
        meta: "Doctor & sleep notes · 0 shared",
        badge: "1:00 p.m.",
        caseId: "health",
        tone: "olive",
      },
      {
        title: "Team Handoff",
        meta: "Clear wrap-up · ready for tomorrow",
        badge: "5:00 p.m.",
        caseId: "handoff",
        tone: "amber",
      },
    ],
    deskEyebrow: "Your day · See it work",
    deskTitle: "One calm desk for your life and your team.",
    deskSectionId: "daily-desk",
    cases: [
      {
        id: "morning",
        tabLabel: "Morning Focus",
        eyebrow: "MOMENT 01 · 8:15 A.M.",
        badge: "Strictly private",
        title: "Start the morning without three different apps.",
        story:
          "You jot down a personal dentist reminder, how well you slept, and the two things your team actually needs from you today. LUNA separates what stays yours from what helps the team.",
        evidenceHeading: "How LUNA sorts your morning note",
        evidence: [
          {
            icon: "lock",
            tone: "amber",
            label: "Dentist at 3:30 p.m.",
            note: "Personal calendar",
            badge: "Private",
          },
          {
            icon: "heart",
            tone: "amber",
            label: "Sleep & water check-in",
            note: "On your device",
            badge: "Private",
          },
          {
            icon: "users",
            tone: "olive",
            label: "Warehouse count ready",
            note: "By 11:00 a.m.",
            badge: "Shared",
          },
        ],
        pattern: "Your personal life never shows up on anyone else’s screen.",
        cardTitle: "Daily Card",
        cardStatusDefault: "2 private · 1 shared",
        cardStatusDone: "Private locked · Team update sent",
        cardMetric: "On your device",
        meta: [
          { label: "Kept only for you", value: "Dentist & sleep check-in" },
          { label: "Shared with team", value: "Busy 3–4 p.m. · Count at 11" },
        ],
        summaryLabel: "Plain-English summary",
        summary:
          "Your team sees only that you’re heads-down on the warehouse count until 11:00 a.m. and stepping out briefly at 3:00 p.m. Your health notes and personal errands stay locked on your device.",
        footerNote: "You decide. Nothing shares until you tap.",
        resetLabel: "Reset",
        actionLabel: "Keep Private & Share Update",
        actionDoneLabel: "Private & Shared",
      },
      {
        id: "health",
        tabLabel: "Health & Energy",
        eyebrow: "MOMENT 02 · 1:00 P.M.",
        badge: "Zero cloud sharing",
        title: "Track medication, meals, or energy in peace.",
        story:
          "Everyday health notes shouldn’t be stored on an ad company’s server. LUNA keeps your check-ins encrypted on your own device and nudges you gently when you want a reminder.",
        evidenceHeading: "How LUNA sorts your afternoon note",
        evidence: [
          {
            icon: "heart",
            tone: "amber",
            label: "Afternoon walk & water",
            note: "Personal reminder",
            badge: "Private",
          },
          {
            icon: "lock",
            tone: "amber",
            label: "Prescription refill note",
            note: "Next Tuesday",
            badge: "Private",
          },
          {
            icon: "users",
            tone: "olive",
            label: "20-minute lunch break",
            note: "At 1:15 p.m.",
            badge: "Shared",
          },
        ],
        pattern: "Zero health details ever leave your device.",
        cardTitle: "Daily Card",
        cardStatusDefault: "2 private · 1 shared",
        cardStatusDone: "Health notes locked · Break status sent",
        cardMetric: "0 bytes uploaded",
        meta: [
          { label: "Kept only for you", value: "Walk, water & refill note" },
          { label: "Shared with team", value: "Back from break at 1:35 p.m." },
        ],
        summaryLabel: "Plain-English summary",
        summary:
          "LUNA reminds you to take your afternoon walk and refill your prescription next Tuesday, while letting your team know only when you’ll be back at your desk.",
        footerNote: "You decide. Nothing shares until you tap.",
        resetLabel: "Reset",
        actionLabel: "Keep Private & Share Update",
        actionDoneLabel: "Private & Shared",
      },
      {
        id: "handoff",
        tabLabel: "Team Handoff",
        eyebrow: "MOMENT 03 · 5:00 P.M.",
        badge: "Clean wrap-up",
        title: "Close your laptop knowing tomorrow is ready.",
        story:
          "Instead of leaving sticky notes everywhere, LUNA turns your day’s work into one short handoff for the morning crew—while keeping your personal evening plans to yourself.",
        evidenceHeading: "How LUNA sorts your wrap-up note",
        evidence: [
          {
            icon: "lock",
            tone: "amber",
            label: "Groceries & call Mom",
            note: "At 6:30 p.m.",
            badge: "Private",
          },
          {
            icon: "heart",
            tone: "amber",
            label: "Personal reflection",
            note: "Quiet evening",
            badge: "Private",
          },
          {
            icon: "users",
            tone: "olive",
            label: "Door 4 pallets wrapped",
            note: "Ready for 7:00 a.m. truck",
            badge: "Shared",
          },
        ],
        pattern: "Morning crew gets a clear handoff; your evening stays yours.",
        cardTitle: "Daily Card",
        cardStatusDefault: "2 private · 1 shared",
        cardStatusDone: "Evening private · Handoff posted",
        cardMetric: "1 clean handoff",
        meta: [
          { label: "Kept only for you", value: "Groceries & evening call" },
          { label: "Shared with team", value: "Door 4 ready for 7:00 a.m." },
        ],
        summaryLabel: "Plain-English summary",
        summary:
          "The morning shift sees that Door 4 is wrapped and ready for the 7:00 a.m. pickup. Your grocery list and evening phone call stay strictly in your personal notebook.",
        footerNote: "You decide. Nothing shares until you tap.",
        resetLabel: "Reset",
        actionLabel: "Keep Private & Share Update",
        actionDoneLabel: "Private & Shared",
      },
    ],
    stepsTitle: "Organized days without handing over your privacy.",
    steps: [
      {
        title: "Write",
        body: "Keep your daily to-dos, health reminders, and work notes in one calm place—just write naturally.",
      },
      {
        title: "Keep Private",
        body: "Personal notes, health tracking, and private thoughts stay locked on your own device—never sold or shared.",
      },
      {
        title: "Share Only What Helps",
        body: "Send your team a clean status or handoff note when you want, without exposing your personal calendar.",
      },
    ],
    questions: [
      {
        q: "“Who sees my health notes?”",
        a: "Only you. Not your manager, not outside advertisers, and not any outside cloud.",
      },
      {
        q: "“How does it help my team?”",
        a: "With one tap, LUNA shares just your work availability and clear handoff notes.",
      },
      {
        q: "“Do I need to sort folders?”",
        a: "Never. Write one plain daily note and LUNA keeps everything tidy for you.",
      },
      {
        q: "“Where do my notes live?”",
        a: "Right on your own device or your company’s own server—always under your key.",
      },
    ],
    ctaEyebrow: "Start with Runink LUNA",
    ctaTitle: "Stay organized with your team without giving up your privacy.",
    ctaDesc:
      "Try LUNA for a week of daily check-ins and team handoffs—and see how calm work feels when your personal notes stay yours.",
    ctaBtnLabel: "Request a demo for LUNA",
    ctaBackLabel: "Back to Daily Desk",
  },
  {
    id: "tidde",
    motion: "monitors",
    routeSlug: "tidde",
    name: "Runink TIDDE",
    shortName: "TIDDE",
    floorOrder: 5,
    floorLabel: "Floor 2 · IT Operations",
    roomLabel: "IT Operations",
    towerSubtitle: "One Clear List When Things Break",
    accent: "olive",
    logoFile: "tidde-logo.png",
    roomImageFile: "room-tidde-bg.webp",
    roomImageAlt:
      "Inside the Floor 2 IT Operations room for Runink TIDDE grouping noisy alerts into one clear job",
    hotspot: { left: "61.5%", top: "57%", widthClass: "w-28", heightClass: "h-16" },
    cardPosition: { side: "right", top: "50%" },
    leaderPoints: "784,326 720,326 615,321",
    landingBadge: "Prove It, On The Spot",
    landingQuote: "“Prove that number. The room goes quiet.”",
    landingStory:
      "Someone asks where a figure came from and every team points at another team's pipeline. TIDDE keeps the record of what ran and what it read, grades every control against it, and names the one person who owns the fix.",
    landingChips: ["Worst problems first", "One clear list", "Right owner in charge"],
    storySvg: {
      leftCaption: "Ten alerts. Nobody knows who owns it.",
      leftBadge: "WHO?!",
      rightCaption: "One clear list. Right owner fixes it.",
    },
    towerDetailRoom: "IT Operations · Floor 2",
    towerDetailStatus: "Clear Priorities",
    towerDetailTitle: "Runink TIDDE — Prove that number. The room goes quiet.",
    towerDetailDesc:
      "Keeps the record of what ran, what it read and which controls fail, so the answer exists before the question is asked — and one named person owns the fix.",
    towerDetailTags: ["Worst problems first", "One clear list", "Right owner in charge"],
    heroHeadlineTop: "Someone asks where the number came from.",
    heroHeadlineAccent: "The room goes quiet.",
    heroBody:
      "Ten screens are flashing, every team points at another team's pipeline, and nobody can show the path from the source to the figure on the slide. TIDDE keeps the record — what ran, what it read, which controls fail and who owns the fix — so when the question comes the answer is already written down.",
    heroPrimaryCta: "Try the Incident Board",
    heroPrimaryHref: "#incident-board",
    heroSecondaryCta: "Send one week of alerts",
    heroSecondaryHref: "/contact?product=tide&intent=demo",
    heroFootnote: "Runs on your own computers or ours. One clear list, never a wall of noise.",
    stripTitle: "Active Incident Waves",
    stripBadge: "3 grouped · 12 noisy alerts silenced",
    stripStats: [
      { label: "Alerts calmed today", value: "142" },
      { label: "Median fix time", value: "4m 10s", accent: "olive" },
    ],
    stripItems: [
      {
        title: "Checkout Page Slowdown",
        meta: "6 alerts grouped · Owner: Maya",
        badge: "1 job",
        caseId: "checkout",
        tone: "olive",
      },
      {
        title: "Warehouse Scanner Dropped",
        meta: "4 alerts grouped · Owner: Devon",
        badge: "1 job",
        caseId: "scanner",
        tone: "olive",
      },
      {
        title: "Carrier Sync Paused",
        meta: "2 alerts grouped · Owner: Priya",
        badge: "1 job",
        caseId: "carrier",
        tone: "amber",
      },
    ],
    deskEyebrow: "Tuesday, 9:15 a.m. · See it work",
    deskTitle: "Twelve noisy alerts. One clear job to fix.",
    deskSectionId: "incident-board",
    cases: [
      {
        id: "checkout",
        tabLabel: "Checkout Slowdown (6 alerts)",
        eyebrow: "WAVE 01 · STOREFRONT",
        badge: "6 alerts grouped",
        title: "Customers are waiting 14 seconds to pay.",
        story:
          "Six different tools started beeping at once—website speed, payment queue, database wait, and three chat channels. Without TIDDE, four teams jump on a call just to argue over whose screen is right.",
        evidenceHeading: "What TIDDE grouped by 9:16 a.m.",
        evidence: [
          {
            icon: "speed",
            tone: "amber",
            label: "Storefront timer",
            note: "Page took 14.2s",
            badge: "Web monitor",
          },
          {
            icon: "server",
            tone: "olive",
            label: "Payment queue",
            note: "Waiting on tax lookup",
            badge: "Order desk",
          },
          {
            icon: "linkoff",
            tone: "amber",
            label: "Tax helper",
            note: "Timed out 18 times",
            badge: "Root cause",
          },
        ],
        pattern: "5 follow-on alerts silenced automatically so the team can think.",
        cardTitle: "One Clear Fix",
        cardStatusDefault: "Assigned to 1 owner",
        cardStatusDone: "Claimed by Maya Lin · Fix in progress",
        cardMetric: "~4 min fix",
        meta: [
          { label: "Owner picked", value: "Maya Lin · Web Team" },
          { label: "First step", value: "Switch to backup tax table" },
        ],
        summaryLabel: "Plain-English summary for Maya",
        summary:
          "Checkout slowed down because the outside tax-rate helper stopped answering at 9:14 a.m. Every other warning came from orders waiting on that one step. Switch to the cached tax table to clear the line right away.",
        footerNote: "No group panic. Only the right owner gets paged.",
        resetLabel: "Hold for review",
        actionLabel: "Claim & Fix Now",
        actionDoneLabel: "Fix Claimed",
      },
      {
        id: "scanner",
        tabLabel: "Scanner Dropped (4 alerts)",
        eyebrow: "WAVE 02 · DOOR 4 RECEIVING",
        badge: "4 alerts grouped",
        title: "Floor scanners stopped syncing pallets.",
        story:
          "Four alerts fired for missing pallet counts, frozen handhelds, and slow inventory updates. Everyone blamed the warehouse app until TIDDE traced all four to one unplugged hallway repeater.",
        evidenceHeading: "What TIDDE grouped by 9:16 a.m.",
        evidence: [
          {
            icon: "wifioff",
            tone: "amber",
            label: "Handheld #12 & #14",
            note: "Lost signal at Door 4",
            badge: "Floor Wi-Fi",
          },
          {
            icon: "server",
            tone: "olive",
            label: "Pallet queue",
            note: "9 scans waiting to upload",
            badge: "Receiving",
          },
          {
            icon: "linkoff",
            tone: "amber",
            label: "Repeater B2",
            note: "No power since 8:58 a.m.",
            badge: "Root cause",
          },
        ],
        pattern: "Scans are queued safely on the handhelds—nothing was lost.",
        cardTitle: "One Clear Fix",
        cardStatusDefault: "Assigned to 1 owner",
        cardStatusDone: "Claimed by Devon Brooks · Fix in progress",
        cardMetric: "~2 min fix",
        meta: [
          { label: "Owner picked", value: "Devon Brooks · Floor IT" },
          { label: "First step", value: "Plug Repeater B2 back in" },
        ],
        summaryLabel: "Plain-English summary for Devon",
        summary:
          "Door 4 scanners are healthy, and their pallet scans are saved locally. Hallway Repeater B2 lost power at 8:58 a.m., causing all four warnings. Restore power to B2 and the 9 queued scans will sync automatically.",
        footerNote: "No group panic. Only the right owner gets paged.",
        resetLabel: "Hold for review",
        actionLabel: "Claim & Fix Now",
        actionDoneLabel: "Fix Claimed",
      },
      {
        id: "carrier",
        tabLabel: "Carrier Sync Paused (2 alerts)",
        eyebrow: "WAVE 03 · SHIPPING DESK",
        badge: "2 alerts grouped",
        title: "Tracking numbers stopped updating.",
        story:
          "Two alerts warned that customer tracking emails were delayed and label printing stalled. TIDDE matched both to an expired carrier key rotated last night.",
        evidenceHeading: "What TIDDE grouped by 9:16 a.m.",
        evidence: [
          {
            icon: "box",
            tone: "olive",
            label: "Label desk",
            note: "11 shipments waiting",
            badge: "Dispatch",
          },
          {
            icon: "linkoff",
            tone: "amber",
            label: "Carrier feed",
            note: "Key rejected at 9:05 a.m.",
            badge: "Root cause",
          },
          {
            icon: "shield",
            tone: "olive",
            label: "Customer emails",
            note: "Paused safely until fixed",
            badge: "Outbox",
          },
        ],
        pattern: "No broken labels were sent—all 11 orders are held cleanly.",
        cardTitle: "One Clear Fix",
        cardStatusDefault: "Assigned to 1 owner",
        cardStatusDone: "Claimed by Priya Nair · Fix in progress",
        cardMetric: "~3 min fix",
        meta: [
          { label: "Owner picked", value: "Priya Nair · Ops Systems" },
          { label: "First step", value: "Paste new carrier key" },
        ],
        summaryLabel: "Plain-English summary for Priya",
        summary:
          "Northline Freight rotated its shipping key overnight, pausing label creation at 9:05 a.m. Paste the updated key into the Shipping Desk settings and all 11 held labels will print in one batch.",
        footerNote: "No group panic. Only the right owner gets paged.",
        resetLabel: "Hold for review",
        actionLabel: "Claim & Fix Now",
        actionDoneLabel: "Fix Claimed",
      },
    ],
    stepsTitle: "Keep the tools you already watch.",
    steps: [
      {
        title: "Spot",
        body: "TIDDE listens to every monitor, server check, and error feed you already run—without asking anyone to switch dashboards.",
      },
      {
        title: "Group",
        body: "When one broken piece sets off ten warnings, TIDDE bundles them into one plain-English card pointing to the real cause.",
      },
      {
        title: "Fix",
        body: "One named owner gets the card and the first step to fix it—while everyone else stays uninterrupted.",
      },
    ],
    questions: [
      {
        q: "“Will we miss a real issue?”",
        a: "Never. TIDDE quiets duplicate noise while keeping every real problem front and center.",
      },
      {
        q: "“Do we replace our tools?”",
        a: "No. Keep your existing alerts and chat rooms—TIDDE just cleans up what reaches people.",
      },
      {
        q: "“Who gets woken up?”",
        a: "Only the one person who owns the broken piece—never the whole company at 2 a.m.",
      },
      {
        q: "“Where do our logs stay?”",
        a: "On your own computers or ours—never shared or sent outside your walls.",
      },
    ],
    ctaEyebrow: "Start with Runink TIDDE",
    ctaTitle: "Replace ten noisy screens with one clear list.",
    ctaDesc:
      "We’ll show you how TIDDE turns a wall of red warnings into one calm, clear list with the right owner on every fix.",
    ctaBtnLabel: "Request a demo for TIDDE",
    ctaBackLabel: "Back to Incident Board",
  },
  {
    id: "barn",
    motion: "racks",
    routeSlug: "barn",
    name: "Runink BARN",
    shortName: "BARN",
    floorOrder: 6,
    floorLabel: "Floor 1 · Server Room",
    roomLabel: "Server Room",
    towerSubtitle: "Files That Never Get Lost",
    accent: "amber",
    logoFile: "barn-logo.png",
    roomImageFile: "room-barn-bg.webp",
    roomImageAlt:
      "Inside the Floor 1 Server Room for Runink BARN showing sealed append-only version vaults",
    hotspot: { left: "43%", top: "79%", widthClass: "w-28", heightClass: "h-16" },
    cardPosition: { side: "left", top: "71%" },
    leaderPoints: "216,444 430,444",
    landingBadge: "Nothing Ever Lost",
    landingQuote: "“Someone saved over the file. Now it's gone.”",
    landingStory:
      "Locks every version of your company records safely away, so nothing is ever overwritten and you can always look back.",
    landingChips: ["Nothing overwritten", "Locked safely away", "Always look back"],
    storySvg: {
      leftCaption: "Saved over the wrong file.",
      leftBadge: "GONE!",
      rightCaption: "Every version locked & safe.",
    },
    towerDetailRoom: "Server Room · Floor 1",
    towerDetailStatus: "Safe Files",
    towerDetailTitle: "Runink BARN — Someone saved over the file. Now it's gone.",
    towerDetailDesc:
      "Locks every version of your files safely away as soon as you save them. Nothing is ever overwritten, and you can always look back.",
    towerDetailTags: ["Nothing gets overwritten", "Locked safely away", "Always look back"],
    heroHeadlineTop: "Someone saved over the file.",
    heroHeadlineAccent: "BARN never lets it vanish.",
    heroBody:
      "One wrong click can wipe out weeks of work, a signed contract, or last month’s numbers. BARN locks every saved version safely away the moment you touch it—so you can always step back to the exact file you need.",
    heroPrimaryCta: "Try the Version Vault",
    heroPrimaryHref: "#barn-vault",
    heroSecondaryCta: "Test with your files",
    heroSecondaryHref: "/contact?product=barn&intent=demo",
    heroFootnote: "Runs on your own computers or ours. Nothing is ever overwritten or lost.",
    stripTitle: "Protected File Vaults",
    stripBadge: "3 files guarded today",
    stripStats: [
      { label: "Locked snapshots", value: "14,280" },
      { label: "Versions lost", value: "0", accent: "olive" },
    ],
    stripItems: [
      {
        title: "Q4 Pricing Sheet",
        meta: "42 saved versions · 12m ago",
        badge: "v42",
        caseId: "pricing",
        tone: "amber",
      },
      {
        title: "Signed Carrier Contract",
        meta: "9 saved versions · 2h ago",
        badge: "v9",
        caseId: "contract",
        tone: "amber",
      },
      {
        title: "Warehouse Floor Plan",
        meta: "18 saved versions · Yesterday",
        badge: "v18",
        caseId: "floorplan",
        tone: "olive",
      },
    ],
    deskEyebrow: "Friday, 4:55 p.m. · See it work",
    deskTitle: "Three accidents. One click back to safe.",
    deskSectionId: "barn-vault",
    cases: [
      {
        id: "pricing",
        tabLabel: "Saved Over Pricing (v42)",
        eyebrow: "FILE 01 · SHARED FOLDER",
        badge: "Saved 12m ago",
        title: "Someone pasted over the wrong column and hit Save.",
        story:
          "Three people had the pricing sheet open. One person erased the discount formulas by mistake and closed the window. Without BARN, Friday evening turns into rebuilding numbers from memory.",
        evidenceHeading: "What BARN locked away",
        evidence: [
          {
            icon: "lock",
            tone: "amber",
            label: "v41 · Clean formulas",
            note: "Saved by Elena · 12m ago",
            badge: "Safe",
          },
          {
            icon: "history",
            tone: "olive",
            label: "v40 · Morning check",
            note: "Saved by Marco · 4h ago",
            badge: "Locked",
          },
          {
            icon: "box",
            tone: "olive",
            label: "v39 · Yesterday’s close",
            note: "Saved by Elena · 1d ago",
            badge: "Locked",
          },
        ],
        pattern: "Today’s broken copy stays saved too—nothing is ever erased.",
        cardTitle: "Locked Snapshot",
        cardStatusDefault: "Ready to restore",
        cardStatusDone: "Restored safely · Clean file active",
        cardMetric: "v41 · Safe",
        meta: [
          { label: "Folder location", value: "/Finance/Q4_Pricing_2026.xlsx" },
          { label: "What changed", value: "184 discount cells intact" },
        ],
        summaryLabel: "Plain-English summary of this snapshot",
        summary:
          "Snapshot v41 was sealed at 4:43 p.m. right before the accidental paste. Every formula, customer tier, and margin rule is intact and verified. Restoring v41 puts the clean file back in place while keeping v42 in the vault just in case.",
        footerNote: "No renaming. No panic. Every save stays readable forever.",
        resetLabel: "Keep viewing",
        actionLabel: "Restore This Version",
        actionDoneLabel: "Version Restored",
      },
      {
        id: "contract",
        tabLabel: "Deleted Contract (v9)",
        eyebrow: "FILE 02 · LEGAL & CARRIER",
        badge: "Saved 2h ago",
        title: "The signed contract vanished from the shared drive.",
        story:
          "Someone dragged the folder into another folder—or hit Delete while cleaning up. Nobody knows where it went or who touched it last.",
        evidenceHeading: "What BARN locked away",
        evidence: [
          {
            icon: "lock",
            tone: "amber",
            label: "v9 · Final signed PDF",
            note: "Saved by Legal · 2h ago",
            badge: "Safe",
          },
          {
            icon: "history",
            tone: "olive",
            label: "v8 · Carrier redline",
            note: "Saved by Sam · 2d ago",
            badge: "Locked",
          },
          {
            icon: "box",
            tone: "olive",
            label: "v7 · First draft",
            note: "Saved by Sam · 5d ago",
            badge: "Locked",
          },
        ],
        pattern: "Deleted files stay locked in BARN until you choose to restore them.",
        cardTitle: "Locked Snapshot",
        cardStatusDefault: "Ready to restore",
        cardStatusDone: "Restored safely · Clean file active",
        cardMetric: "v9 · Safe",
        meta: [
          { label: "Folder location", value: "/Contracts/Northline_2026_Signed.pdf" },
          { label: "What changed", value: "24 pages · All signatures intact" },
        ],
        summaryLabel: "Plain-English summary of this snapshot",
        summary:
          "Snapshot v9 was locked the moment the signed PDF landed in the folder. Even though the file was deleted from the shared drive, BARN still holds every page and signature ready for one-click restore.",
        footerNote: "No renaming. No panic. Every save stays readable forever.",
        resetLabel: "Keep viewing",
        actionLabel: "Restore This Version",
        actionDoneLabel: "Version Restored",
      },
      {
        id: "floorplan",
        tabLabel: "Broken Floor Plan (v18)",
        eyebrow: "FILE 03 · OPERATIONS",
        badge: "Saved Yesterday",
        title: "Two shifts edited the warehouse layout at the same time.",
        story:
          "The night shift saved their rack changes over the morning shift’s door assignments. Now half the labels point to the wrong bays.",
        evidenceHeading: "What BARN locked away",
        evidence: [
          {
            icon: "lock",
            tone: "olive",
            label: "v17 · Morning bay map",
            note: "Saved by Luis · Yesterday",
            badge: "Safe",
          },
          {
            icon: "history",
            tone: "amber",
            label: "v18 · Night rack edit",
            note: "Saved by Priya · 6h ago",
            badge: "Locked",
          },
          {
            icon: "box",
            tone: "olive",
            label: "v16 · Last week’s layout",
            note: "Saved by Luis · 6d ago",
            badge: "Locked",
          },
        ],
        pattern: "Both shifts’ saves stay intact—no work is ever thrown away.",
        cardTitle: "Locked Snapshot",
        cardStatusDefault: "Ready to restore",
        cardStatusDone: "Restored safely · Clean file active",
        cardMetric: "v17 · Safe",
        meta: [
          { label: "Folder location", value: "/Operations/Dock_Layout_Master.dwg" },
          { label: "What changed", value: "All 12 dock bays aligned" },
        ],
        summaryLabel: "Plain-English summary of this snapshot",
        summary:
          "Snapshot v17 holds the clean morning layout, and v18 holds the night shift’s rack updates. You can restore v17 in one click or pull both side by side without losing either shift’s work.",
        footerNote: "No renaming. No panic. Every save stays readable forever.",
        resetLabel: "Keep viewing",
        actionLabel: "Restore This Version",
        actionDoneLabel: "Version Restored",
      },
    ],
    stepsTitle: "Keep working the way you already do.",
    steps: [
      {
        title: "Lock",
        body: "Every time anyone saves or changes a file, BARN seals a copy with the exact time and who saved it.",
      },
      {
        title: "Keep",
        body: "Old versions never get overwritten, renamed “_final_v2_REAL”, or buried in confusing folders.",
      },
      {
        title: "Restore",
        body: "Need Tuesday’s version back? Click once and it is right where you left it—without erasing today’s copy.",
      },
    ],
    questions: [
      {
        q: "“Will it slow down saving?”",
        a: "No. BARN locks only the small piece that changed, so saving feels instant.",
      },
      {
        q: "“Can old saves be erased?”",
        a: "No. Once a version is locked in BARN, nobody can silently wipe it out.",
      },
      {
        q: "“Must we rename files?”",
        a: "Never. Keep one clean file name—BARN tracks every version behind it.",
      },
      {
        q: "“Where do our files stay?”",
        a: "On your own computers or ours—never shared or sent outside your walls.",
      },
    ],
    ctaEyebrow: "Start with Runink BARN",
    ctaTitle: "Bring us the folder everyone is afraid to touch.",
    ctaDesc:
      "We’ll show you how BARN locks every version safely away so anyone on your team can work without fear of breaking what’s already done.",
    ctaBtnLabel: "Request a demo for BARN",
    ctaBackLabel: "Back to Version Vault",
  },
  {
    id: "face",
    motion: "dock",
    routeSlug: "face",
    name: "Runink FACE",
    shortName: "FACE",
    floorOrder: 7,
    floorLabel: "Floor 1 · Migration Dock",
    roomLabel: "Migration Dock",
    towerSubtitle: "Shipping & Money Recovery",
    accent: "amber",
    logoFile: "face-logo.png",
    roomImageFile: "room-face-bg.webp",
    roomImageAlt:
      "Inside the Floor 1 Migration Dock room with the Runink FACE mascot, conveyor belt, shipping boxes, and golden-hour loading dock",
    hotspot: { left: "59.5%", top: "80%", widthClass: "w-28", heightClass: "h-16" },
    cardPosition: { side: "right", top: "71%" },
    leaderPoints: "784,444 720,444 595,450",
    landingBadge: "The Money Is Walking Out",
    landingQuote: "“The truck is unloaded. Your money is still out there.”",
    landingStory:
      "Every overcharge, short-pay and crushed pallet carries a deadline. Miss it and the money stops being disputed and starts being lost. FACE reads the papers you already keep and puts a claim in front of one person while the window is still open.",
    landingChips: ["Catches overcharges", "Ready-to-sign claim", "You approve every step"],
    storySvg: {
      leftCaption: "Overcharged bill. Clock ticking.",
      leftBadge: "+$420?",
      rightCaption: "Claim ready to sign. Money back.",
    },
    towerDetailRoom: "Migration Dock · Floor 1",
    towerDetailStatus: "Shipping & Money",
    towerDetailTitle: "Runink FACE — The truck is unloaded. Your money is still out there.",
    towerDetailDesc:
      "Reads the shipping papers you already keep, finds the overcharges and claims before their deadlines close, and hands one person a claim that is ready to sign.",
    towerDetailTags: ["Catches overcharges", "Ready-to-sign claims", "Never misses a deadline"],
    heroHeadlineTop: "Every shipment starts a clock you cannot see.",
    heroHeadlineAccent: "When it runs out, the money is gone for good.",
    heroBody:
      "Overcharges, crushed pallets and short-pays do not announce themselves. They sit in a PDF in somebody's inbox until the claim window closes, and on that day they stop being money you are owed and become money you lost. FACE reads the papers you already keep, finds what is yours, and hands one person a claim that is ready to sign.",
    heroPrimaryCta: "Try the Claim Desk",
    heroPrimaryHref: "#claim-desk",
    heroSecondaryCta: "Send one month of invoices",
    heroSecondaryHref: "/contact?product=face&intent=invoices",
    heroFootnote:
      "Runs on your own computers or ours. Nothing is ever sent until a person approves it.",
    stripTitle: "Active Claim Windows",
    stripBadge: "3 waiting for 1 yes",
    stripStats: [
      { label: "Caught this week", value: "$4,820" },
      { label: "Shortest deadline", value: "18h left", accent: "amber" },
    ],
    stripItems: [
      {
        title: "Crushed pallet at Door 3",
        meta: "3 papers matched · 18h left",
        badge: "$1,850",
        caseId: "door3",
        tone: "amber",
      },
      {
        title: "Freight bill overcharged",
        meta: "Weight & rate mismatch · 3d left",
        badge: "$420",
        caseId: "overcharge",
        tone: "amber",
      },
      {
        title: "Missing delivery credit",
        meta: "Late arrival guarantee · 5d left",
        badge: "$2,550",
        caseId: "shortpay",
        tone: "olive",
      },
    ],
    deskEyebrow: "Tuesday, 7:40 a.m. · See it work",
    deskTitle: "Three papers in three places. One card ready to sign.",
    deskSectionId: "claim-desk",
    cases: [
      {
        id: "door3",
        tabLabel: "Crushed Pallet ($1,850)",
        eyebrow: "CASE 01 · DOOR 3",
        badge: "18 hours left",
        title: "A pallet came off Door 3 crushed.",
        story:
          "The photo is in someone’s inbox. The signed delivery slip is in a shared folder. The shipping bill is a PDF from last week. The carrier’s clock started the moment the driver left—and nobody was watching it.",
        evidenceHeading: "What FACE gathered by 7:41 a.m.",
        evidence: [
          {
            icon: "camera",
            tone: "amber",
            label: "Dock photo",
            note: "Found in warehouse email",
          },
          {
            icon: "file",
            tone: "olive",
            label: "Signed delivery slip",
            note: "Damage noted at Door 3",
          },
          {
            icon: "receipt",
            tone: "amber",
            label: "Carrier invoice PDF",
            note: "Rate & lane matched",
          },
        ],
        pattern: "Pattern spotted: 3rd damaged pallet on this lane this month.",
        cardTitle: "Drafted Claim",
        cardStatusDefault: "Waiting for your approval",
        cardStatusDone: "Approved by you · Claim filed",
        cardMetric: "$1,850.00",
        meta: [
          { label: "Rule applied", value: "File within 9-day carrier damage window" },
          { label: "Ready to send to", value: "Northline Freight · Claims Desk" },
        ],
        summaryLabel: "Plain-English summary attached to claim",
        summary:
          "Shipment #NL-4821 arrived at Door 3 with crushed corner pallets documented at 7:12 a.m. Both the signed delivery slip and dock photo are attached. Requesting full credit of $1,850.00 before the 9-day window closes.",
        footerNote: "Nobody was blamed. Nothing leaves until you press Approve.",
        resetLabel: "Hold for later",
        actionLabel: "Approve & File Claim",
        actionDoneLabel: "Claim Filed",
      },
      {
        id: "overcharge",
        tabLabel: "Overcharged Bill ($420)",
        eyebrow: "CASE 02 · FREIGHT BILL",
        badge: "3 days left",
        title: "You were billed for a heavier load than you shipped.",
        story:
          "Disputing one freight bill takes most of a morning, so small overcharges slip past every week. FACE checks every bill against your signed weight slip and your agreed rate.",
        evidenceHeading: "What FACE gathered by 7:41 a.m.",
        evidence: [
          {
            icon: "scale",
            tone: "amber",
            label: "Warehouse scale ticket",
            note: "11,400 lbs actual weight",
          },
          {
            icon: "file",
            tone: "olive",
            label: "Agreed rate sheet",
            note: "Contract #CR-19",
          },
          {
            icon: "receipt",
            tone: "amber",
            label: "Freight invoice #AR-9914",
            note: "Billed 14,200 lbs",
          },
        ],
        pattern: "Pattern spotted: 6 overcharged bills from this carrier in 30 days.",
        cardTitle: "Drafted Claim",
        cardStatusDefault: "Waiting for your approval",
        cardStatusDone: "Approved by you · Claim filed",
        cardMetric: "$420.00",
        meta: [
          { label: "Rule applied", value: "Contracted rate #CR-19 · Weight variance above 5%" },
          { label: "Ready to send to", value: "Atlas Roadway · Billing" },
        ],
        summaryLabel: "Plain-English summary attached to claim",
        summary:
          "Invoice #AR-9914 billed for 14,200 lbs instead of the 11,400 lbs recorded on the warehouse scale ticket. Signed scale slip and rate sheet attached for $420.00 credit.",
        footerNote: "Nobody was blamed. Nothing leaves until you press Approve.",
        resetLabel: "Hold for later",
        actionLabel: "Approve & File Claim",
        actionDoneLabel: "Claim Filed",
      },
      {
        id: "shortpay",
        tabLabel: "Short-Pay Credit ($2,550)",
        eyebrow: "CASE 03 · LATE DELIVERY",
        badge: "5 days left",
        title: "The truck arrived two days late, but nobody claimed the refund.",
        story:
          "Your contract guarantees money back when a rush load misses its window. Because nobody had time to cross-check arrival times against the contract, that credit usually expires.",
        evidenceHeading: "What FACE gathered by 7:41 a.m.",
        evidence: [
          {
            icon: "clock",
            tone: "olive",
            label: "Gate arrival log",
            note: "Arrived 50 hours late",
          },
          {
            icon: "shield",
            tone: "amber",
            label: "On-time guarantee",
            note: "100% freight credit clause",
          },
          {
            icon: "receipt",
            tone: "amber",
            label: "Paid invoice #PL-307",
            note: "Eligible for full refund",
          },
        ],
        pattern: "Pattern spotted: Tuesday morning route delayed 4 weeks in a row.",
        cardTitle: "Drafted Claim",
        cardStatusDefault: "Waiting for your approval",
        cardStatusDone: "Approved by you · Claim filed",
        cardMetric: "$2,550.00",
        meta: [
          { label: "Rule applied", value: "On-time guarantee · 48h late credit" },
          { label: "Ready to send to", value: "Pacific Line · Accounts" },
        ],
        summaryLabel: "Plain-English summary attached to claim",
        summary:
          "Load #PL-307 missed its Tuesday 8:00 a.m. guaranteed window and arrived Thursday at 10:15 a.m. GPS gate log and signed receipt attached for the contracted $2,550.00 refund.",
        footerNote: "Nobody was blamed. Nothing leaves until you press Approve.",
        resetLabel: "Hold for later",
        actionLabel: "Approve & File Claim",
        actionDoneLabel: "Claim Filed",
      },
    ],
    stepsTitle: "You do not replace anything you already use.",
    steps: [
      {
        title: "Read",
        body: "FACE reads the shipping bills, delivery slips, spreadsheets, and dock photos you already keep—no retyping by hand.",
      },
      {
        title: "Draft",
        body: "It catches overcharges, short-pays, and expiring claims in minutes, then puts all the proof together on one clean card.",
      },
      {
        title: "Approve",
        body: "One named person reads the card and clicks Approve. Nothing is ever sent, filed, or changed without that yes.",
      },
    ],
    questions: [
      {
        q: "“Will it send things on its own?”",
        a: "No. FACE writes the draft; a person approves it. Nothing leaves without you.",
      },
      {
        q: "“Who signed off on this?”",
        a: "Every card saves the papers, the rule, who said yes, and the exact time.",
      },
      {
        q: "“What if a page is blurry?”",
        a: "It tells you honestly that it could not read the page—it never guesses.",
      },
      {
        q: "“Where do our bills go?”",
        a: "Nowhere. It runs on your own computers or ours—never sent to outside services.",
      },
    ],
    ctaEyebrow: "Runink FACE · Your last month of invoices already knows",
    ctaTitle: "Send one month of shipping bills. See what was missed.",
    ctaDesc:
      "We run it through FACE and walk you through every overcharge and claim found—in plain English, with the papers attached.",
    ctaBtnLabel: "Request a demo for FACE",
    ctaBackLabel: "Back to Claim Desk",
  },
];

export function getRoomBySlug(slug: string): RoomDefinition | undefined {
  const normalized = slug === "tide" ? "tidde" : slug;
  return ROOMS.find((r) => r.id === normalized);
}

// The product screens, per tool.
//
// These arrays and their copy were written for the FACE, TIDDE and PULSE
// landing pages (`components/face/FaceScreens.tsx`,
// `components/tidde/TiddeLanding.tsx`, `components/pulse/PulseLanding.tsx`).
// Nothing rendered those pages any more, so the screenshots had disappeared
// from the site: the product pages are `ProductRoomView`, which had no screens
// section. The copy lives here now, is imported by both, and is not duplicated.
//
// A screen whose picture is not in this build is dropped rather than shown as a
// broken image (see `scripts/check-images.sh` for the two held-out pictures).

import ask from "@/assets/face-screen-ask.png.asset.json";
import map from "@/assets/face-screen-map.png.asset.json";
import why from "@/assets/face-screen-why.png.asset.json";
import options from "@/assets/face-screen-options.png.asset.json";
import briefs from "@/assets/face-screen-briefs.png.asset.json";
import actionableTwins from "@/assets/face-screen-actionable-twins.png.asset.json";
import diligence from "@/assets/face-supplier-background-check.png.asset.json";
import clusters from "@/assets/tidde-screen-clusters.png.asset.json";
import compliance from "@/assets/tidde-screen-compliance.png.asset.json";
import report from "@/assets/tidde-screen-report.png.asset.json";
import lineage from "@/assets/tidde-screen-lineage.png.asset.json";
import lineageDetail from "@/assets/tidde-screen-lineage-detail.png.asset.json";
import modelling from "@/assets/tidde-screen-modelling.png.asset.json";
import coverage from "@/assets/tidde-screen-data-modeling.png.asset.json";
import home from "@/assets/pulse-screen-landing.png.asset.json";
import studio from "@/assets/pulse-screen-studio.png.asset.json";
import campaign from "@/assets/pulse-screen-campaign.png.asset.json";
import leads from "@/assets/pulse-screen-leads.png.asset.json";
import automation from "@/assets/pulse-screen-automation.png.asset.json";
import twin from "@/assets/pulse-screen-twin.png.asset.json";
import { imageMissing } from "@/images";
import type { RoomId } from "./rooms";

/** One screen of a product, with the words that go with it. */
export type ProductScreen = {
  label: string;
  /** What the reader gets from it. */
  promise: string;
  /** The day it fixes. Not every set has one. */
  pain?: string;
  caption: string;
  src: string | null;
  w?: number;
  h?: number;
  alt: string;
  missing?: boolean;
};

const faceScreens: ProductScreen[] = [
  {
    label: "Ask",
    promise: "Know which charge needs challenging.",
    pain: "Finance has the freight invoice. Operations has the delivery receipt. The contracted rate is in another file. Checking what you actually owe means chasing all three.",
    caption:
      "FACE brings the answer and its supporting records together, so your team can review the disputed charge instead of rebuilding the case.",
    src: ask.url,
    w: 1854,
    h: 1038,
    alt: "FACE Ask screen: question bar, suggested questions per persona and an answer with its verification line",
  },
  {
    label: "The map",
    promise: "See the delay before it becomes a missed delivery.",
    pain: "A truck is held up in bad weather while the receiving dock waits. A position alone does not tell dispatch which delivery is at risk.",
    caption:
      "FACE puts the route, weather and arrival estimate in context, so dispatch can see where attention is needed and decide the next step.",
    src: map.url,
    w: 1859,
    h: 1052,
    alt: "FACE map screen: depots, vehicles, routes and a rain-radar layer",
  },
  {
    label: "Why",
    promise: "Give the dispute evidence, not another argument.",
    pain: "A carrier challenges a damage claim. The proof of delivery, bill of lading and dock photo tell different parts of the story—and a missing or unreadable page can stop the review.",
    caption:
      "FACE shows the rule and the records behind each finding. If it cannot check, it says so, letting your team distinguish a supported dispute from an unresolved question.",
    src: why.url,
    w: 1830,
    h: 1029,
    alt: "FACE Why screen: what FACE checked, grouped by business outcome",
  },
  {
    label: "Market and diligence",
    promise: "Check a counterparty before the contract, not after the claim.",
    pain: "A new carrier or supplier arrives with a name and a rate. What you would want to know about them sits in public registries, sanctions lists and your own order history—in that order of difficulty.",
    caption:
      "FACE reads your own records and public pages and shows each finding with its source and the time it was retrieved, for a person to review. A sanctions name match is shown as a possible match that only a person can confirm, and nothing here decides anything on its own.",
    src: diligence.url,
    w: 1847,
    h: 1106,
    alt: "FACE market and diligence screen: customer analysis, counterparty background check, import compliance screening, freight market and landed cost cards",
  },
  {
    label: "Options",
    promise: "Weigh the response before committing to it.",
    pain: "A temperature excursion leaves operations choosing what to do with the load. Finance needs to understand the consequences, not just hear that there is a problem.",
    caption:
      "FACE compares what-if scenarios against your records and shows the causes behind them, giving both teams a shared basis for the decision before anything changes.",
    src: options.url,
    w: 1836,
    h: 1015,
    alt: "FACE Options screen: scenario cards with verdicts and a graph of causes",
  },
  {
    label: "Briefs and personas",
    promise: "Keep the open claim on the right desk.",
    pain: "Operations tracks damaged deliveries. Finance tracks short-pays. Claim deadlines sit between them, and the morning update depends on someone remembering to ask.",
    caption:
      "Set standing questions for each role. FACE returns the answers with the records behind them, so each team reviews what matters without assembling another status report.",
    src: imageMissing(briefs) ? null : briefs.url,
    w: 1640,
    h: 567,
    alt: "FACE Briefs screen: standing questions for field operations manager, CFO, CRO, CMO and CEO",
  },
  {
    label: "Actionable Twins",
    promise: "Move the claim from handoff to accountable approval.",
    pain: "The damage is documented, but the claim is still in an email thread. Operations thinks finance is handling it; finance is waiting for the evidence. The carrier's filing window keeps closing.",
    caption:
      "FACE assembles the drafted action, evidence, applicable rule and named approver on one card. The person responsible can review, edit or reject it without reconstructing the handoff. Nothing is sent or filed until they approve.",
    src: actionableTwins.url,
    w: 1903,
    h: 1070,
    alt: "FACE Actionable Twins screen: claim and order-to-cash action cards with evidence, authority and approval steps",
  },
];
const tiddeScreens: ProductScreen[] = [
  {
    label: "Clusters",
    pain: "Monday stand-up opens with \u201cis anything down?\u201d and nobody can say for sure.",
    promise: "The whole estate on one page, worst first.",
    caption:
      "Platform, apps and agent planes with their health, and an honest flag on anything TIDDE could not read. The question stops costing a meeting, and capacity calls stop being guesses.",
    src: clusters.url,
    w: 1914,
    h: 1071,
    alt: "TIDDE Clusters screen: platform workloads, apps and agent planes with health, and capacity per node",
  },
  {
    label: "Compliance review",
    pain: "The audit request lands, and your best engineers vanish into spreadsheets for weeks.",
    promise: "Which controls fail, which cannot be assessed, and why.",
    caption:
      "Every finding names the object it concerns and the reason, worst first. Audit preparation becomes a review instead of a project, and the deal waiting on a security questionnaire stops waiting.",
    src: compliance.url,
    w: 1911,
    h: 1080,
    alt: "TIDDE Compliance review screen: run counts, agent report and latest findings marked high",
  },
  {
    label: "The report in your repositories",
    pain: "The evidence lives in screenshots on someone\u2019s laptop, and leaves the day they do.",
    promise: "The record files itself where your team already works.",
    caption:
      "Each run posts its report in your repositories: what was checked, what held, what could not be verified. Alignment, not certification, so nobody signs something they cannot defend.",
    src: report.url,
    w: 1900,
    h: 1073,
    alt: "Compliance status report posted as an issue in a repository, with run integrity and framework status",
  },
  {
    label: "Functional lineage",
    pain: "Finance asks why the number moved, and every team spends the week proving it was not their pipeline.",
    promise: "From the source to the dashboard, drawn only from what was recorded.",
    caption:
      "Every edge is a stored record; what was not recorded is not drawn. When the board number is questioned, the answer is one click away, and decisions get made on numbers people trust again.",
    src: lineage.url,
    w: 1900,
    h: 1073,
    alt: "TIDDE Intelligence overview: functional lineage from sources through staging to marts and presentation",
  },
  {
    label: "Lineage, up close",
    pain: "The whole graph answers the question in general; the argument is always about one table.",
    promise: "Open any object and read the stored edge behind it.",
    caption:
      "Select a card and the graph zooms to it, with what went in, what came out and which runner recorded it. Links with no counted quantity are drawn at one equal width and said to be unmeasured, so the picture never implies a number TIDDE does not hold.",
    src: lineageDetail.url,
    w: 1900,
    h: 1073,
    alt: "TIDDE functional lineage zoomed to a selected object, showing its counted rows and the runner that recorded it",
  },
  {
    label: "Data modelling",
    pain: "The data model everyone needs is the project nobody has time to start.",
    promise: "Proposed from your estate. Built only once a person approves.",
    caption:
      "Each phase moves only on evidence TIDDE stores, never on a click. Your team reviews a proposal instead of facing a blank page, and the next report ships on a foundation that holds.",
    src: modelling.url,
    w: 1898,
    h: 1094,
    alt: "TIDDE data modelling screen: model proposals, lifecycle phases with evidence and knowledge-area coverage",
  },
  {
    label: "Lifecycle and coverage",
    pain: "Maturity reviews run on opinion: every team says where it thinks the estate stands.",
    promise: "Each phase and knowledge area graded from the evidence TIDDE stores.",
    caption:
      "The gate into a CRISP-DM phase is the previous phase's evidence, never a click, and each of the eleven DAMA knowledge areas names the capabilities read for it and what is stored now. The review starts from the record instead of the room.",
    src: coverage.url,
    w: 1898,
    h: 1094,
    alt: "TIDDE Intelligence overview: CRISP-DM lifecycle phases with evidence and DAMA-DMBOK knowledge-area coverage",
  },
];
const pulseScreens: ProductScreen[] = [
  {
    label: "Home",
    promise: "Monday starts on one screen.",
    caption:
      "Brand analysis, the 90-day plan, leads, campaigns and Studio, with the assistant one tap away.",
    src: home.url,
    alt: "PULSE home screen with the assistant button and tiles for Brand Analysis, 90-day plan, Leads, Campaigns and Studio",
  },
  {
    label: "Studio",
    promise: "A week of content, made, waiting for you.",
    caption: "Pick a format, get a draft, review it. Nothing is posted until you approve.",
    src: studio.url,
    alt: "PULSE Studio screen: Make something new, with post, carousel, reel script, stories and plan for the week",
  },
  {
    label: "Approvals",
    promise: "One tap, with the reasons in front of you.",
    caption: "Read why PULSE wrote it, change it, approve it.",
    src: campaign.url,
    alt: "PULSE Campaigns board: a draft to approve with its steps, planned, drafted, approved, scheduled and sent",
  },
  {
    label: "Leads",
    promise: "The enquiry from Friday, with the next step ready.",
    caption: "People and public tenders on one board, each with its history and what to do next.",
    src: leads.url,
    missing: imageMissing(leads),
    alt: "PULSE Leads board: a lead with its next step, source, history and Draft, Outreach sequence and Call actions",
  },
  {
    label: "Automations",
    promise: "Follow-ups that go out on your say-so, inside your limits.",
    caption: "Sequences you arm yourself. Nothing runs until you switch it on and press Run.",
    src: automation.url,
    alt: "PULSE automation for one piece: disarmed, with steps When you press Run, Create follow-up task and Schedule post",
  },
  {
    label: "Voice-over and presenter video",
    promise: "Your script, with a voice, on your slides.",
    caption:
      "Planned, not available yet. The voice-over is meant to come first and stay. A lip-synced video, of your own face only, would be labelled AI-generated.",
    src: twin.url,
    alt: "PULSE Digital twins screen, a planned feature: an illustrated presenter, a text-to-speak box and the presenter video panel",
  },
];

/** A set of screens for one room, with the line that introduces them. */
export type ProductScreens = {
  intro: string;
  /** What the reader is looking at, said plainly. */
  demoLabel: string;
  items: ProductScreen[];
};

const present = (s: ProductScreen) => s.src !== null && !s.missing;

export const PRODUCT_SCREENS: Partial<Record<RoomId, ProductScreens>> = {
  face: {
    intro:
      "A disputed charge. A load at risk. A claim waiting on evidence. These screens show how FACE connects the records, explains what needs attention and puts the next action in front of the person who can approve it.",
    demoLabel:
      "FACE running on a demonstration estate. Companies, places and records are illustrative, not a customer.",
    items: faceScreens.filter(present),
  },
  tidde: {
    intro:
      "Five screens from the real console. Each one answers a question your teams answer by hand today.",
    demoLabel:
      "TIDDE running on a demonstration estate. Companies, places and records are illustrative, not a customer.",
    items: tiddeScreens.filter(present),
  },
  pulse: {
    intro: "Monday on one screen, and the work that follows it.",
    demoLabel:
      "Running on a demonstration estate. Companies, places and records are illustrative, not a customer.",
    items: pulseScreens.filter(present),
  },
};

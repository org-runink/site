import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Check,
  Cloud,
  FileSearch,
  PackageCheck,
  Server,
  ShieldCheck,
} from "lucide-react";
import {
  FACE_PRICING,
  FACE_SEATS,
  MARKETPLACE_URL,
  TRIAL_DATA_SOURCES,
  TRIAL_DAYS,
} from "@/config/site";
import runinkMark from "@/assets/runink-logo.png.asset.json";
import { FaceDock } from "./FaceDock";
import { FaceWorkflowAdvisor } from "./FaceWorkflowAdvisor";
import { FaceChatbot } from "./FaceChatbot";
import { FaceScreens } from "./FaceScreens";
import { GooglePlayBadge } from "@/components/store/GooglePlayBadge";
import { ClaimCard, Eyebrow, FaceShadowMark, GrainCard, ShipmentClock } from "./FaceKit";

const leaks = [
  {
    title: "The invoice nobody challenged.",
    body: "Disputing one takes most of a morning, so only the big ones get done. FACE reads every invoice against the receipt, the weight and your rates, and hands you the dispute already assembled.",
  },
  {
    title: "The claim that cost more to build than it returned.",
    body: "So it expired. FACE builds every claim file in minutes, so the small ones are worth filing too.",
  },
  {
    title: "The window that closed on a Friday.",
    body: "Nobody was careless. Nobody was watching. FACE is, for every shipment, all the time.",
  },
] as const;

const goals = [
  [
    "Pay only what is right",
    "Reads every invoice against the receipt, weight and rates; assembles the dispute with the records behind it.",
  ],
  [
    "Know before it is late",
    "Estimates arrival at each stop, with a range, from the last position, the weather and the traffic.",
  ],
  [
    "Have the proof",
    "Lines up the proof of delivery, the bill of lading and the dock photo, and tells you when a page is unreadable.",
  ],
  [
    "File inside the window",
    "Gathers the claim, the policy and the records and drafts the filing while the carrier's window is open.",
  ],
  [
    "Get paid, stop the repeat",
    "Chases the carrier or supplier by text or voice once you say so, and shows the lanes where the same damage keeps coming back.",
  ],
] as const;

const fears = [
  [
    '"Will it do something on its own?"',
    "No. FACE drafts. A named person approves. Nothing is sent, filed or booked until then.",
  ],
  [
    '"Who signed off on this?"',
    "Open any card: the rule, the records under it, who approved, when, and what they changed. Ready when an auditor asks.",
  ],
  [
    '"What if it can\'t tell?"',
    "It says so. Could not check is an answer, and it never reads as compliant.",
  ],
  [
    '"Where does our data go?"',
    "Nowhere. The model runs where FACE runs. No outside AI service, on any plan.",
  ],
] as const;

const faqs = [
  {
    q: "Do we have to change the systems we use?",
    a: 'No. You give FACE a goal, such as "file every valid claim before its window closes". It takes on the tasks that serve it, reading what you already run, and changes nothing without an approval.',
  },
  {
    q: "Does FACE decide, or do we?",
    a: "You do. FACE drafts an action with the rule and the records attached, and a named person approves or rejects it.",
  },
  {
    q: "What happens when it cannot check something?",
    a: 'It says "unable to assess". That is never a finding that the thing is compliant.',
  },
  {
    q: "Is FACE the same thing as Runink PULSE?",
    a: "No. They are separate products, each sold on its own. FACE is for freight, fulfilment, claims and the compliance work around them. PULSE is for marketing teams.",
  },
  {
    q: "Is there a free trial?",
    a: `Yes. ${TRIAL_DAYS} days, free, from the marketplace, with up to ${TRIAL_DATA_SOURCES} data sources and a free audit of what FACE read. After that it is read-only until you choose a plan, and nothing is deleted.`,
  },
  {
    q: "What does it cost?",
    a: "You pay per person who uses it. Prices are on the",
    pricing: true,
  },
] as const;

function TrialButton({ className = "" }: { className?: string }) {
  const label = `Start your free ${TRIAL_DAYS}-day trial`;
  if (MARKETPLACE_URL)
    return (
      <a href={MARKETPLACE_URL} className={`fx-btn fx-btn-primary ${className}`}>
        {label}
      </a>
    );
  return (
    <button
      type="button"
      className={`fx-btn fx-btn-primary ${className}`}
      disabled
      title="Marketplace link not configured yet"
      aria-label={`${label} — marketplace link not configured yet`}
    >
      {label}
    </button>
  );
}

function InvoiceLink({ className = "fx-btn fx-btn-secondary" }: { className?: string }) {
  return (
    <Link to="/contact" search={{ product: "face", intent: "invoices" }} className={className}>
      Send one month of invoices
    </Link>
  );
}

export function FaceLanding() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = root.current?.querySelectorAll(".fx-rise") ?? [];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("in")),
      { rootMargin: "0px 0px -5% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    // Re-align hash links (e.g. #see-it) once images and fonts have settled the layout.
    const id = window.location.hash.slice(1);
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView({ block: "start" });
    const t = window.setTimeout(go, 350);
    window.addEventListener("load", go, { once: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", go);
    };
  }, []);

  useEffect(() => {
    const header = root.current?.querySelector<HTMLElement>(".fx-top");
    if (!header) return;
    const measure = () =>
      root.current?.style.setProperty(
        "--face-header-height",
        `${header.getBoundingClientRect().height}px`,
      );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="fx" ref={root}>
      <header className="fx-top">
        <Link to="/" className="fx-brand" aria-label="RUNINK — Back to home">
          <img src={runinkMark.url} alt="" width={28} height={28} className="fx-brand-mark" />
          <span>RUNINK</span>
        </Link>
        <nav aria-label="FACE sections" className="fx-anchors">
          {[
            ["Story", "#story"],
            ["Goals", "#goals"],
            ["See it", "#see-it"],
            ["Pricing", "#pricing"],
            ["FAQ", "#faq"],
          ].map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="fx-top-actions">
          <InvoiceLink className="fx-btn fx-btn-ghost" />
        </div>
      </header>

      <main>
        <section className="fx-hero" id="product" aria-labelledby="fx-h1">
          <div className="fx-dock-backdrop">
            <FaceDock />
          </div>
          <div className="fx-hero-layout">
            <div className="fx-hero-copy">
              <Eyebrow>Runink FACE</Eyebrow>
              <h1 id="fx-h1" tabIndex={-1}>
                <span>Every shipment starts a clock.</span>
                <span>FACE watches every one.</span>
              </h1>
              <p className="fx-lead">
                Overcharges, crushed pallets and short-pays all carry a deadline after which the
                money is simply gone. FACE reads the records you already keep, finds what you are
                owed, drafts the claim, and puts it in front of a person while the window is still
                open.
              </p>
              <div className="fx-actions">
                <TrialButton />
                <InvoiceLink />
                <GooglePlayBadge href={null} product="FACE" />
              </div>
              <p className="fx-deploy">
                Runs in your cloud, on your premises, or on Runink's machines. No outside AI
                service. Nothing is sent until a person approves it.
              </p>
            </div>
            <ShipmentClock />
          </div>
        </section>

        <section
          className="fx-section fx-story fx-rise"
          id="story"
          aria-labelledby="fx-story-title"
        >
          <p className="fx-story-time">Tuesday, 7:40 a.m. An illustration, not a customer.</p>
          <div className="fx-story-grid">
            <div className="fx-story-copy">
              <h2 id="fx-story-title">A pallet came off door 3 crushed.</h2>
              <p>
                The photo is in someone's inbox. The proof of delivery is in a shared drive. The
                bill of lading is a PDF from last week. The carrier's claim window started the
                moment the driver signed, and nobody is looking at it.
              </p>
              <p>
                By 7:41, FACE has put the three records on one card, named the rule (file inside the
                carrier's window), noted that the last deliveries on this lane arrived the same way,
                and drafted the claim.
              </p>
              <p>
                One person reads it. <strong>Approve.</strong>
              </p>
              <p className="fx-story-resolution">Nobody was blamed. It got filed.</p>
            </div>
            <ClaimCard />
          </div>
        </section>

        <section className="fx-section fx-rise" aria-labelledby="fx-leaks-title">
          <h2 id="fx-leaks-title">Three ways money leaves quietly</h2>
          <div className="fx-leak-grid">
            {leaks.map((leak) => (
              <GrainCard as="article" className="fx-leak" key={leak.title}>
                <h3>{leak.title}</h3>
                <p>{leak.body}</p>
              </GrainCard>
            ))}
          </div>
        </section>

        <section className="fx-section fx-rise" id="goals" aria-labelledby="fx-goals-title">
          <Eyebrow>Follow the shipment</Eyebrow>
          <h2 id="fx-goals-title">Give FACE the goal. It takes on the tasks.</h2>
          <p className="fx-lead">A person makes the decision.</p>
          <div className="fx-goal-table-wrap">
            <table className="fx-goal-table">
              <thead>
                <tr>
                  <th scope="col">Goal</th>
                  <th scope="col">What FACE takes off your desk</th>
                </tr>
              </thead>
              <tbody>
                {goals.map(([goal, task]) => (
                  <tr key={goal}>
                    <th scope="row">{goal}</th>
                    <td>{task}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <FaceScreens trialButton={<TrialButton />} />

        <section className="fx-section fx-rise" aria-labelledby="fx-fear-title">
          <h2 id="fx-fear-title">The fear we answer before you ask it</h2>
          <div className="fx-fear-grid">
            {fears.map(([question, answer]) => (
              <article className="fx-fear" key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="fx-section fx-rise fx-watermarked"
          aria-labelledby="fx-compatible-title"
        >
          <FaceShadowMark size={260} className="fx-watermark" />
          <div className="fx-compatible">
            <div>
              <Eyebrow>Works with what you have</Eyebrow>
              <h2 id="fx-compatible-title">You do not replace anything.</h2>
            </div>
            <div>
              <p>
                FACE looks where your team already works: your spreadsheets and files, and the
                order, warehouse, finance and claims systems you run today. It is not a system of
                record.
              </p>
              <p className="fx-software-line">
                Spreadsheets · PDF files · PostgreSQL · MySQL · Databricks · Snowflake
              </p>
            </div>
          </div>
        </section>

        <FaceWorkflowAdvisor />

        <section
          className="fx-section fx-trial fx-rise"
          id="trial"
          aria-labelledby="fx-trial-title"
        >
          <Eyebrow>Try it free</Eyebrow>
          <h2 id="fx-trial-title">Fourteen days. Your own records. No sales call.</h2>
          <p className="fx-lead">
            Start the free trial straight from the marketplace. Connect up to {TRIAL_DATA_SOURCES}{" "}
            of your data sources and see what FACE finds, with a free audit of what it read. After{" "}
            {TRIAL_DAYS} days the workspace becomes read-only until you choose a plan. Nothing is
            deleted.
          </p>
          <div className="fx-trial-action">
            <TrialButton />
            <InvoiceLink className="fx-textlink" />
          </div>
          <div className="fx-step-strip" aria-label="How the free trial works">
            <div>
              <Cloud size={22} />
              <strong>Connect up to {TRIAL_DATA_SOURCES} sources</strong>
            </div>
            <div>
              <FileSearch size={22} />
              <strong>See what FACE found</strong>
            </div>
            <div>
              <PackageCheck size={22} />
              <strong>Decide in your own time</strong>
            </div>
          </div>
        </section>

        <section
          className="fx-section fx-pricing fx-rise"
          id="pricing"
          aria-labelledby="fx-pricing-title"
        >
          <Eyebrow>Runink FACE pricing</Eyebrow>
          <h2 id="fx-pricing-title">One user, one seat. Everything included.</h2>
          <p className="fx-lead">
            Support, updates, a named success manager and quarterly reviews are in the seat price.
            Nothing is metered and no percentage is added on top.
          </p>

          <h3 className="fx-pricing-subhead">Seats: where do you want it to run?</h3>
          <div className="fx-seat-grid">
            {FACE_SEATS.map((seat) => (
              <GrainCard as="article" className="fx-seat" key={seat.name}>
                <h3>{seat.name}</h3>
                <p className="fx-seat-label">A seat a month, yearly contract</p>
                <p className="fx-seat-price">
                  <strong>${seat.annual}</strong>
                  <span>per seat / month</span>
                </p>
                <p className="fx-seat-monthly">
                  Month to month{" "}
                  <strong>{seat.monthly === null ? "Yearly only" : `$${seat.monthly}`}</strong>
                </p>
                <p>{seat.description}</p>
              </GrainCard>
            ))}
          </div>
          <p className="fx-caption">
            One user is one seat. A three-year term takes {FACE_PRICING.threeYearDiscountPercent}%
            off the seat price.
          </p>

          <div className="fx-pricing-details">
            <GrainCard as="article" className="fx-airgap">
              <Server size={24} />
              <h3>Air-gapped.</h3>
              <p>
                On your premises, and the site can stay off the network entirely. Same $
                {FACE_PRICING.airGapped.seat} seat, plus a server Runink owns and leases to you: $
                {FACE_PRICING.airGapped.servers[0].monthly} a month for a{" "}
                {FACE_PRICING.airGapped.servers[0].name} or $
                {FACE_PRICING.airGapped.servers[1].monthly} a month for an{" "}
                {FACE_PRICING.airGapped.servers[1].name}, on a {FACE_PRICING.airGapped.termMonths}
                -month term, one server for each {FACE_PRICING.airGapped.seatsPerServer} seats.
                Updates arrive as signed offline bundles.
              </p>
            </GrainCard>
            <GrainCard as="article">
              <ShieldCheck size={24} />
              <h3>Try it first</h3>
              <p>
                <strong>Free for {TRIAL_DAYS} days, straight from the marketplace.</strong> Connect
                up to {TRIAL_DATA_SOURCES} data sources and see what FACE finds, with a free audit
                of what it read. After {TRIAL_DAYS} days the workspace becomes read-only until you
                choose a plan. Nothing is deleted.
              </p>
            </GrainCard>
            <GrainCard as="article">
              <Check size={24} />
              <h3>You pay for results, too</h3>
              <p>
                <strong>{FACE_PRICING.recoveryFeePercent}% of what FACE recovers for you.</strong>{" "}
                Charged only once the refund is secured. No cap, no tiers, nothing to look up.
              </p>
            </GrainCard>
          </div>

          <div className="fx-services">
            <h3>
              Help getting started <span>(optional)</span>
            </h3>
            <p>
              Help with the first set-up is shaped around your business, so it is discussed on a
              call and not priced here: mapping what you run today, deciding what to connect first,
              onboarding your team.
            </p>
          </div>

          <div className="fx-pricing-close">
            <p>
              Not sure what it adds up to? Send one month of invoices. Your month will show you
              yours.
            </p>
            <InvoiceLink />
          </div>
        </section>

        <section
          className="fx-closing fx-card fx-watermarked fx-rise"
          aria-labelledby="fx-close-title"
        >
          <FaceShadowMark size={240} className="fx-watermark" />
          <h2 id="fx-close-title">Your last month of invoices already knows.</h2>
          <p>
            Send it. We read it in FACE and walk you through what was found, the actions drafted and
            their causes. Half an hour, with whoever owns the problem.
          </p>
          <p>We put no figure on this page. Your month will show you yours.</p>
          <div className="fx-actions">
            <TrialButton />
            <InvoiceLink />
          </div>
        </section>

        <section className="fx-section fx-faq fx-rise" id="faq" aria-labelledby="fx-faq-title">
          <Eyebrow>FAQ</Eyebrow>
          <h2 id="fx-faq-title">Before you ask</h2>
          <div className="fx-faq-list">
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>
                  {faq.a}
                  {"pricing" in faq && faq.pricing ? (
                    <>
                      {" "}
                      <Link to="/pricing">pricing page</Link>.
                    </>
                  ) : null}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <FaceChatbot />

      <footer className="fx-footer">
        <div>
          <span className="fx-brand">
            <FaceShadowMark size={28} />
            <span>Runink FACE</span>
          </span>
          <p className="fx-taupe">Every shipment starts a clock.</p>
        </div>
        <nav aria-label="Product">
          <a href="#product">Product</a>
          <a href="#story">Story</a>
          <a href="#goals">Goals</a>
        </nav>
        <nav aria-label="Buy">
          <a href="#pricing">Pricing</a>
          <Link to="/pricing">
            Pricing page <ArrowUpRight size={12} />
          </Link>
        </nav>
        <nav aria-label="Company">
          <Link to="/contact" search={{ product: "face", intent: "invoices" }}>
            Contact
          </Link>
          <Link to="/legal">Legal</Link>
          <Link to="/privacy">Privacy</Link>
        </nav>
        <p className="fx-copy fx-mono">© Runink</p>
      </footer>
    </div>
  );
}

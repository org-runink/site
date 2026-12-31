import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, X } from "lucide-react";
import { SubPage } from "@/components/SiteChrome";
import { TideTerminal } from "@/components/tide/TideTerminal";
import { TiddeChatbot } from "./TiddeChatbot";
import { CONTACT_EMAIL } from "@/data/site";
import { GooglePlayBadge } from "@/components/store/GooglePlayBadge";
import logo from "@/assets/tidde-logo.png.asset.json";
import { PRODUCT_SCREENS, type ProductScreen as Screen } from "@/data/screens";

const TRIAL_DAYS = 14;
const trialLabel = `Start your free ${TRIAL_DAYS}-day trial`;
const worstNight = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("My worst night")}`;

function Trial({ ghost = false }: { ghost?: boolean }) {
  return (
    <Link
      to="/contact"
      search={{ product: "tide" }}
      className={ghost ? "td-btn td-btn-ghost" : "td-btn"}
    >
      {trialLabel} <ArrowUpRight size={15} aria-hidden="true" />
    </Link>
  );
}

// The screens and their copy live in @/data/screens, which the product page
// also renders. This component is the older TIDDE-styled presentation of them.
const tiddeSet = PRODUCT_SCREENS.tidde!;
const screens = tiddeSet.items;
const demoLabel = tiddeSet.demoLabel;

const losses = [
  {
    t: "The Friday-evening deploy.",
    b: "It is not the change that costs you, it is the dread of not knowing what it will touch. TIDDE shows what depends on what, runs a reviewing pass on each step, and stops at the first step a limit you set refuses.",
  },
  {
    t: "The dashboard nobody trusts.",
    b: "Once a number was wrong, everyone checks it by hand forever. TIDDE draws the lineage from the source to the dashboard from what it has actually recorded, and says \u201cabsent, with the reason\u201d when it cannot.",
  },
  {
    t: "The 3 a.m. failure nobody could explain, and the \u201cwho changed this\u201d hunt.",
    b: "It takes the morning, a chat thread and three people. TIDDE keeps the run, the change and the person on one record, with an audit trail you can hand to anyone who asks.",
  },
];
const goals = [
  [
    "Sleep through the night",
    "Traces a failed run to its cause and drafts the fix and the reason, for a named person to approve.",
  ],
  [
    "Deploy without dread",
    "Shows what a change touches and checks each step before it runs; a plan stops where a limit refuses.",
  ],
  [
    "Trust the number",
    "Draws the path from source to dashboard from stored records only, and marks what could not be measured.",
  ],
  [
    "Know who changed what",
    "One audit record per run: the change, the person, the review, the approval.",
  ],
  [
    "Know what the security alert puts at risk",
    "Checks the connected estate against urgent advisories, identifies affected services and unreadable sources, and brings the response to a named person for sign-off.",
  ],
  [
    "One place, not ten",
    "Clusters, runners, reviews, agents and data sources on one console instead of one tool each.",
  ],
  [
    "Build it once, safely",
    "FORGE turns an approved chat into an app or a pipeline, and TIDDE verifies what it made.",
  ],
];
const fears = [
  [
    "\u201cWill it do something on its own?\u201d",
    "A plan runs only once a named person approves it, or inside a limit an admin has set in advance. Goals TIDDE raises itself are only ever proposed.",
  ],
  [
    "\u201cWho signed off on this?\u201d",
    "Open any run: the change, who made it, the review, who approved, and when. The record is ready when an auditor asks.",
  ],
  [
    "\u201cWhat if it can\u2019t tell?\u201d",
    "It says so. A source it could not read is shown as unread, with the reason, never as zero and never as fine.",
  ],
  [
    "\u201cWhere does our data go?\u201d",
    "Where TIDDE runs: your cloud, your premises or Runink\u2019s machines, your choice. TIDDE uses our own models on the platform; no outside AI service.",
  ],
];
const faq = [
  [
    "What is Runink TIDDE?",
    "The console and platform under the Runink applications: clusters, runners, data sources, the agents that review, fix, audit and plan, and FORGE.",
  ],
  [
    "What is FORGE?",
    "A section of the TIDDE console, not a separate product. It builds apps and pipelines from an approved chat, and TIDDE verifies the result.",
  ],
  [
    "Will it change things without asking?",
    "A plan runs only once a named person approves it, or inside limits an admin set in advance. Everything is recorded.",
  ],
  [
    "What if TIDDE cannot read something?",
    "It says so, with the reason. It never shows an unreadable source as healthy.",
  ],
  [
    "Is TIDDE the same as Runink FACE?",
    "No. TIDDE, FACE and PULSE are separate products with separate subscriptions. TIDDE is the platform under them; buy what you need.",
  ],
  ["Where does it run?", "In your cloud, on your premises, or on Runink\u2019s machines."],
];
const listen = [
  [
    "The alert reaches your estate",
    "TIDDE listens to the vulnerability advisories you select and flags urgent ones for a read-only check. An advisory is a reason to investigate, not proof that an attacker is already inside.",
  ],
  [
    "The check follows the exposure",
    "It checks connected clusters, runners, repositories and data sources against the advisory, identifying affected versions and services. Your team can see which findings concern the systems behind orders, warehouse work and carrier exchanges.",
  ],
  [
    "The evidence sets the boundary",
    "Exposed to this advisory, not exposed to this advisory, or could not be assessed—with the reason. A source it cannot read stays an open question. A clean check is not a guarantee that the estate is breach-free.",
  ],
  [
    "A named person signs the response",
    "The proposed fix, its sequence and supporting evidence go to the responsible person. They review the operational impact, amend or reject the plan, and sign off before it runs. The record keeps who approved, when and what they changed—not just what TIDDE proposed.",
  ],
];
const plan = [
  ["Read the failed run at step four", "Reviewer"],
  ["Trace Friday\u2019s change and its review", "Auditor"],
  ["Draft the fix and the reason", "Fixer"],
  ["Rerun the pipeline once approved", "Runner"],
];

function TideLine() {
  return (
    <div className="td-line" aria-hidden="true">
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path
          className="td-line-calm"
          d="M0 70 C150 62 300 78 450 70 S750 62 900 70 1050 78 1200 70"
        />
        <path
          className="td-line-spike"
          d="M0 70 C150 62 300 78 450 70 L520 66 L560 18 L585 98 L610 30 L640 84 L670 60 L700 70 C780 72 900 64 1200 70"
        />
        <circle className="td-line-dot" cx="560" cy="18" r="6" />
      </svg>
      <div className="td-line-card">
        <Check size={14} /> Approved · Priya, 2:09 a.m.
      </div>
    </div>
  );
}

export function TiddeLanding() {
  const root = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Screen | null>(null);
  useEffect(() => {
    const els = root.current?.querySelectorAll(".td-reveal") ?? [];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.1 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  const open = (s: Screen) => {
    setActive(s);
    dialog.current?.showModal();
  };

  return (
    <div className="tide-page td">
      <div className="tide-stage">
        <TideTerminal />
      </div>
      <div className="tide-page-bg td-bg" />
      <SubPage>
        <div ref={root}>
          <section className="sub-hero product-hero td-hero" aria-labelledby="tide-h1">
            <img
              className="td-logo"
              src={logo.url}
              alt="Runink TIDDE logo: a puppy surfing a teal wave"
              width={88}
              height={96}
            />
            <p className="td-eyebrow">
              Runink TIDDE: Trusted Intelligence for Developer &amp; Data Experience
            </p>
            <h1 id="tide-h1" tabIndex={-1}>
              The pager goes off at 2 a.m.
              <br />
              <span>TIDDE already knows why.</span>
            </h1>
            <p className="td-lead">
              A pipeline failed, a deploy drifted, a number on a dashboard stopped adding up. TIDDE
              reads the clusters, the runs and the data estate you already have, traces what changed
              and when, drafts the fix and the reason behind it, and puts it in front of a named
              person to approve.
            </p>
            <div className="td-actions">
              <Trial />
              <a href="#story" className="td-btn td-btn-ghost">
                Show me a 2 a.m.
              </a>
              <GooglePlayBadge href={null} product="TIDDE" />
            </div>
            <p className="td-small">
              Runs in your cloud, on your premises, or on Runink&rsquo;s machines. Our own models,
              on the platform. A person approves before a plan runs.
            </p>
          </section>
          <TideLine />

          <section
            className="td-section td-story td-reveal"
            id="story"
            aria-labelledby="td-story-h"
          >
            <div>
              <p className="td-label">Tuesday, 2:04 a.m. · An illustration, not a customer</p>
              <h2 id="td-story-h">The night nothing went wrong, because something did.</h2>
              <p>
                The phone lights up the ceiling. The nightly pipeline died at step four. At nine,
                the finance director will open the revenue dashboard and present yesterday&rsquo;s
                numbers to the board as today&rsquo;s.
              </p>
              <p>
                Priya is on call. Before her feet touch the floor she knows the drill: a wall of
                tabs, a chat thread nobody will read until morning, a colleague she will have to
                wake, and the question nobody says out loud: <em>whose fault is this?</em>
              </p>
              <p>
                She opens TIDDE instead. It is already on one card: the step that failed, the Friday
                change that touched it, who made it, the review it passed, and the other runs
                quietly drifting the same way. Below it, a drafted fix and the reason, in plain
                words. One runner&rsquo;s logs could not be read, and the card says so instead of
                pretending.
              </p>
              <p>
                <strong>She reads it once. She approves.</strong>
              </p>
              <p>
                The pipeline reruns. At nine the board sees the right number, and nobody in the room
                knows there was a night at all. Priya is back asleep. Nobody was blamed.
              </p>
              <p className="td-punch">
                That is the product: incidents that end before the business ever feels them.
              </p>
            </div>
            <figure className="td-plan" aria-label="Illustrative plan card">
              <p className="td-label">Plan · waiting for Priya</p>
              <ol>
                {plan.map(([s, a], i) => (
                  <li key={s}>
                    <span className="td-n">{i + 1}</span>
                    <span>{s}</span>
                    <span className="td-agent">{a}</span>
                  </li>
                ))}
              </ol>
              <p className="td-plan-note">
                Source not read: one runner&rsquo;s logs, with the reason.
              </p>
              <div className="td-plan-actions" aria-hidden="true">
                <span className="td-chip td-chip-ok">
                  <Check size={13} /> Approve
                </span>
                <span className="td-chip">
                  <X size={13} /> Reject
                </span>
              </div>
              <figcaption className="td-label">Illustration, not a real run.</figcaption>
            </figure>
          </section>

          <section className="td-section td-reveal" aria-labelledby="td-listen-h">
            <p className="td-label">Autonomous security listeners</p>
            <h2 id="td-listen-h">
              The vulnerability is technical. The risk is tomorrow&rsquo;s dispatch.
            </h2>
            <p className="td-label">An illustrative logistics scenario, not a customer incident</p>
            <p className="td-lead">
              An urgent advisory lands for an exposed service. It could be a route into the systems
              your warehouses, order teams and carrier connections depend on. The question is not
              just &ldquo;do we need a patch?&rdquo; It is &ldquo;could this stop fulfilment, expose
              shipment and customer records, or give an attacker access through our delivery
              runners?&rdquo;
            </p>
            <p>
              The operations lead needs to know whether dispatch can continue. Security needs
              evidence of exposure. The engineer needs to know what a change will touch before
              taking a service down. Without a shared view, every team is answering a different
              question while the risk remains unresolved.
            </p>
            <p>
              TIDDE checks the connected estate against the advisory and brings the affected
              services, supporting records and gaps into the same review. A source it cannot read is
              marked unassessed, not safe. Your team can separate the exposure it has evidence for
              from the uncertainty it still needs to investigate.
            </p>
            <p>
              <strong>
                The named response owner reviews the evidence and operational impact, then signs off
                the response.
              </strong>{" "}
              Their approval and any changes stay with the record. The decision is attributable when
              operations, management or an auditor asks why that action was taken.
            </p>
            <ol className="td-listen">
              {listen.map(([t, b], i) => (
                <li key={t} className="td-card">
                  <span className="td-n">{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{b}</p>
                </li>
              ))}
            </ol>
            <p className="td-small">
              Listening and scanning are read-only. For the response described here, a named person
              signs off before changes run. More generally, a named person approves, or a limit you
              set in advance allows it. An exposure check does not replace incident investigation.
            </p>
          </section>

          <section className="td-section td-reveal" aria-labelledby="td-loss-h">
            <p className="td-label">Three quiet losses</p>
            <h2 id="td-loss-h">What a bad night really costs</h2>
            <div className="td-grid3">
              {losses.map((l) => (
                <article key={l.t} className="td-card">
                  <h3>{l.t}</h3>
                  <p>{l.b}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="td-section td-reveal" aria-labelledby="td-goals-h">
            <p className="td-label">Hand over the goal, keep the decision</p>
            <h2 id="td-goals-h">You say what must be true. TIDDE does the legwork. You sign.</h2>
            <table className="td-table">
              <thead>
                <tr>
                  <th scope="col">Goal</th>
                  <th scope="col">What TIDDE takes off your desk</th>
                </tr>
              </thead>
              <tbody>
                {goals.map(([g, d]) => (
                  <tr key={g}>
                    <th scope="row">{g}</th>
                    <td>{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="td-section" id="see-it" aria-labelledby="td-see-h">
            <p className="td-label">See it</p>
            <h2 id="td-see-h">Your infrastructure, explained. Every decision, signed.</h2>
            <p className="td-lead">
              Five screens from the real console. Each one answers a question your teams answer by
              hand today, and leaves behind a record a person can sign.
            </p>
            <ol className="td-screens">
              {screens.map((s, i) => (
                <li key={s.label} className="td-screen">
                  <p className="td-label">
                    {String(i + 1).padStart(2, "0")} · {s.label}
                  </p>
                  <p className="td-pain">{s.pain}</p>
                  <h3>{s.promise}</h3>
                  <div className="td-frame">
                    <div className="td-frame-bar" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <button
                      type="button"
                      className="td-shot"
                      onClick={() => open(s)}
                      aria-label={`Enlarge ${s.label} screen`}
                    >
                      <img
                        src={s.src!}
                        alt={s.alt}
                        width={s.w}
                        height={s.h}
                        loading="lazy"
                        decoding="async"
                      />
                    </button>
                  </div>
                  <p className="td-caption">{s.caption}</p>
                  <p className="td-demo">{demoLabel}</p>
                </li>
              ))}
            </ol>
            <div className="td-center">
              <p>
                <strong>
                  Start your free {TRIAL_DAYS}-day trial and open these on your own estate.
                </strong>
              </p>
              <Trial />
            </div>
            <dialog
              ref={dialog}
              className="td-lightbox"
              aria-label={active ? `${active.label} screen, enlarged` : "Enlarged screen"}
              onClick={(e) => e.target === dialog.current && dialog.current?.close()}
            >
              <button
                type="button"
                className="td-x"
                onClick={() => dialog.current?.close()}
                aria-label="Close enlarged screen"
              >
                <X size={20} />
              </button>
              {active && (
                <img src={active.src!} alt={active.alt} width={active.w} height={active.h} />
              )}
            </dialog>
          </section>

          <section className="td-section td-reveal" aria-labelledby="td-fear-h">
            <p className="td-label">Four fears answered</p>
            <h2 id="td-fear-h">The fear we answer before you ask it</h2>
            <div className="td-grid2">
              {fears.map(([q, a]) => (
                <article key={q} className="td-card">
                  <h3>{q}</h3>
                  <p>{a}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="td-section td-reveal" aria-labelledby="td-works-h">
            <p className="td-label">Works with what you have</p>
            <h2 id="td-works-h">You do not replace anything.</h2>
            <p className="td-lead">
              TIDDE connects to the data sources, repositories and runners you already run, and
              gives them one console. It sits under the Runink applications as the platform that
              keeps them healthy.
            </p>
            <p className="td-small">
              Data sources · repositories · runners · clusters · event streams
            </p>
          </section>

          <section className="td-section td-reveal td-trial" aria-labelledby="td-try-h">
            <p className="td-label">Try it free</p>
            <h2 id="td-try-h">A {TRIAL_DAYS}-day trial, the same for every organisation.</h2>
            <p className="td-lead">
              Runink approves the organisation and adds the people; after the trial the workspace is
              read-only, with no data loss, until a plan is bought.
            </p>
            <Trial />
          </section>

          <section className="td-section td-close td-reveal" aria-labelledby="td-close-h">
            <h2 id="td-close-h">Tonight, let something else be awake.</h2>
            <p className="td-lead">
              TIDDE traces it, drafts the fix and the reason, and waits for a person. You sleep.
            </p>
            <div className="td-actions td-actions-c">
              <Trial />
              <a className="td-mail" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </div>
          </section>

          <section className="td-section td-call td-reveal" aria-labelledby="td-call-h">
            <h2 id="td-call-h">Bring us the incident you never want to repeat.</h2>
            <p className="td-lead">
              The pipeline that failed at 3 a.m. The change nobody could trace. The dashboard nobody
              trusts. Bring two or three of them to a thirty-minute call. We will set your free{" "}
              {TRIAL_DAYS}-day trial up around them, on your own estate, so that by the end of the
              fortnight you have watched TIDDE trace, draft the fix and the reason, and wait for
              your approval on the things that actually wake you, and you decide whether it earns
              its place.
            </p>
            <a className="td-btn" href={worstNight}>
              Bring your worst night to a call <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <p className="td-small">
              No sales script. You keep the decision. TIDDE drafts; a named person approves.
            </p>
          </section>

          <section className="td-section td-reveal" aria-labelledby="td-faq-h">
            <p className="td-label">FAQ</p>
            <h2 id="td-faq-h">Questions people ask</h2>
            <div className="td-faq">
              {faq.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="td-section td-reveal" aria-labelledby="td-price-h">
            <p className="td-label">Pricing</p>
            <h2 id="td-price-h">{TRIAL_DAYS}-day free trial.</h2>
            <p className="td-lead">
              Plans:{" "}
              <a className="td-mail" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              .
            </p>
            <p className="td-small">
              Runink TIDDE is proprietary software. Products are sold separately.
            </p>
          </section>
        </div>
      </SubPage>
      <TiddeChatbot />
    </div>
  );
}

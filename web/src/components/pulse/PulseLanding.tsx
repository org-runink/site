import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, X } from "lucide-react";
import { SubPage } from "@/components/SiteChrome";
import { PulseControlRoom, pulseLogoUrl } from "./PulseControlRoom";
import { CONTACT_EMAIL } from "@/data/site";
import { PulseLauncher } from "./PulseChatbot";
import { GooglePlayBadge } from "@/components/store/GooglePlayBadge";
import { PRODUCT_SCREENS, type ProductScreen as Screen } from "@/data/screens";

const TRIAL_DAYS = 14;
const trialLabel = `Ask for your free ${TRIAL_DAYS}-day trial`;
const myMonday = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("My Monday")}`;
/** Set to the real Google Play listing URL as soon as it is live. */
const PULSE_PLAY_URL: string | null = null;

function Trial({ ghost = false }: { ghost?: boolean }) {
  return (
    <Link
      to="/contact"
      search={{ product: "pulse" }}
      className={ghost ? "td-btn td-btn-ghost" : "td-btn"}
    >
      {trialLabel} <ArrowUpRight size={15} aria-hidden="true" />
    </Link>
  );
}

// The screens and their copy live in @/data/screens, which the product page
// also renders. This component is the older PULSE-styled presentation of them.
const pulseSet = PRODUCT_SCREENS.pulse!;
const screens = pulseSet.items;
const demoLabel = pulseSet.demoLabel;

const losses = [
  {
    t: "The lead who wrote at 6 p.m. and heard back on Monday.",
    b: "By Monday they had already written to someone else. PULSE drafts the reply the moment the enquiry lands, so the first thing you do is read it, not write it.",
  },
  {
    t: "The post nobody had time to answer.",
    b: "Comments under your own posts are the cheapest conversation you will ever have, and they go cold in a day. PULSE drafts a reply to each one for you to send, edit or dismiss.",
  },
  {
    t: "The roadmap meeting with nothing to propose, and the follow-up that never went.",
    b: "Nobody was lazy. There was no hour left. PULSE plans the week and the next ninety days from what your account has measured, and keeps the follow-ups on your list until they are done.",
  },
];
const goals = [
  [
    "Answer every enquiry and comment",
    "Drafts a reply to each lead, comment, mention and message, and tells you plainly when a reply is held back and why.",
  ],
  [
    "Know what to post this week",
    "Reads your website and the web, shows how your business looks online, and proposes campaigns and a week of content.",
  ],
  [
    "Have something to say",
    "Studio makes the post, the carousel, the reel script, the article, the newsletter, the podcast episode, the presentation and more, as drafts to approve.",
  ],
  [
    "Show up with a voice",
    "Planned, not available yet: a voice-over, or a presenter video from your own script.",
  ],
  [
    "Find the next customer",
    "Finds leads and public tenders and keeps them on one board, with the next step for each.",
  ],
  [
    "Never drop a follow-up",
    "Drafts follow-up emails and calls for you to approve, and keeps your \u201cTo do today\u201d honest.",
  ],
  [
    "Learn what works for you",
    "Tells you each week what it did and what came of it, and (if you switch it on) keeps notes on what it has learned about your market that you can correct or forget.",
  ],
];
const fears = [
  [
    "\u201cWill it post something I never saw?\u201d",
    "No. PULSE drafts. You approve. Autopilot, simple-comment replies and automations are off until you switch them on, and each one stays inside the limits you set (the daily caps, the allowed hours, the first-contact approval rule).",
  ],
  [
    "\u201cWhy did it do that, or not do that?\u201d",
    "Open \u201cWhat PULSE did and why\u201d: the action, the rule that held it back or let it go, and what happened next. A reply that was held back says so and gives the reason.",
  ],
  [
    "\u201cWhat if it can\u2019t measure something?\u201d",
    "It says \u201cNot measured\u201d. It is never shown as zero.",
  ],
  [
    "\u201cWhere does our data go?\u201d",
    "Nowhere outside. PULSE runs on Runink\u2019s own models. No outside AI service, on any plan. It sends from your own mailbox, has no shared sender, and never reads your inbox.",
  ],
];
const faq = [
  [
    "Does PULSE post on its own?",
    "Not until you approve. By default a person approves every draft. Autopilot (queues what you approved at the account\u2019s best time), replies to simple comments and automations are off until you turn them on, and each runs inside the caps and hours you set.",
  ],
  [
    "What does it do first?",
    "A check-up: it reads your website and the web, asks you a few plain questions and shows how your business looks online. From that it proposes a plan, campaigns and posts.",
  ],
  [
    "What if it cannot tell?",
    "It says \u201cNot measured\u201d, or tells you why it held something back. It never makes comments up.",
  ],
  [
    "Is PULSE the same as Runink FACE?",
    "No. They are separate products, each sold on its own. PULSE is for marketing teams; FACE is for freight, fulfilment and claims.",
  ],
  [
    "Is there a free trial?",
    `Yes: ${TRIAL_DAYS} days, free. After that the workspace is read-only until you choose a plan, and nothing is deleted. Runink approves each account; ${CONTACT_EMAIL}.`,
  ],
  ["What does it cost?", "You pay per seat, and nothing is metered. See the pricing section."],
];
const beats = [
  "You open the laptop and your stomach tightens before the screen is on. The calendar for the week is empty.",
  "The inbox has a message from Friday evening: someone asked about your service at 6 p.m. and got nothing. Under last week\u2019s post, three comments. The roadmap meeting is at ten and you have nothing to propose.",
  "You make coffee anyway. Then you open PULSE.",
  "Over the weekend it noticed. The Friday enquiry has a reply drafted in your voice, with the reason it chose that answer. The three comments each have a short reply waiting. The week is planned: posts for the days that matter on the channels that work for you, each saved as a draft. One follow-up that never went out is sitting in \u201cTo do today\u201d, ready.",
];

function Heartbeat() {
  return (
    <div className="td-line pl-line" aria-hidden="true">
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path
          className="td-line-spike"
          d="M0 64 L80 62 L120 70 L150 58 L190 66 L260 60 L300 74 L330 52 L360 68 L430 63 L470 71 L520 57 L560 66 L640 61 L680 72 L720 55 L760 67 L840 62 L880 70 L930 58 L980 66 L1060 61 L1110 69 L1200 63"
        />
        <path
          className="td-line-calm pl-trace"
          d="M0 64 L200 64 L230 64 L250 30 L275 96 L295 64 L500 64 L530 64 L550 30 L575 96 L595 64 L800 64 L830 64 L850 30 L875 96 L895 64 L1100 64 L1130 64 L1150 30 L1175 96 L1200 64"
        />
        <path
          className="td-line-calm"
          d="M0 64 L200 64 L230 64 L250 30 L275 96 L295 64 L500 64 L530 64 L550 30 L575 96 L595 64 L800 64 L830 64 L850 30 L875 96 L895 64 L1100 64 L1130 64 L1150 30 L1175 96 L1200 64"
        />
      </svg>
      <div className="td-line-card">
        <span>Reply to the 6 p.m. enquiry</span>{" "}
        <strong>
          <Check size={14} /> Approved
        </strong>
      </div>
    </div>
  );
}

export function PulseLanding() {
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
    <div className="pulse-page td pl">
      <div className="pulse-stage">
        <PulseControlRoom />
      </div>
      <div className="pulse-page-bg td-bg" />
      <SubPage>
        <div ref={root}>
          <section className="sub-hero product-hero td-hero" aria-labelledby="pulse-h1">
            <img
              className="td-logo"
              src={pulseLogoUrl}
              alt="Runink PULSE logo: a puppy running over a heartbeat line"
              width={88}
              height={88}
            />
            <p className="td-eyebrow">
              Runink PULSE: Prescriptive Unified Lead &amp; Social Engine
            </p>
            <h1 id="pulse-h1" tabIndex={-1}>
              The lead wrote at 6 p.m. on Friday.
              <br />
              <span>The answer is still a draft in your head.</span>
            </h1>
            <p className="td-lead">
              Marketing does not fail loudly. It fails in the replies nobody sent, the posts nobody
              had time to answer and the week nobody planned. Runink PULSE notices over the weekend,
              drafts the answers and the week ahead, and puts them in front of a person to approve.
            </p>
            <div className="td-actions">
              <Trial />
              <a href="#see-it" className="td-btn td-btn-ghost">
                See it on a real account
              </a>
              <GooglePlayBadge href={PULSE_PLAY_URL} product="PULSE" />
            </div>
            <p className="td-small">
              Runs on Runink&rsquo;s own models. No outside AI service. Nothing is posted or sent
              until a person approves it, and outward actions start switched off.
            </p>
          </section>
          <Heartbeat />

          <section className="td-section td-story" id="story" aria-labelledby="pl-story-h">
            <div>
              <p className="td-label">Monday, 7:30 a.m. · An illustration, not a customer</p>
              <h2 id="pl-story-h">Monday is coming either way.</h2>
              {beats.map((b) => (
                <p key={b} className="td-reveal pl-beat">
                  {b}
                </p>
              ))}
              <p className="td-reveal pl-beat">
                <strong>You read. You change one word. You approve.</strong>
              </p>
              <p className="td-punch td-reveal pl-beat">
                Nothing went out that you did not see. The week has a shape. The roadmap meeting has
                something on the table.
              </p>
            </div>
            <figure className="pl-story-shot">
              <div className="pl-phone">
                <img
                  src={screens[2]?.src ?? ""}
                  alt={screens[2]?.alt ?? "PULSE draft to approve"}
                  width={540}
                  height={960}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="td-demo">{demoLabel}</figcaption>
            </figure>
          </section>

          <section className="td-section td-reveal" aria-labelledby="pl-loss-h">
            <p className="td-label">Three quiet losses</p>
            <h2 id="pl-loss-h">Nobody notices. That is the problem.</h2>
            <div className="td-grid3">
              {losses.map((l) => (
                <article key={l.t} className="td-card">
                  <h3>{l.t}</h3>
                  <p>{l.b}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="td-section td-reveal" aria-labelledby="pl-goals-h">
            <p className="td-label">What PULSE takes off your desk</p>
            <h2 id="pl-goals-h">
              Give PULSE the goal. It takes on the tasks. A person makes the decision.
            </h2>
            <table className="td-table">
              <thead>
                <tr>
                  <th scope="col">Goal</th>
                  <th scope="col">What PULSE takes off your desk</th>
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

          <section className="td-section" id="see-it" aria-labelledby="pl-see-h">
            <p className="td-label">See it</p>
            <h2 id="pl-see-h">Not a slide. The actual app.</h2>
            <p className="td-lead">Real screens, in the order a Monday goes.</p>
            <ol className="td-screens pl-screens">
              {screens.map((s, i) => (
                <li key={s.label} className="td-screen">
                  <p className="td-label">
                    {String(i + 1).padStart(2, "0")} · {s.label}
                  </p>
                  <h3>{s.promise}</h3>
                  <button
                    type="button"
                    className="td-shot pl-phone"
                    onClick={() => open(s)}
                    aria-label={`Enlarge ${s.label} screen`}
                  >
                    <img
                      src={s.src!}
                      alt={s.alt}
                      width={540}
                      height={960}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                  <p className="td-caption">{s.caption}</p>
                  <p className="td-demo">{demoLabel}</p>
                </li>
              ))}
            </ol>
            <div className="td-center">
              <p>
                <strong>
                  Ask for the {TRIAL_DAYS}-day trial and open these on your own account.
                </strong>
              </p>
              <Trial />
            </div>
            <dialog
              ref={dialog}
              className="td-lightbox pl-lightbox"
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
              {active && <img src={active.src!} alt={active.alt} width={540} height={960} />}
            </dialog>
          </section>

          <section className="td-section td-reveal" aria-labelledby="pl-fear-h">
            <p className="td-label">Four fears answered</p>
            <h2 id="pl-fear-h">The fear we answer before you ask it</h2>
            <div className="td-grid2">
              {fears.map(([q, a]) => (
                <article key={q} className="td-card">
                  <h3>{q}</h3>
                  <p>{a}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="td-section td-reveal" aria-labelledby="pl-works-h">
            <p className="td-label">Works with what you have</p>
            <h2 id="pl-works-h">You do not replace your tools.</h2>
            <p className="td-lead">
              Connections to your social accounts, to your reporting accounts and to your own
              mailbox are being set up one at a time, and some connect flows cannot finish yet.
              PULSE is an Android app today; an iOS app is planned. It runs on Runink&rsquo;s
              machines, and the same app opens in a web browser at{" "}
              <a className="td-mail" href="https://pulse.runink.org/console/">
                pulse.runink.org/console
              </a>
              , with Google or username and password sign-in.
            </p>
            <p className="td-small">Social accounts · reporting accounts · your mailbox</p>
          </section>

          <section className="td-section td-reveal td-trial" aria-labelledby="pl-try-h">
            <p className="td-label">Try it free</p>
            <h2 id="pl-try-h">Fourteen days. Your own account. No credit card on the page.</h2>
            <p className="td-lead">
              Runink approves each account: there is no open sign-up. Ask for access from{" "}
              <a className="td-mail" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              . For {TRIAL_DAYS} days you get the same workspace as everyone else; after{" "}
              {TRIAL_DAYS} days it becomes read-only until you choose a plan. Nothing is deleted.
            </p>
            <ol className="pl-steps">
              <li>
                <span className="td-n">1</span>Ask
              </li>
              <li>
                <span className="td-n">2</span>Run your first check-up
              </li>
              <li>
                <span className="td-n">3</span>Decide in your own time
              </li>
            </ol>
            <div className="td-actions">
              <Trial />
              <GooglePlayBadge href={PULSE_PLAY_URL} product="PULSE" />
            </div>
            <p className="td-small">
              PULSE is an Android app. The signed build is not out yet and it is not on Google Play
              yet. Until it is, the web console above runs the same app.
            </p>
          </section>

          <section className="td-section td-close td-reveal" aria-labelledby="pl-close-h">
            <h2 id="pl-close-h">Monday is coming either way.</h2>
            <p className="td-lead">
              Let PULSE look at your site over the weekend. By morning there is a draft reply, a
              planned week and a list of what to approve.
            </p>
            <p className="td-small">
              We put no figure on this page. Your first check-up will show you yours.
            </p>
            <div className="td-actions td-actions-c">
              <Trial />
            </div>
          </section>

          <section className="td-section td-call td-reveal" aria-labelledby="pl-call-h">
            <h2 id="pl-call-h">Bring us the Monday you dread.</h2>
            <p className="td-lead">
              The enquiry that waited all weekend. The follow-up that never went. The roadmap
              meeting with nothing to propose. Bring two or three of them to a thirty-minute call.
              We will set your free {TRIAL_DAYS}-day trial up around them, on your own account, so
              that by the end of the fortnight you have watched PULSE draft, plan and wait for your
              approval on the things that actually slow you down, and you decide whether it earns a
              seat.
            </p>
            <a className="td-btn" href={myMonday}>
              Bring your headaches to a call <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <p className="td-small">
              No sales script. You keep the decision. PULSE drafts; a person approves.
            </p>
          </section>

          <section className="td-section td-reveal" aria-labelledby="pl-faq-h">
            <p className="td-label">FAQ</p>
            <h2 id="pl-faq-h">Questions people ask</h2>
            <div className="td-faq">
              {faq.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="td-section td-reveal" id="pricing" aria-labelledby="pl-price-h">
            <p className="td-label">Pricing</p>
            <h2 id="pl-price-h">One seat per person. Nothing metered.</h2>
            <p className="td-lead">
              Per seat, in US dollars. There is no compute meter, no overage and no per-action or
              outcome fee.
            </p>
            <div className="td-grid2 pl-prices">
              {/*
                The two plans we sell, under their current names. This page used to show a Lite
                tier beside a Dedicated one; the free trial took Lite's place, so that card was
                quoting a price for something a buyer could no longer be sold. Keep these in step
                with web/src/data/product-pricing.ts, which carries the same two plans.
              */}
              <article className="td-card">
                <h3>PULSE Cloud</h3>
                <p className="pl-price">
                  $109 <small>a seat a month</small>
                </p>
                <p className="td-small">
                  Runs in your own cloud, on your own compute. Support and updates are in the seat.
                </p>
              </article>
              <article className="td-card">
                <h3>PULSE On-Premises</h3>
                <p className="pl-price">
                  A quote <small>priced for your estate</small>
                </p>
                <p className="td-small">Onboarding is included.</p>
              </article>
            </div>
            <p className="td-small">
              Free for {TRIAL_DAYS} days. After {TRIAL_DAYS} days the workspace becomes read-only
              until you choose a plan. Nothing is deleted. Sold on its own; it does not include any
              other Runink product.
            </p>
            <p className="td-lead">
              Not sure it fits? Ask for the trial. Your first check-up will show you yours.
            </p>
            <Trial />
          </section>
        </div>
      </SubPage>
      <PulseLauncher />
    </div>
  );
}

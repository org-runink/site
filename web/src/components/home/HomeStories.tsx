import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, Code2, Eye, LockKeyhole, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import face from "@/assets/runink-face-logo.png.asset.json";
import tidde from "@/assets/tidde-logo.png.asset.json";
import pulse from "@/assets/runink-logo-pulse.png.asset.json";
import library from "@/assets/runink-logo-river_runi.png.asset.json";
import claims from "@/assets/face-screen-actionable-twins.png.asset.json";
import clusters from "@/assets/tidde-screen-clusters.png.asset.json";
import controlRoom from "@/assets/runink-pulse-room.webp.asset.json";

const stories = [
  {
    id: "face",
    name: "FACE",
    expansion: "Fulfilment Autonomous Claims Engine",
    team: "Operations & finance",
    problem: "The delivery is over. The dispute isn’t.",
    pain: "The carrier wants evidence. Operations has the dock photo. Finance has the invoice. While everyone waits for someone else, the filing window closes.",
    payoff:
      "Bring the records, the applicable rule and the drafted action to one named approver. Review the case—not another email chain.",
    points: [
      "Freight overcharges and short-pays",
      "Evidence behind the finding",
      "A person approves before anything is filed",
    ],
    logo: face.url,
    image: claims.url,
    alt: "FACE Actionable Twins console with claims, evidence and approval stages",
    caption: "Actual FACE console · demonstration records, not a customer estate",
    to: "/products/$slug",
    slug: "face",
  },
  {
    id: "tidde",
    name: "TIDDE",
    expansion: "Trusted Intelligence for Developer & Data Experience",
    team: "Platform, engineering & data",
    problem: "Something is wrong. Which system knows why?",
    pain: "Dispatch depends on the warehouse. The warehouse depends on your platform. Your on-call team has a screen for each system, but no shared view of what needs attention.",
    payoff:
      "Bring platform, delivery and data state into one review. See the evidence, understand what remains unknown, and put the proposed response in front of its owner.",
    points: [
      "Infrastructure in context",
      "Unknown is never shown as zero",
      "A named person approves, or a limit you set in advance",
    ],
    logo: tidde.url,
    image: clusters.url,
    alt: "TIDDE cluster overview showing infrastructure state and attention items",
    caption: "Actual TIDDE console · demonstration estate, not customer results",
    to: "/products/$slug",
    slug: "tide",
  },
  {
    id: "pulse",
    name: "PULSE",
    expansion: "Prescriptive Unified Lead & Social Engine",
    team: "Marketing & commercial teams",
    problem: "The lead is warm. Your reply is still unwritten.",
    pain: "Campaigns wait until the day’s work is done. New enquiries sit across channels. At the next meeting, nobody can say which activity brought a customer in.",
    payoff:
      "Find the companies worth calling, bring replies and campaigns to your team, and review what each channel brings in. Your team decides what goes out.",
    points: [
      "Replies and follow-ups drafted",
      "Campaigns from a shared brief",
      "Your team controls publishing",
    ],
    logo: pulse.url,
    image: controlRoom.url,
    alt: "Painted Runink PULSE campaign control room at sunset",
    caption: "Illustrated PULSE control room · not a product screenshot",
    to: "/products/$slug",
    slug: "pulse",
  },
] as const;

export function HomeStories() {
  const [selected, setSelected] = useState(0);
  const story = stories[selected] ?? stories[0];
  return (
    <>
      <section
        className="home-stories home-band"
        id="products"
        aria-labelledby="home-products-title"
      >
        <div className="home-inner">
          <div className="home-section-heading">
            <p className="eyebrow">Behind every system, someone is waiting</p>
            <h2 id="home-products-title">
              Less chasing answers.
              <br />
              <em>More owning the next move.</em>
            </h2>
            <p>
              A claim stuck between teams. An incident nobody can explain. A lead left unanswered.
              Start where the work keeps getting stuck.
            </p>
          </div>
          <div
            className="home-product-tabs"
            data-motion="reveal"
            role="tablist"
            aria-label="Explore Runink products"
          >
            {stories.map((s, i) => (
              <Button
                key={s.id}
                id={`home-tab-${s.id}`}
                variant="ghost"
                role="tab"
                aria-selected={selected === i}
                aria-controls="home-product-panel"
                tabIndex={selected === i ? 0 : -1}
                onClick={() => setSelected(i)}
                onKeyDown={(e) => {
                  const next =
                    e.key === "ArrowRight"
                      ? (i + 1) % stories.length
                      : e.key === "ArrowLeft"
                        ? (i + stories.length - 1) % stories.length
                        : e.key === "Home"
                          ? 0
                          : e.key === "End"
                            ? stories.length - 1
                            : null;
                  if (next === null) return;
                  e.preventDefault();
                  setSelected(next);
                  document.getElementById(`home-tab-${stories[next]?.id}`)?.focus();
                }}
              >
                <img src={s.logo} alt="" width={48} height={48} />
                <span>
                  <strong>{s.name}</strong>
                  <small className="home-expansion">{s.expansion}</small>
                </span>
                <ArrowUpRight size={18} />
              </Button>
            ))}
          </div>
          <div
            className={`home-product-panel home-product-${story.id}`}
            id="home-product-panel"
            role="tabpanel"
            aria-labelledby={`home-tab-${story.id}`}
            tabIndex={0}
          >
            <div className="home-product-story">
              <p className="eyebrow">{story.team}</p>
              <p className="home-product-expansion">
                <strong>{story.name}</strong> stands for {story.expansion}.
              </p>
              <h3>{story.problem}</h3>
              <p>{story.pain}</p>
              <p className="home-payoff">{story.payoff}</p>
              <ul>
                {story.points.map((p) => (
                  <li key={p}>
                    <Check size={15} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <Button asChild>
                <Link to={story.to} params={{ slug: story.slug }}>
                  Explore {story.name}
                  <ArrowRight size={16} />
                </Link>
              </Button>
            </div>
            <figure className="home-product-preview">
              <div className="home-preview-heading">
                <span className="live-dot" />
                <span>
                  {story.name} / {story.id === "pulse" ? "The control room" : "Inside the console"}
                </span>
              </div>
              <Link
                to={story.to}
                params={{ slug: story.slug }}
                aria-label={`See ${story.name} in detail`}
              >
                <img src={story.image} alt={story.alt} width={1900} height={1070} loading="lazy" />
              </Link>
              <figcaption>{story.caption}</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="home-library home-band" aria-labelledby="home-library-title">
        <div className="home-inner home-library-layout">
          <img
            src={library.url}
            alt="Shared RIVER and RUNI puppy carrying a cube"
            width={180}
            height={180}
            loading="lazy"
          />
          <div>
            <p className="eyebrow">Libraries / open source</p>
            <h2 id="home-library-title">For the people building underneath.</h2>
            <p>
              RIVER is our Arch Linux operating system, available through its installer. RUNI brings
              small Go packages for data and AI. An open-source foundation for the people who want
              to inspect, adapt and build.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link to="/libraries">
              Explore Libraries
              <Code2 size={18} />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}

export function HomePrinciples() {
  return (
    <div className="home-principles" data-motion="reveal">
      {[
        {
          icon: LockKeyhole,
          title: "Your infrastructure",
          body: "Run on your servers, your cloud account or the Runink hosting your plan names.",
        },
        {
          icon: Eye,
          title: "Evidence, not a black box",
          body: "Review the records and the reason behind a finding. Know when an answer cannot be checked.",
        },
        {
          icon: UserCheck,
          title: "An accountable decision",
          body: "A named person approves, or a limit you set in advance. The next move has an owner.",
        },
      ].map((p) => (
        <article key={p.title}>
          <p.icon size={24} />
          <h3>{p.title}</h3>
          <p>{p.body}</p>
        </article>
      ))}
    </div>
  );
}

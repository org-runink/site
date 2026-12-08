import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Globe2, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Scene } from "@/components/Scene";
import { CycleSteps } from "@/components/CycleSteps";
import type { Product } from "@/components/runink-products";
import logo from "@/assets/runink-logo.png.asset.json";
import { useFaceEntry } from "@/components/face/FaceEntry";
import { useTideEntry } from "@/components/tide/TideEntry";
import { useSceneEntry } from "@/components/entry/SceneEntry";
import { HomeStories, HomePrinciples } from "@/components/home/HomeStories";
import { HomeAssistants } from "@/components/home/HomeAssistants";
import { useHomeMotion } from "@/motion/useHomeMotion";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Runink — Sovereign intelligence, in motion" },
      {
        name: "description",
        content:
          "Runink connects freight claims, infrastructure intelligence and marketing with evidence-led, accountable decisions. Explore FACE, TIDDE, PULSE and Libraries.",
      },
      { property: "og:title", content: "Runink — Sovereign intelligence, in motion" },
      {
        property: "og:description",
        content:
          "Freight disputes, infrastructure questions and unanswered leads: explore FACE, TIDDE, PULSE and open-source Libraries.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://runink.org/" },
    ],
    links: [{ rel: "canonical", href: "https://runink.org/" }],
  }),
  component: Index,
});

function Brand() {
  return (
    <a href="#ecosystem" className="wordmark" aria-label="Runink, home">
      <img className="brand-mark" src={logo.url} alt="" width={40} height={40} />
      Runink<span className="accent-dot">.</span>
    </a>
  );
}

function Index() {
  const [contact, setContact] = useState<string | null>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contact) return;
    const previous = document.activeElement;
    contactRef.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setContact(null);
      if (e.key === "Tab") {
        const buttons = contactRef.current?.querySelectorAll<HTMLButtonElement>("button");
        if (!buttons?.length) return;
        const first = buttons[0],
          last = buttons[buttons.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [contact]);

  useHomeMotion();
  const navigate = useNavigate();
  const { enter } = useFaceEntry();
  const { enter: enterTide } = useTideEntry();
  const { enter: enterScene, prime } = useSceneEntry();
  const demo = () => {
    navigate({ to: "/contact", search: {} });
  };

  // Commercial products open their page; the libraries share one page.
  const productAction = (p: Product) => {
    if (p.id === "face") enter();
    else if (p.id === "tide") enterTide();
    else enterScene(p.id);
  };

  return (
    <>
      <Scene active={null} onOpen={productAction} onPreview={(p) => prime(p.id)} />

      <HomeAssistants />
      <div className="page home-page">
        <header className="site-header">
          <Brand />
          <nav className="header-nav" aria-label="Main navigation">
            <a href="#ecosystem">The ecosystem</a>
            <a href="#products">Products</a>
            <a href="#how-it-works">How it works</a>
            <a href="#approach">Our approach</a>
            <Link to="/lore">Lore</Link>
          </nav>
          <div className="header-actions">
            <span className="language">
              <Globe2 size={13} />
              EN
            </span>
            <Button onClick={demo}>
              Request a demo
              <ArrowUpRight size={14} />
            </Button>
          </div>
        </header>

        <main>
          <section className="hero" id="ecosystem">
            <div className="hero-copy">
              <span className="sovereign-label">
                <span className="live-dot" />
                Sovereign AI. Real-world decisions.
              </span>
              <h1>
                Runink.
                <br />
                <em>Every mile tells a story.</em>
              </h1>
              <p>
                A shipment at risk. A system under pressure. A lead waiting for a reply.
                Turn scattered records into a next step your team can stand behind.
              </p>
              <div className="home-hero-actions">
                <Button asChild data-motion="magnetic" data-sheen><a href="#products">Find your starting point<ArrowDown size={16} /></a></Button>
                <Button variant="outline" data-motion="magnetic" onClick={demo}>Talk to Runink<ArrowUpRight size={16} /></Button>
              </div>
            </div>

            <div className="hero-bottom">
              <span>
                <ShieldCheck size={13} />
                Your data. Your infrastructure. Your decisions.
              </span>
              <div className="scene-key">
                <span>
                  <i className="key-mark" />
                  Available
                </span>
                <span>
                  <i className="key-mark key-open" />
                  Libraries
                </span>
              </div>
              <a href="#how-it-works">
                Where is your work getting stuck?
                <ArrowDown size={13} />
              </a>
            </div>
          </section>

          <HomeStories />

          <CycleSteps />

          <section className="approach-section linked-section" id="connected">
            <div className="approach-inner">
              <p className="eyebrow">Connected by design</p>
              <h2>Use one product, or link them together</h2>
              <p className="approach-copy">
                Each product works on its own. Linked together, they share the same loop: FACE
                pairs with TIDDE and PULSE, TIDDE pairs with RIVER and RUNI, and PULSE pairs with
                TIDDE. Start with the problem in front of you—not a full ecosystem rollout.
              </p>
            </div>
          </section>

          <section className="approach-section" id="approach">
            <div className="approach-inner">
              <p className="eyebrow">Our approach</p>
              <h2>Built to stay yours</h2>
              <p className="approach-copy">
                The work can be autonomous. Accountability should never be anonymous.
                Keep the evidence visible, the boundaries explicit and the decision with the people responsible.
              </p>
              <HomePrinciples />
            </div>
          </section>

          <section className="demo-section">
            <div className="demo-inner">
              <p className="eyebrow">Start with the work, not the software</p>
              <h2>Bring us the problem<br />that keeps coming back.</h2>
              <p>
                The disputed charge. The recurring incident. The campaign that never gets out.
                Tell us where your team gets stuck. Let’s look at the right starting point together.
              </p>
              <Button size="lg" data-motion="magnetic" data-sheen onClick={demo}>
                Request a demo
                <ArrowUpRight size={16} />
              </Button>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <Brand />
          <span className="footer-tagline">Every mile tells a story.</span>
          <nav className="home-footer-links" aria-label="Footer navigation">
            <Link to="/libraries">Libraries</Link><Link to="/lore">Lore</Link><Link to="/team">Team</Link><Link to="/contact">Contact</Link><Link to="/privacy">Privacy</Link><Link to="/legal">Legal</Link>
          </nav>
          <span className="footer-note">© 2026 Runink · Built to stay sovereign.</span>
        </footer>
      </div>

      {contact && (
        <div className="contact-overlay" onClick={() => setContact(null)}>
          <div
            ref={contactRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-title"
            className="contact-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="popup-heading">
              <span className="eyebrow">RUNINK</span>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close"
                onClick={() => setContact(null)}
              >
                <X />
              </Button>
            </div>
            <h2 id="contact-title">{contact}</h2>
            <p>The contact link will be available shortly. Nothing has been sent.</p>
            <Button onClick={() => setContact(null)}>Back to the ecosystem</Button>
          </div>
        </div>
      )}
    </>
  );
}

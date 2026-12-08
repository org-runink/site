import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, type PointerEvent } from "react";
import { ProductConsole } from "@/components/ProductConsole";
import { FaceLanding } from "@/components/face/FaceLanding";
import { TiddeLanding } from "@/components/tidde/TiddeLanding";
import { TideTerminal } from "@/components/tide/TideTerminal";
import { PulseControlRoom } from "@/components/pulse/PulseControlRoom";
import { PulseLanding } from "@/components/pulse/PulseLanding";
import { SubPage } from "@/components/SiteChrome";
import { productPages } from "@/data/site";

const TIDDE_TITLE = "Runink TIDDE · The pager goes off at 2 a.m.";
const TIDDE_DESC = "Runink TIDDE traces what changed, drafts the fix and the reason, and waits for a named person to approve.";
const PULSE_TITLE = "Runink PULSE · The lead wrote at 6 p.m. on Friday";
const PULSE_DESC = "Runink PULSE notices over the weekend, drafts the replies and the week ahead, and puts them in front of a person to approve.";
const FACE_DESC = "Runink FACE reads the records you already keep, finds what you are owed, drafts the claim, and puts it in front of a person while the window is still open.";

export const Route = createFileRoute("/products/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const slug = params.slug === "tidde" ? "tide" : params.slug;
    const product = productPages.find((p) => p.slug === slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Product not found — RUNINK" }, { name: "robots", content: "noindex" }] };
    const p = loaderData.product;
    const title = p.slug === "face" ? "Runink FACE · Every shipment starts a clock" : p.slug === "tide" ? TIDDE_TITLE : p.slug === "pulse" ? PULSE_TITLE : p.seoTitle;
    const description = p.slug === "face" ? FACE_DESC : p.slug === "tide" ? TIDDE_DESC : p.slug === "pulse" ? PULSE_DESC : p.seoDescription;
    // /products/tidde is an alias of /products/tide; both point search engines at one URL.
    const url = `https://runink.org/products/${p.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        ...(p.logo?.startsWith("https://") ? [
          { property: "og:image", content: p.logo },
          { name: "twitter:image", content: p.logo },
        ] : []),
      ],
      links: [
        { rel: "canonical", href: url },
        ...(p.slug === "face" ? [{ rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" }] : []),
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product: p } = Route.useLoaderData();
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const els = root.current?.querySelectorAll(".reveal") ?? [];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [p.slug]);
  const spot = (e: PointerEvent<HTMLDivElement>) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>(".spot");
    if (!t) return;
    const r = t.getBoundingClientRect();
    t.style.setProperty("--mx", `${e.clientX - r.left}px`);
    t.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  if (p.slug === "face") return <FaceLanding />;
  if (p.slug === "tide") return <TiddeLanding />;
  if (p.slug === "pulse") return <PulseLanding />;
  const tide = (p.slug as string) === "tide";
  const pulse = p.slug === "pulse";
  const heroId = tide ? "tide-h1" : pulse ? "pulse-h1" : undefined;
  return (
    <div className={tide ? "tide-page" : pulse ? "pulse-page" : undefined}>
      {tide ? <><div className="tide-stage"><TideTerminal /></div><div className="tide-page-bg" /></> : null}
      {pulse ? <><div className="pulse-stage"><PulseControlRoom /></div><div className="pulse-page-bg" /></> : null}
      <SubPage>
      <div ref={root} onPointerMove={spot}>
      <>
      <section className="sub-hero product-hero spot">
        <div className="product-logo">
          {p.logo ? <img src={p.logo} alt={`${p.name} logo`} width={120} height={120} /> : <span>[LOGO: {p.name}]</span>}
        </div>
        <p className="eyebrow">{p.expansion}</p>
        <h1 id={heroId} tabIndex={heroId ? -1 : undefined}>{p.name}</h1>
        <p className="sub-lead">{p.promise}</p>
        <p className="sub-copy">{p.subtitle[0]}<br />{p.subtitle[1]}</p>
        <div className="sub-actions">
          <Link to="/contact" search={{ product: p.slug }} className="sub-btn">
            Request a demo <ArrowUpRight size={14} />
          </Link>
          {p.secondary ? (
            <a href={p.secondary.href} className="sub-btn sub-btn-ghost" target="_blank" rel="noreferrer">
              {p.secondary.label}
            </a>
          ) : (
            <span className="sub-btn sub-btn-ghost" aria-disabled="true">[TO COMPLETE: documentation link]</span>
          )}
        </div>
      </section>
      <section className="sub-section reveal">
        <p className="eyebrow">Product console</p>
        <h2>{p.name} at work</h2>
        <ProductConsole config={p.console} name={p.name} />
      </section>
      </>
      <section className="sub-section reveal">
        <p className="eyebrow">The challenge</p>
        <p className="sub-statement">{p.challenge}</p>
      </section>
      <section className="sub-section reveal">
        <p className="eyebrow">Benefits</p>
        <h2>What it takes off the desk</h2>
        <div className="sub-grid">
          {p.benefits.map((b) => (
            <article className="cycle-card" key={b.title}><h3>{b.title}</h3><p>{b.body}</p></article>
          ))}
        </div>
      </section>
      <section className="sub-section reveal">
        <p className="eyebrow">How it works</p>
        <h2>Three steps</h2>
        <div className="sub-grid">
          {p.steps.map((s, i) => (
            <article className="cycle-card" key={s.title}>
              <span className="cycle-n">0{i + 1}</span><h3>{s.title}</h3><p>{s.body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="sub-section sub-cta reveal">
        <h2>See {p.name} on your own records</h2>
        <div className="sub-actions">
          <Link to="/contact" search={{ product: p.slug }} className="sub-btn">Request a demo <ArrowUpRight size={14} /></Link>
          <Link to="/team" className="sub-btn sub-btn-ghost">Talk to the team</Link>
        </div>
      </section>
      </div>
    </SubPage></div>
  );
}

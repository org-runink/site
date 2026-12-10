import { createFileRoute, Link } from "@tanstack/react-router";
import { SubPage } from "@/components/SiteChrome";
import { RuninkLauncher } from "@/components/assistant/RuninkChatbot";
import { partners, team } from "@/data/site";
import daniel from "@/assets/daniel-paes.png.asset.json";
import wissam from "@/assets/wissam-farag.png.asset.json";
import meryem from "@/assets/meryem-tenhim.png.asset.json";

const photos = { "daniel-paes": daniel.url, "wissam-farag": wissam.url, "meryem-tenhim": meryem.url };

export const Route = createFileRoute("/team")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Team and partners — RUNINK" },
      { name: "description", content: "RUNINK is founder-led. Meet the person who designed the platform, and our partners." },
      { property: "og:title", content: "Team and partners — RUNINK" },
      { property: "og:description", content: "The team and partners behind RUNINK." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://runink.org/team" },
    ],
    links: [{ rel: "canonical", href: "https://runink.org/team" }],
  }),
  component: Team,
});

function Team() {
  return (
    <>
    <SubPage>
      <section className="sub-hero">
        <p className="eyebrow">Who you would be working with</p>
        <h1>The people behind RUNINK</h1>
        <p className="sub-lead">RUNINK is founder-led. The person in the first meeting designed what is being discussed.</p>
      </section>
      <section className="sub-section">
        <div className="org">
          <div className="org-hub">
            <span className="org-badge"><span className="org-badge-dot" aria-hidden="true" />Twin agent · Team online</span>
          </div>
          <svg className="org-lines" viewBox="0 0 900 70" preserveAspectRatio="none" aria-hidden="true">
            <path d="M450 0 Q450 30 150 70 M450 0 V70 M450 0 Q450 30 750 70" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="3 8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="org-grid">
            {team.map((m) => (
              <article className="org-card" key={m.name}>
                <img src={photos[m.photo]} alt={m.name} width={132} height={132} loading="lazy" />
                <h2>{m.name}</h2>
                <span className="org-role">{m.role}</span>
                <div className="org-about">
                  <p className="org-about-label">About</p>
                  {m.about.map((para) => <p className="org-about-text" key={para}>{para}</p>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="sub-section">
        <p className="eyebrow">Partners</p>
        {partners.length > 0 && <div className="sub-grid sub-grid-3">
          {partners.map((p) => (
            <div className="cycle-card partner" key={p.name}>
              <img src={p.logo} alt={`${p.name} logo`} width={167} height={112} loading="lazy" />
            </div>
          ))}
        </div>}
        <div className="sub-actions"><Link to="/contact" search={{ intent: "partnership" }} className="sub-btn">Become a partner</Link></div>
      </section>
    </SubPage>
    <RuninkLauncher />
    </>
  );
}

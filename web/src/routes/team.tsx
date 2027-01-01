import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Cloud,
  Code2,
  Layers,
  Server,
  ShieldCheck,
  Snowflake,
  Wrench,
} from "lucide-react";
import { SubPage } from "@/components/SiteChrome";
import { partners, team } from "@/data/site";
import { publicAsset } from "@/lib/assets";
import danielPaes from "@/assets/daniel-paes.png.asset.json";
import wissamFarag from "@/assets/wissam-farag.png.asset.json";
import { imageMissing } from "@/images";

/**
 * The founders' own photographs, by the `photo` stem their entry in site.ts
 * carries. A face is only shown when the file is in this build; if it is not,
 * the card falls back to the initials tile it had before, rather than to a
 * broken image.
 */
const PORTRAITS = { "daniel-paes": danielPaes, "wissam-farag": wissamFarag } as const;

function portraitOf(photo: string): string | null {
  const descriptor = PORTRAITS[photo as keyof typeof PORTRAITS];
  if (!descriptor || imageMissing(descriptor)) return null;
  return descriptor.url;
}

export const Route = createFileRoute("/team")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Team and partners — RUNINK" },
      {
        name: "description",
        content: "RUNINK is founder-led. Meet Daniel Paes, Wissam Farag, and our four partners.",
      },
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

const PARTNER_META: Record<
  string,
  { category: string; desc: string; icon: "cloud" | "server" | "snow" | "layers" }
> = {
  "Google Cloud": {
    category: "Cloud",
    desc: "Deploy inside your own GCP project and VPC.",
    icon: "cloud",
  },
  "Amazon Web Services": {
    category: "Cloud",
    desc: "Runs inside your own AWS account, on your own storage.",
    icon: "server",
  },
  Snowflake: {
    category: "Data",
    desc: "Connect directly to your warehouse tables without moving data out.",
    icon: "snow",
  },
  Databricks: {
    category: "Data",
    desc: "Read Delta tables and run checks right next to your lakehouse.",
    icon: "layers",
  },
};

function Team() {
  return (
    <SubPage crumb="Team & Partners" badge="About Us" badgeTone="olive">
      {/* Hero */}
      <section className="relative border-b border-hair grid-backdrop overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-olive/20 via-transparent to-ground pointer-events-none" />
        <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-olive border border-olive-bright/25 font-mono text-xs text-ink mb-5">
              <span className="w-2 h-2 rounded-full bg-olive-bright" />
              Who you would be working with
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink tracking-tight leading-tight">
              The people behind RUNINK
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
              RUNINK is founder-led. The person in the first meeting designed what is being
              discussed.
            </p>
          </div>
        </div>
      </section>

      {/* Org Hub + 2-Column Founders Grid */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 border-b border-hair bg-surface/35">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col items-center">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-olive border border-olive-bright/30 shadow-lg font-mono text-xs text-ink">
              <span className="w-2 h-2 rounded-full bg-amber-bright animate-pulse" />
              <span>Twin agent · Team online</span>
            </div>

            <svg
              className="hidden md:block w-full max-w-[760px] h-14 text-olive-bright/60"
              viewBox="0 0 760 56"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M380 0 Q380 28 180 56 M380 0 Q380 28 580 56"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="4 7"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <div className="md:hidden w-px h-8 border-l-2 border-dashed border-olive-bright/60" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {team.map((member, idx) => (
              <article
                key={member.name}
                className="rounded-2xl bg-surface border border-hair hover:border-olive-bright/60 transition-colors p-6 sm:p-8 flex flex-col gap-5 relative overflow-hidden"
              >
                <span
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${
                    idx === 0 ? "from-amber via-copper to-olive" : "from-olive via-amber to-copper"
                  }`}
                />

                <div className="flex items-center gap-4">
                  {portraitOf(member.photo) ? (
                    <img
                      src={portraitOf(member.photo)!}
                      alt={`${member.name}, ${member.role}`}
                      width={80}
                      height={80}
                      loading="lazy"
                      decoding="async"
                      className="w-20 h-20 rounded-2xl object-cover border border-olive-bright/30 shrink-0 shadow-inner bg-olive"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-2xl bg-olive border border-olive-bright/30 flex items-center justify-center shrink-0 shadow-inner">
                      <span className="font-display font-bold text-2xl text-ink tracking-tight">
                        {member.initials}
                      </span>
                    </div>
                  )}
                  <div>
                    <h2 className="font-display font-bold text-xl sm:text-2xl text-ink">
                      {member.name}
                    </h2>
                    <span className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded-full bg-olive/65 border border-olive-bright/25 font-mono text-xs text-ink">
                      {member.role}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-hair space-y-3">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-amber-bright">
                    About
                  </div>
                  {member.about.map((para) => (
                    <p key={para} className="text-sm text-ink-muted leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>

                <div className="mt-auto pt-4 border-t border-hair flex flex-wrap items-center gap-2">
                  {member.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-ground border border-hair font-mono text-[11px] text-ink-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Founder-led Principles */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 border-b border-hair">
        <div className="max-w-[1360px] mx-auto">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-olive-bright mb-2">
              How we work
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
              Built by the people you meet
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl bg-surface border border-hair p-6">
              <div className="w-9 h-9 rounded-lg bg-olive border border-olive-bright/25 flex items-center justify-center text-ink mb-4">
                <Wrench size={18} aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-lg text-ink mb-2">Direct engineering</h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                No layers of account managers between your team and the people who wrote the system.
              </p>
            </div>

            <div className="rounded-2xl bg-surface border border-hair p-6">
              <div className="w-9 h-9 rounded-lg bg-amber/65 border border-amber-bright/40 flex items-center justify-center text-amber-bright mb-4">
                <ShieldCheck size={18} aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-lg text-ink mb-2">
                Built for regulated work
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                Every tool runs inside your cloud, on your own machines, or air-gapped—with a named
                person approving every action.
              </p>
            </div>

            <div className="rounded-2xl bg-surface border border-hair p-6">
              <div className="w-9 h-9 rounded-lg bg-olive border border-olive-bright/25 flex items-center justify-center text-ink mb-4">
                <Code2 size={18} aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-lg text-ink mb-2">Open foundations</h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                Core storage, desktop, and runtime libraries are published openly under Apache-2.0
                and MIT licenses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-surface/40">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-olive-bright mb-2">
                Partners
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
                Where RUNINK runs
              </h2>
            </div>
            <Link
              to="/contact"
              search={{ intent: "partnership" }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-olive hover:bg-olive/90 border border-olive-bright/30 text-ink font-semibold text-sm transition-colors self-start sm:self-auto"
            >
              <span>Become a partner</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {partners.map((partner) => {
              const meta = PARTNER_META[partner.name];
              return (
                <div
                  key={partner.name}
                  className="rounded-2xl bg-surface border border-hair p-6 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`h-10 px-2.5 rounded-xl flex items-center justify-center ${
                        partner.onLight ? "bg-white" : "bg-ground border border-hair"
                      }`}
                    >
                      <img
                        src={publicAsset(partner.logo)}
                        alt={`${partner.name} logo`}
                        className="h-6 w-auto object-contain"
                      />
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-olive/65 border border-olive-bright/25 font-mono text-[10px] text-ink shrink-0">
                      {meta?.category ?? "Partner"}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      {meta?.icon === "cloud" && (
                        <Cloud
                          size={15}
                          className="text-amber-bright shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      {meta?.icon === "server" && (
                        <Server
                          size={15}
                          className="text-amber-bright shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      {meta?.icon === "snow" && (
                        <Snowflake
                          size={15}
                          className="text-olive-bright shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      {meta?.icon === "layers" && (
                        <Layers size={15} className="text-copper shrink-0" aria-hidden="true" />
                      )}
                      <h3 className="font-display font-bold text-lg text-ink">{partner.name}</h3>
                    </div>
                    {meta?.desc && (
                      <p className="text-xs text-ink-muted mt-1 leading-relaxed">{meta.desc}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-6 text-xs text-ink-muted">
            Google Cloud, Amazon Web Services, Snowflake and Databricks are trademarks of their
            respective owners.
          </p>
        </div>
      </section>
    </SubPage>
  );
}

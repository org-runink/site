import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, ChevronDown, Tag } from "lucide-react";
import { SubPage } from "@/components/SiteChrome";
import { comparison, extras, faq, included, offers, pricingNote } from "@/data/pricing";

export const Route = createFileRoute("/pricing")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "FACE pricing — RUNINK" },
      {
        name: "description",
        content:
          "Runink FACE is priced per seat from $75 a month, by where it runs. Free 14-day trial, success fee only on money recovered.",
      },
      { property: "og:title", content: "FACE pricing — RUNINK" },
      {
        property: "og:description",
        content:
          "Per-seat pricing from $75 a month, a free 14-day trial and a 20% success fee on funds recovered.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://runink.org/pricing" },
    ],
    links: [{ rel: "canonical", href: "https://runink.org/pricing" }],
  }),
  component: Pricing,
});

const MONTHLY_PRICES: Record<string, string> = {
  "In your cloud": "$86",
  "Managed by Runink": "$104",
  "On your premises": "$110",
  "Air-gapped": "$110",
};

const PLAN_BADGES: Record<string, string> = {
  "In your cloud": "Most common",
  "Managed by Runink": "We run it",
  "On your premises": "Self-hosted",
  "Air-gapped": "Offline",
};

function Pricing() {
  const [billing, setBilling] = useState<"yearly" | "monthly">("yearly");

  return (
    <SubPage
      crumb="Pricing"
      badge="FACE Pricing"
      badgeTone="olive"
      ctaLabel="Request a quote"
      ctaSearch={{ product: "face", intent: "quote" }}
    >
      {/* Hero */}
      <section className="relative border-b border-hair grid-backdrop overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-olive/20 via-transparent to-ground pointer-events-none" />
        <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-olive border border-olive-bright/25 font-mono text-xs text-ink mb-5">
                <span className="w-2 h-2 rounded-full bg-olive-bright" />
                Runink FACE pricing
              </div>
              <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink tracking-tight leading-tight">
                Per seat, by where it runs
              </h1>
              <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
                {pricingNote}
              </p>
            </div>

            <div
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-surface border border-hair self-start lg:self-auto"
              role="group"
              aria-label="Billing cycle"
            >
              <button
                type="button"
                aria-pressed={billing === "yearly"}
                onClick={() => setBilling("yearly")}
                className={`px-3.5 py-2 rounded-lg font-semibold text-xs transition-colors cursor-pointer ${
                  billing === "yearly"
                    ? "bg-olive text-ink border border-olive-bright/25"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                Yearly (save ~13%)
              </button>
              <button
                type="button"
                aria-pressed={billing === "monthly"}
                onClick={() => setBilling("monthly")}
                className={`px-3.5 py-2 rounded-lg font-semibold text-xs transition-colors cursor-pointer ${
                  billing === "monthly"
                    ? "bg-olive text-ink border border-olive-bright/25"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                Month to month
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Deployment Tier Cards */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 border-b border-hair bg-surface/35">
        <div className="max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {offers.map((offer, i) => {
              const isPrimary = i === 0;
              const price =
                billing === "yearly" ? offer.price : (MONTHLY_PRICES[offer.name] ?? offer.price);
              const subText =
                billing === "yearly"
                  ? `Billed yearly · ${offer.monthly}`
                  : offer.monthly === "Yearly only"
                    ? "Yearly only"
                    : `Month to month · ${offer.price} billed yearly`;
              return (
                <article
                  key={offer.name}
                  className={`rounded-2xl bg-surface border p-6 flex flex-col justify-between gap-6 relative overflow-hidden ${
                    isPrimary
                      ? "border-olive-bright/60"
                      : "border-hair hover:border-olive-bright/30 transition-colors"
                  }`}
                >
                  {isPrimary && (
                    <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-olive via-amber to-olive" />
                  )}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h2 className="font-display font-bold text-xl text-ink">{offer.name}</h2>
                      <span
                        className={`px-2 py-0.5 rounded-full border font-mono text-[10px] shrink-0 ${
                          isPrimary || i === 3
                            ? "bg-olive border-olive-bright/25 text-ink"
                            : "bg-surface-elevated border-hair text-ink-muted"
                        }`}
                      >
                        {PLAN_BADGES[offer.name] ?? "Plan"}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className={`font-display font-bold text-4xl tabular-nums ${
                          isPrimary ? "text-amber-bright" : "text-ink"
                        }`}
                      >
                        {price}
                      </span>
                      <span className="text-xs text-ink-muted">/ seat / month</span>
                    </div>
                    <p
                      className={`font-mono text-[11px] mt-1 ${
                        isPrimary || i === 1 ? "text-olive-bright" : "text-ink-muted"
                      }`}
                    >
                      {subText}
                    </p>
                    <p className="mt-4 text-sm text-ink-muted leading-relaxed">{offer.summary}</p>
                  </div>

                  <Link
                    to="/contact"
                    search={{ product: "face", intent: "quote" }}
                    className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border font-semibold text-sm transition-colors ${
                      isPrimary
                        ? "bg-amber hover:bg-amber-deep text-ink border-amber-bright/40"
                        : "bg-olive hover:bg-olive/90 text-ink border-olive-bright/25"
                    }`}
                  >
                    <span>Request a quote</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="mt-6 px-4 py-3 rounded-xl bg-olive/40 border border-olive-bright/25 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-ink">
              <Tag size={16} className="text-olive-bright shrink-0" aria-hidden="true" />
              <span>
                A three-year term takes <strong>10% off</strong> the seat price across all
                deployment options.
              </span>
            </div>
            <span className="font-mono text-xs text-olive-bright">One user is one seat</span>
          </div>
        </div>
      </section>

      {/* Included in every seat */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 border-b border-hair">
        <div className="max-w-[1360px] mx-auto">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-olive-bright mb-2">
              No surprises
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
              Included in every seat
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {included.map((item) => (
              <div
                key={item}
                className="px-5 py-4 rounded-xl bg-surface border border-hair flex items-center gap-3"
              >
                <span className="w-8 h-8 rounded-lg bg-olive border border-olive-bright/25 flex items-center justify-center text-ink shrink-0">
                  <Check size={16} aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-ink">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trial, success fee and services */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 border-b border-hair bg-surface/35">
        <div className="max-w-[1360px] mx-auto">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-olive-bright mb-2">
              Getting started
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
              Trial, success fee and services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {extras.map((ex, i) => (
              <article
                key={ex.title}
                className="rounded-2xl bg-surface border border-hair p-6 flex flex-col gap-3"
              >
                <h3 className="font-display font-bold text-lg text-ink">{ex.title}</h3>
                <p
                  className={`font-display font-bold text-2xl ${
                    i < 2 ? "text-amber-bright" : i === 3 ? "text-olive-bright" : "text-ink"
                  }`}
                >
                  {ex.price}
                </p>
                <p className="text-sm text-ink-muted leading-relaxed">{ex.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 border-b border-hair">
        <div className="max-w-[1360px] mx-auto">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-olive-bright mb-2">
              Side by side
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">Comparison</h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-hair bg-surface">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-hair bg-surface-elevated">
                  <th
                    scope="col"
                    className="py-4 px-5 font-mono text-xs uppercase tracking-wider text-ink-muted"
                  >
                    Plan
                  </th>
                  {offers.map((o, i) => (
                    <th
                      scope="col"
                      key={o.name}
                      className={`py-4 px-5 font-display font-bold text-sm ${
                        i === 0 ? "text-amber-bright" : "text-ink"
                      }`}
                    >
                      {o.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-hair text-sm">
                {comparison.rows.map((row, i) => (
                  <tr key={row}>
                    <th scope="row" className="py-3.5 px-5 font-medium text-ink">
                      {row}
                    </th>
                    {(comparison.values[i] ?? []).map((val, j) => (
                      <td
                        key={`${row}-${j}`}
                        className={`py-3.5 px-5 ${
                          i < 2 ? "font-mono" : ""
                        } ${j === 0 && i === 0 ? "font-semibold text-amber-bright" : "text-ink-muted"}`}
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-surface/40">
        <div className="max-w-[1360px] mx-auto">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-olive-bright mb-2">
              Questions
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
              Common pricing questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faq.map((item, i) => (
              <details
                key={item.q}
                open={i < 2}
                className={`group rounded-2xl bg-surface border border-hair p-5 ${
                  i === faq.length - 1 && faq.length % 2 === 1 ? "md:col-span-2" : ""
                }`}
              >
                <summary className="font-display font-bold text-base text-ink cursor-pointer flex items-center justify-between gap-3 list-none">
                  <span>{item.q}</span>
                  <ChevronDown
                    size={18}
                    className="text-olive-bright shrink-0 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm text-ink-muted leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </SubPage>
  );
}

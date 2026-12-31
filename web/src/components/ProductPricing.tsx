import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PRODUCT_PRICING } from "@/data/product-pricing";
import type { RoomId } from "@/data/rooms";

/**
 * What one tool costs, on its own product page.
 *
 * A reader who has just read what a tool does asks the price next, and until
 * now only FACE answered, on /pricing. The figures live in
 * `data/product-pricing.ts`; this file only lays them out. A room with no
 * published price (River, RUNI, BARN) renders nothing rather than an empty band.
 */
export function ProductPricing({ room, accent }: { room: RoomId; accent: "amber" | "olive" }) {
  const set = PRODUCT_PRICING[room];
  if (!set) return null;

  const label = accent === "olive" ? "text-olive-bright" : "text-amber-bright";

  return (
    <section id="price" className="border-b border-hair bg-ground">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-14">
        <p className={`font-mono text-xs uppercase tracking-widest mb-2 ${label}`}>What it costs</p>
        <p className="text-base text-ink-muted leading-relaxed max-w-[70ch]">{set.intro}</p>

        <ul
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5 md:[grid-template-columns:repeat(var(--plans),minmax(0,1fr))]"
          style={{ "--plans": set.plans.length } as CSSProperties}
        >
          {set.plans.map((plan) => (
            <li
              key={plan.name}
              className="flex flex-col gap-3 rounded-2xl bg-surface border border-hair p-6"
            >
              <h3 className="font-display font-bold text-lg text-ink">{plan.name}</h3>
              <p className="flex items-baseline gap-2">
                <span className="font-display font-bold text-3xl text-ink">{plan.price}</span>
                <span className="text-sm text-ink-muted">{plan.unit}</span>
              </p>
              {plan.alt ? <p className="font-mono text-xs text-ink-muted">{plan.alt}</p> : null}
              <p className="text-sm text-ink-muted leading-relaxed">{plan.summary}</p>
            </li>
          ))}
        </ul>

        {set.extras ? (
          <ul className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
            {set.extras.map((x) => (
              <li key={x.title} className="rounded-2xl bg-surface/60 border border-hair p-5">
                <p className="font-display font-bold text-base text-ink">{x.title}</p>
                <p className={`mt-1 font-mono text-sm ${label}`}>{x.price}</p>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">{x.body}</p>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
          <p className="font-mono text-xs text-ink-muted">{set.note}</p>
          {set.moreHref && set.moreLabel ? (
            <Link
              to={set.moreHref}
              className={`inline-flex items-center gap-1.5 font-mono text-xs ${label} hover:underline`}
            >
              {set.moreLabel}
              <ArrowRight size={13} />
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

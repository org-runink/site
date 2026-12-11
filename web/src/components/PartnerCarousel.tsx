export type Partner = { name: string; logo: string; onLight?: boolean };

/** Below this many partners a looping carousel has nothing to loop, so the logos sit still. */
export const MIN_CAROUSEL_PARTNERS = 3;

function Logos({ items }: { items: readonly Partner[] }) {
  return (
    <>
      {items.map((p) => (
        <li className={p.onLight ? "partner-logo partner-logo-chip" : "partner-logo"} key={p.name}>
          <img src={p.logo} alt={`${p.name} logo`} height={40} loading="lazy" />
        </li>
      ))}
    </>
  );
}

/**
 * Partner logos as a slow, continuous marquee. Pure CSS: the track holds the list twice and
 * scrolls by half its width. The second copy is aria-hidden and has no focusable content, so
 * assistive technology and the keyboard see each partner once. Hover and keyboard focus pause
 * it; prefers-reduced-motion shows each logo once, still, in a wrapped row (see styles.css).
 */
export function PartnerCarousel({ partners }: { partners: readonly Partner[] }) {
  if (partners.length === 0) return null;
  const moving = partners.length >= MIN_CAROUSEL_PARTNERS;
  return (
    <div
      className={moving ? "partner-marquee" : "partner-marquee partner-marquee-static"}
      aria-label="Partners"
      role="group"
    >
      <div className="partner-track">
        <ul className="partner-set">
          <Logos items={partners} />
        </ul>
        {moving && (
          <ul className="partner-set partner-set-copy" aria-hidden="true">
            <Logos items={partners} />
          </ul>
        )}
      </div>
    </div>
  );
}

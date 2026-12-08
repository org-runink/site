/**
 * One campaign visual that re-lays itself between landscape and vertical.
 * `--format` (0 = 16:9, 1 = 9:16) drives every element through container
 * units, so the same motif morphs instead of being swapped. No logo inside:
 * the PULSE mark lives once, on the régie's frame band. Purely decorative.
 */
export function PulseCampaign({ className = "" }: { className?: string }) {
  return (
    <div className={`pulse-campaign ${className}`} aria-hidden="true">
      <div className="pc-inner">
        <span className="pc-sun" />
        <span className="pc-bar pc-bar-1" />
        <span className="pc-bar pc-bar-2" />
        <span className="pc-bar pc-bar-3" />
        <span className="pc-pill" />
      </div>
    </div>
  );
}

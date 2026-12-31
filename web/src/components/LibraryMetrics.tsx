import { Check } from "lucide-react";
import { ACCURACY, METHOD, QUALITY, SPEED, STAMPEDE, THIN } from "@/data/library-metrics";

/**
 * The open-source libraries, measured.
 *
 * The figures live in `data/library-metrics.ts`, copied from org-runink/runi;
 * this file only lays them out. Two things it deliberately does:
 *
 *   - It names the library each figure was measured against. "41.9× faster" on
 *     its own is not a claim a reader can check; "41.9× faster than
 *     scipy.stats.pearsonr" is.
 *   - It prints the thin margins in the same table style as the wins, not in
 *     smaller text further down. They are the rows most likely to flip on
 *     someone else's hardware, and hiding them is how a benchmark stops being
 *     evidence and becomes advertising.
 */
function Row({
  operation,
  runi,
  other,
  otherLib,
  factor,
}: {
  operation: string;
  runi: string;
  other: string;
  otherLib: string;
  factor: string;
}) {
  return (
    <tr className="border-t border-hair">
      <td className="py-3 pr-4 text-sm text-ink align-top">{operation}</td>
      <td className="py-3 pr-4 font-mono text-sm text-ink whitespace-nowrap align-top">{runi}</td>
      <td className="py-3 pr-4 align-top">
        <span className="font-mono text-sm text-ink-muted whitespace-nowrap">{other}</span>
        <span className="block text-xs text-ink-muted/80">{otherLib}</span>
      </td>
      <td className="py-3 font-mono text-sm font-bold text-olive-bright whitespace-nowrap align-top text-right">
        {factor}
      </td>
    </tr>
  );
}

function Table({ rows, caption }: { rows: typeof SPEED; caption: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="text-left">
            <th className="pb-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              Operation
            </th>
            <th className="pb-2 font-mono text-[11px] uppercase tracking-widest text-olive-bright">
              RUNI
            </th>
            <th className="pb-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
              Measured against
            </th>
            <th className="pb-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted text-right">
              Faster by
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <Row key={r.operation} {...r} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LibraryMetrics() {
  return (
    <section id="benchmarks" className="border-b border-hair bg-surface/40">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-14">
        <p className="font-mono text-xs uppercase tracking-widest mb-2 text-olive-bright">
          Measured, not asserted
        </p>
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
          Every number here is in the repository, with the code that produced it.
        </h2>
        <p className="mt-3 text-base text-ink-muted leading-relaxed max-w-[70ch]">
          RUNI is Apache-2.0 and public. You can run these benchmarks yourself, change the data, and
          see what happens on your own hardware.
        </p>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {QUALITY.map((q) => (
            <div key={q.label} className="rounded-2xl border border-hair bg-ground p-5">
              <p className="font-display font-bold text-2xl text-olive-bright">{q.figure}</p>
              <p className="mt-1 font-semibold text-sm text-ink">{q.label}</p>
              <p className="mt-2 text-xs text-ink-muted leading-relaxed">{q.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-10">
          <div>
            <h3 className="font-display font-bold text-lg text-ink">
              Against the Python libraries people actually use
            </h3>
            <div className="mt-4">
              <Table rows={SPEED} caption="Operations where RUNI is faster" />
            </div>

            <h3 className="mt-10 font-display font-bold text-lg text-ink">
              And the two it wins by a hair
            </h3>
            <p className="mt-2 text-sm text-ink-muted leading-relaxed max-w-[62ch]">
              These are published in the repository and here for the same reason: they are the rows
              most likely to flip on your hardware, your data, or the next release of the library
              being measured against.
            </p>
            <div className="mt-4">
              <Table rows={THIN} caption="Operations where the margin is thin" />
            </div>
          </div>

          <aside className="flex flex-col gap-6">
            <div className="rounded-2xl border border-hair bg-ground p-6">
              <h3 className="font-display font-bold text-sm text-ink">
                Faster is worthless if the answer is worse
              </h3>
              <p className="mt-2 text-xs text-ink-muted leading-relaxed">
                200 trials, the same series, two different estimators: least squares against exact
                maximum likelihood.
              </p>
              <table className="mt-4 w-full border-collapse">
                <thead>
                  <tr className="text-left">
                    <th className="pb-2 font-mono text-[10px] uppercase tracking-widest text-ink-muted" />
                    <th className="pb-2 font-mono text-[10px] uppercase tracking-widest text-olive-bright text-right">
                      RUNI
                    </th>
                    <th className="pb-2 font-mono text-[10px] uppercase tracking-widest text-ink-muted text-right">
                      statsmodels
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ACCURACY.map((a) => (
                    <tr key={a.label} className="border-t border-hair">
                      <td className="py-2 pr-3 text-xs text-ink">{a.label}</td>
                      <td className="py-2 font-mono text-xs text-ink text-right">{a.runi}</td>
                      <td className="py-2 pl-3 font-mono text-xs text-ink-muted text-right">
                        {a.other}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-2xl border border-hair bg-ground p-6">
              <h3 className="font-display font-bold text-sm text-ink">
                {STAMPEDE.callers} callers want the same uncached answer
              </h3>
              <p className="mt-2 text-xs text-ink-muted leading-relaxed">
                The one comparison here that is not about speed. Both caches return the right
                answer; one of them does the work once.
              </p>
              <div className="mt-4 flex flex-col gap-3">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-xs text-ink">
                    <span className="text-olive-bright font-semibold">runi/memo</span> runs it
                  </span>
                  <span className="font-mono text-lg font-bold text-olive-bright">
                    {STAMPEDE.runiRuns}×
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-xs text-ink-muted">
                    <span className="font-mono">functools.lru_cache</span> runs it
                  </span>
                  <span className="font-mono text-lg font-bold text-ink-muted">
                    {STAMPEDE.otherRuns}×
                  </span>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  A cache hit costs {STAMPEDE.runiHit} against {STAMPEDE.otherHit}. The difference
                  that matters is the one above it: <span className="font-mono">memo</span>{" "}
                  collapses the stampede into a single call, and carries a TTL.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-hair bg-ground p-6">
              <h3 className="font-display font-bold text-sm text-ink">How it was measured</h3>
              <p className="mt-2 text-xs text-ink-muted leading-relaxed">{METHOD}</p>
              <p className="mt-3 flex gap-2 text-xs text-ink-muted leading-relaxed">
                <Check className="shrink-0 mt-0.5 w-4 h-4 text-olive-bright" aria-hidden="true" />
                <span>
                  The repository publishes every row it measures, the narrow wins included.
                </span>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

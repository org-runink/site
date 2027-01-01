import { ArrowUpRight } from "lucide-react";
import type { Library } from "@/data/libraries-catalog";
import { GO_PACKAGES, RUST_CRATES } from "@/data/libraries-catalog";

/**
 * Every library we publish, linking out to where it actually lives.
 *
 * The page used to name five crates out of twenty-one and no Go packages at all, and the one
 * "Explore Libraries" button went to a page of ours about them rather than to the libraries. A
 * reader who wants a library wants its API, its versions and its source, so every card here is a
 * link to pkg.go.dev or crates.io.
 *
 * Forty-one cards is a wall on a phone. Below sm each row becomes a carousel that drifts on its
 * own: the cards are the same cards, the row is duplicated once so the loop has no seam, and the
 * drift stops on hover, on keyboard focus anywhere inside, and for anyone who has asked their
 * system for less motion -- where it turns into an ordinary row you swipe.
 */
function Card({ lib }: { lib: Library }) {
  return (
    <a
      href={lib.url}
      target="_blank"
      rel="noreferrer"
      className="group shrink-0 w-[252px] sm:w-auto rounded-xl bg-surface border border-hair hover:border-amber-bright/40 transition-colors p-4 flex flex-col gap-1.5"
    >
      <span className="flex items-center justify-between gap-2">
        <span className="font-mono text-sm text-ink">{lib.name}</span>
        <span className="flex items-center gap-1.5 shrink-0">
          {lib.version ? (
            <span className="font-mono text-[10px] text-ink-muted">{lib.version}</span>
          ) : null}
          <ArrowUpRight
            size={14}
            aria-hidden="true"
            className="text-ink-muted group-hover:text-amber-bright transition-colors"
          />
        </span>
      </span>
      <span className="text-[12px] leading-snug text-ink-muted line-clamp-3">{lib.summary}</span>
    </a>
  );
}

function Shelf({
  id,
  title,
  note,
  libs,
  install,
}: {
  id: string;
  title: string;
  note: string;
  libs: Library[];
  install: string;
}) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-4">
        <h3 id={id} className="scroll-mt-24 font-display font-bold text-xl text-ink">
          {title} <span className="text-ink-muted font-normal text-base">({libs.length})</span>
        </h3>
        <code className="font-mono text-[11px] text-amber-bright">{install}</code>
      </div>
      <p className="text-sm text-ink-muted mb-5 max-w-[68ch]">{note}</p>

      {/* Phones: a drifting carousel. The track is the list twice so the loop has no seam. */}
      <div className="lib-carousel sm:hidden" aria-labelledby={id}>
        <div className="lib-carousel-track">
          {[...libs, ...libs].map((l, i) => (
            <Card key={`${l.name}-${i}`} lib={l} />
          ))}
        </div>
      </div>

      {/* From sm up there is room to show them all at once. */}
      <div className="hidden sm:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {libs.map((l) => (
          <Card key={l.name} lib={l} />
        ))}
      </div>
    </div>
  );
}

export function LibraryCatalog() {
  return (
    <section id="libraries" className="scroll-mt-20 py-14 sm:py-20 border-t border-hair">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-amber-bright">
          Open source, Apache-2.0
        </p>
        <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-ink">
          Every library we publish, and where it lives
        </h2>
        <p className="mt-3 text-sm sm:text-base text-ink-muted max-w-[70ch]">
          {GO_PACKAGES.length} Go packages and {RUST_CRATES.length} Rust crates. Take the one you
          need; each card goes to its own page on pkg.go.dev or crates.io, where the API, the
          versions and the source are.
        </p>

        <div className="mt-10 flex flex-col gap-12">
          <Shelf
            id="go-packages"
            title="Go packages"
            note="One module. Nothing outside the standard library comes with them, and CI fails the build if a dependency appears."
            libs={GO_PACKAGES}
            install="go get github.com/org-runink/runi"
          />
          <Shelf
            id="rust-crates"
            title="Rust crates"
            note="A separate workspace, published to crates.io one crate at a time. These do use third-party crates where the job needs them."
            libs={RUST_CRATES}
            install="cargo add runi-bm25"
          />
        </div>
      </div>
    </section>
  );
}

import { useRef, useState } from "react";
import { X } from "lucide-react";
import { PRODUCT_SCREENS, type ProductScreen } from "@/data/screens";
import type { RoomId } from "@/data/rooms";

/**
 * The screens of one tool, on its product page.
 *
 * The pictures and their copy already existed for the old per-product landing
 * pages; nothing rendered those pages any more, so the screenshots were absent
 * from the site. This is the one place they are shown now. A room with no set
 * (River, RUNI, LUNA, BARN) renders nothing at all rather than an empty band.
 *
 * Clicking a shot opens it full size in a `<dialog>`, because these are console
 * screens: at grid width you can see the shape of the screen, not read it.
 */
export function ProductScreens({ room, accent }: { room: RoomId; accent: "amber" | "olive" }) {
  const set = PRODUCT_SCREENS[room];
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<ProductScreen | null>(null);

  if (!set || set.items.length === 0) return null;

  const open = (s: ProductScreen) => {
    setActive(s);
    dialog.current?.showModal();
  };

  const label = accent === "olive" ? "text-olive-bright" : "text-amber-bright";

  return (
    <section id="screens" className="border-b border-hair bg-surface/25">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-14">
        <p className={`font-mono text-xs uppercase tracking-widest mb-2 ${label}`}>
          Screens from the console
        </p>
        <p className="text-base text-ink-muted leading-relaxed max-w-[70ch]">{set.intro}</p>

        <ol className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {set.items.map((s, i) => (
            <li
              key={s.label}
              className="flex flex-col rounded-2xl bg-surface border border-hair overflow-hidden"
            >
              <div className="p-5 pb-3">
                <p className={`font-mono text-[11px] uppercase tracking-wider ${label}`}>
                  {String(i + 1).padStart(2, "0")} · {s.label}
                </p>
                <h3 className="mt-1.5 font-display font-bold text-lg text-ink leading-snug">
                  {s.promise}
                </h3>
                {s.pain ? (
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">{s.pain}</p>
                ) : null}
              </div>

              <button
                type="button"
                onClick={() => open(s)}
                aria-label={`Enlarge the ${s.label} screen`}
                className="mx-5 rounded-lg border border-hair bg-ground overflow-hidden cursor-pointer hover:border-amber-bright/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-bright transition-colors"
              >
                <img
                  src={s.src!}
                  alt={s.alt}
                  width={s.w}
                  height={s.h}
                  loading="lazy"
                  decoding="async"
                  className="block w-full h-auto"
                />
              </button>

              <div className="p-5 pt-3 mt-auto">
                <p className="text-sm text-ink-muted leading-relaxed">{s.caption}</p>
                <p className="mt-2 font-mono text-[11px] text-ink-muted/80">{set.demoLabel}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <dialog
        ref={dialog}
        aria-label={active ? `${active.label} screen, enlarged` : "Enlarged screen"}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="backdrop:bg-ground/90 bg-transparent p-0 max-w-[96vw] max-h-[94vh] w-full"
      >
        <div className="relative">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close the enlarged screen"
            className="absolute top-3 right-3 p-2 rounded-lg bg-surface/90 border border-hair text-ink-muted hover:text-ink cursor-pointer"
          >
            <X size={20} />
          </button>
          {active ? (
            <img
              src={active.src!}
              alt={active.alt}
              className="block w-full h-auto max-h-[94vh] object-contain rounded-xl border border-hair bg-ground"
            />
          ) : null}
        </div>
      </dialog>
    </section>
  );
}

import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { PRODUCT_INSTALL } from "@/data/install";
import type { RoomId } from "@/data/rooms";

/**
 * How to install a package you can run yourself, on its own product page.
 *
 * The commands live in `data/install.ts`, copied from the installers that ship
 * them; this file only lays them out. A room with nothing to install renders
 * nothing rather than an empty band.
 *
 * A step without a command is still a step: River's installer is a desktop you
 * click through, and pretending otherwise would mean inventing a command line
 * that nobody ships.
 */
/**
 * Render a line that may carry `inline code`. The body font ligates a double
 * hyphen into an en-dash, so a flag written in prose comes out as something
 * that will not run; in the mono face it stays a flag.
 */
function Prose({ text }: { text: string }) {
  return (
    <>
      {text.split(/`([^`]+)`/).map((part, i) =>
        i % 2 === 1 ? (
          <code key={i} className="font-mono text-[0.92em] text-ink">
            {part}
          </code>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function ProductInstall({ room, accent }: { room: RoomId; accent: "amber" | "olive" }) {
  const set = PRODUCT_INSTALL[room];
  if (!set) return null;

  const label = accent === "olive" ? "text-olive-bright" : "text-amber-bright";
  const external = set.action?.href.startsWith("http") ?? false;

  return (
    <section id="install" className="border-b border-hair bg-surface/40">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-14">
        <p className={`font-mono text-xs uppercase tracking-widest mb-2 ${label}`}>
          Install it yourself
        </p>
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">{set.title}</h2>
        <p className="mt-3 text-base text-ink-muted leading-relaxed max-w-[70ch]">{set.intro}</p>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-10">
          <ol className="flex flex-col gap-6">
            {set.steps.map((step, i) => (
              <li key={step.label} className="flex gap-4">
                <span
                  className={`shrink-0 mt-0.5 w-7 h-7 rounded-full border border-hair bg-ground grid place-items-center font-mono text-xs ${label}`}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display font-bold text-base text-ink">{step.label}</h3>
                  {step.command ? (
                    <pre className="mt-2 overflow-x-auto rounded-xl border border-hair bg-ground px-4 py-3">
                      <code className="font-mono text-xs sm:text-sm text-ink whitespace-pre">
                        {step.command}
                      </code>
                    </pre>
                  ) : null}
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed max-w-[62ch]">
                    <Prose text={step.body} />
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <aside className="flex flex-col gap-6">
            <div className="rounded-2xl border border-hair bg-ground p-6">
              <h3 className="font-display font-bold text-sm text-ink">What it needs</h3>
              <ul className="mt-3 flex flex-col gap-2">
                {set.requirements.map((req) => (
                  <li key={req} className="flex gap-2 text-sm text-ink-muted leading-relaxed">
                    <Check className={`shrink-0 mt-0.5 w-4 h-4 ${label}`} aria-hidden="true" />
                    <span>
                      <Prose text={req} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-hair bg-ground p-6">
              <h3 className="font-display font-bold text-sm text-ink">Worth knowing</h3>
              <ul className="mt-3 flex flex-col gap-2">
                {set.notes.map((note) => (
                  <li key={note} className="text-sm text-ink-muted leading-relaxed">
                    <Prose text={note} />
                  </li>
                ))}
              </ul>
            </div>

            {set.action ? (
              external ? (
                <a
                  href={set.action.href}
                  className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest ${label} hover:underline`}
                >
                  {set.action.label}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to={set.action.href}
                  className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest ${label} hover:underline`}
                >
                  {set.action.label}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )
            ) : null}
          </aside>
        </div>
      </div>
    </section>
  );
}

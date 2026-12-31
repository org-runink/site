import { useRef, useState } from "react";
import { X } from "lucide-react";
import { Eyebrow } from "./FaceKit";
// The screens and their copy live in @/data/screens, which the product page
// also renders. This component is the older FACE-styled presentation of them.
import { PRODUCT_SCREENS, type ProductScreen as Screen } from "@/data/screens";

const set = PRODUCT_SCREENS.face!;

const screens = set.items;
const demoLabel = set.demoLabel;

export function FaceScreens({ trialButton }: { trialButton: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Screen | null>(null);
  const open = (s: Screen) => {
    setActive(s);
    dialog.current?.showModal();
  };

  return (
    <section className="fx-section fx-screens" id="see-it" aria-labelledby="fx-screens-title">
      <Eyebrow>See it</Eyebrow>
      <h2 id="fx-screens-title">From shipment risk to a decision you can stand behind.</h2>
      <p className="fx-lead">
        A disputed charge. A load at risk. A claim waiting on evidence. These screens show how FACE
        connects the records, explains what needs attention and puts the next action in front of the
        person who can approve it.
      </p>
      <ol className="fx-screen-grid">
        {screens.map((s, i) => (
          <li key={s.label} className="fx-screen">
            <p className="fx-mono-label">
              {String(i + 1).padStart(2, "0")} · {s.label}
            </p>
            <h3>{s.promise}</h3>
            <p>{s.pain}</p>
            <div className="fx-device">
              <div className="fx-device-bar" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              {s.src ? (
                <button
                  type="button"
                  className="fx-device-shot"
                  onClick={() => open(s)}
                  aria-label={`Enlarge ${s.label} screen`}
                >
                  <img
                    src={s.src}
                    alt={s.alt}
                    width={s.w}
                    height={s.h}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              ) : (
                <div className="fx-device-empty">
                  <span>Screenshot arriving · coming from the owner</span>
                </div>
              )}
            </div>
            <p className="fx-screen-caption">{s.caption}</p>
            <p className="fx-caption">{demoLabel}</p>
          </li>
        ))}
      </ol>
      <div className="fx-screens-cta">
        <p>
          <strong>Start your free 14-day trial and open these on your own records.</strong>
        </p>
        {trialButton}
      </div>
      <dialog
        ref={dialog}
        className="fx-lightbox"
        aria-label={active ? `${active.label} screen, enlarged` : "Enlarged screen"}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        <button
          type="button"
          className="fx-chat-close fx-lightbox-close"
          onClick={() => dialog.current?.close()}
          aria-label="Close enlarged screen"
        >
          <X size={20} />
        </button>
        {active?.src && (
          <img src={active.src} alt={active.alt} width={active.w} height={active.h} />
        )}
      </dialog>
    </section>
  );
}

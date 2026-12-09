import { useRef, useState } from "react";
import { X } from "lucide-react";
import ask from "@/assets/face-screen-ask.png.asset.json";
import map from "@/assets/face-screen-map.png.asset.json";
import why from "@/assets/face-screen-why.png.asset.json";
import options from "@/assets/face-screen-options.png.asset.json";
import briefs from "@/assets/face-screen-briefs.png.asset.json";
import { imageMissing } from "@/images";
import actionableTwins from "@/assets/face-screen-actionable-twins.png.asset.json";
import { Eyebrow } from "./FaceKit";

type Screen = { label: string; promise: string; pain: string; caption: string; src: string | null; w: number; h: number; alt: string };

const allScreens: Screen[] = [
  { label: "Ask", promise: "Know which charge needs challenging.", pain: "Finance has the freight invoice. Operations has the delivery receipt. The contracted rate is in another file. Checking what you actually owe means chasing all three.", caption: "FACE brings the answer and its supporting records together, so your team can review the disputed charge instead of rebuilding the case.", src: ask.url, w: 1854, h: 1038, alt: "FACE Ask screen: question bar, suggested questions per persona and an answer with its verification line" },
  { label: "The map", promise: "See the delay before it becomes a missed delivery.", pain: "A truck is held up in bad weather while the receiving dock waits. A position alone does not tell dispatch which delivery is at risk.", caption: "FACE puts the route, weather and arrival estimate in context, so dispatch can see where attention is needed and decide the next step.", src: map.url, w: 1859, h: 1052, alt: "FACE map screen: depots, vehicles, routes and a rain-radar layer" },
  { label: "Why", promise: "Give the dispute evidence, not another argument.", pain: "A carrier challenges a damage claim. The proof of delivery, bill of lading and dock photo tell different parts of the story—and a missing or unreadable page can stop the review.", caption: "FACE shows the rule and the records behind each finding. If it cannot check, it says so, letting your team distinguish a supported dispute from an unresolved question.", src: why.url, w: 1830, h: 1029, alt: "FACE Why screen: what FACE checked, grouped by business outcome" },
  { label: "Options", promise: "Weigh the response before committing to it.", pain: "A temperature excursion leaves operations choosing what to do with the load. Finance needs to understand the consequences, not just hear that there is a problem.", caption: "FACE compares what-if scenarios against your records and shows the causes behind them, giving both teams a shared basis for the decision before anything changes.", src: options.url, w: 1836, h: 1015, alt: "FACE Options screen: scenario cards with verdicts and a graph of causes" },
  { label: "Briefs and personas", promise: "Keep the open claim on the right desk.", pain: "Operations tracks damaged deliveries. Finance tracks short-pays. Claim deadlines sit between them, and the morning update depends on someone remembering to ask.", caption: "Set standing questions for each role. FACE returns the answers with the records behind them, so each team reviews what matters without assembling another status report.", src: imageMissing(briefs) ? null : briefs.url, w: 1640, h: 567, alt: "FACE Briefs screen: standing questions for field operations manager, CFO, CRO, CMO and CEO" },
  { label: "Actionable Twins", promise: "Move the claim from handoff to accountable approval.", pain: "The damage is documented, but the claim is still in an email thread. Operations thinks finance is handling it; finance is waiting for the evidence. The carrier's filing window keeps closing.", caption: "FACE assembles the drafted action, evidence, applicable rule and named approver on one card. The person responsible can review, edit or reject it without reconstructing the handoff. Nothing is sent or filed until they approve.", src: actionableTwins.url, w: 1903, h: 1070, alt: "FACE Actionable Twins screen: claim and order-to-cash action cards with evidence, authority and approval steps" },
];

// A screen whose picture is not in this build is left out, not shown as a broken image.
const screens = allScreens.filter((s) => s.src !== null);

const demoLabel = "FACE running on a demonstration estate. Companies, places and records are illustrative, not a customer.";

export function FaceScreens({ trialButton }: { trialButton: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Screen | null>(null);
  const open = (s: Screen) => { setActive(s); dialog.current?.showModal(); };

  return (
    <section className="fx-section fx-screens" id="see-it" aria-labelledby="fx-screens-title">
      <Eyebrow>See it</Eyebrow>
      <h2 id="fx-screens-title">From shipment risk to a decision you can stand behind.</h2>
      <p className="fx-lead">A disputed charge. A load at risk. A claim waiting on evidence. These screens show how FACE connects the records, explains what needs attention and puts the next action in front of the person who can approve it.</p>
      <ol className="fx-screen-grid">
        {screens.map((s, i) => (
          <li key={s.label} className="fx-screen">
            <p className="fx-mono-label">{String(i + 1).padStart(2, "0")} · {s.label}</p>
            <h3>{s.promise}</h3>
            <p>{s.pain}</p>
            <div className="fx-device">
              <div className="fx-device-bar" aria-hidden="true"><span /><span /><span /></div>
              {s.src ? (
                <button type="button" className="fx-device-shot" onClick={() => open(s)} aria-label={`Enlarge ${s.label} screen`}>
                  <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" decoding="async" />
                </button>
              ) : (
                <div className="fx-device-empty"><span>Screenshot arriving · coming from the owner</span></div>
              )}
            </div>
            <p className="fx-screen-caption">{s.caption}</p>
            <p className="fx-caption">{demoLabel}</p>
          </li>
        ))}
      </ol>
      <div className="fx-screens-cta"><p><strong>Start your free 14-day trial and open these on your own records.</strong></p>{trialButton}</div>
      <dialog ref={dialog} className="fx-lightbox" aria-label={active ? `${active.label} screen, enlarged` : "Enlarged screen"} onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
        <button type="button" className="fx-chat-close fx-lightbox-close" onClick={() => dialog.current?.close()} aria-label="Close enlarged screen"><X size={20} /></button>
        {active?.src && <img src={active.src} alt={active.alt} width={active.w} height={active.h} />}
      </dialog>
    </section>
  );
}

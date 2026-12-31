import { useEffect, useState, type ReactNode } from "react";
import { Check, FileText, Image as ImageIcon, Pencil, X } from "lucide-react";
import faceLogo from "@/assets/face-logo.png.asset.json";

/**
 * The FACE puppy logo as a flat shape, so it reads on any dark surface.
 *
 * The flattening used to be baked into a separate silhouette PNG. That file was one of the
 * duplicate logos, so the shape is now taken from the canonical artwork and flattened in CSS
 * (.fx-face-shadow) - one picture, one copy, same result at this size.
 */
export function FaceShadowMark({
  size = 20,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <img
      src={faceLogo.url}
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      className={`fx-face-shadow ${className}`}
    />
  );
}

export function FxButton({
  variant = "primary",
  children,
  className = "",
  ...p
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
}) {
  return (
    <button type="button" className={`fx-btn fx-btn-${variant} ${className}`} {...p}>
      {children}
    </button>
  );
}

export function GrainCard({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section";
}) {
  return <Tag className={`fx-card ${className}`}>{children}</Tag>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="fx-eyebrow">{children}</p>;
}

/** A parcel countdown that resolves only when the illustrated human approval arrives. */
export function ShipmentClock() {
  const [approved, setApproved] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setApproved(true);
      return;
    }
    const timer = window.setTimeout(() => setApproved(true), 5200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fx-shipment-clock${approved ? " is-approved" : ""}`}
      aria-label="Illustration of a shipment claim awaiting human approval"
    >
      <div className="fx-clock-parcel" aria-hidden="true">
        <svg className="fx-clock-ring" viewBox="0 0 120 120">
          <circle className="fx-clock-track" cx="60" cy="60" r="52" pathLength="100" />
          <circle className="fx-clock-progress" cx="60" cy="60" r="52" pathLength="100" />
        </svg>
        <span className="fx-parcel-icon">
          <img src={faceLogo.url} alt="" width={128} height={128} className="fx-clock-logo" />
        </span>
      </div>
      <div className="fx-approval-card">
        <span className="fx-mono-label">Claim draft</span>
        <strong aria-live="polite">{approved ? "Approved" : "Awaiting approval"}</strong>
        <span className="fx-approval-person">
          <Check size={14} /> A person makes the decision
        </span>
      </div>
    </div>
  );
}

const records = [
  { name: "Proof of delivery", icon: FileText },
  { name: "Dock photo", icon: ImageIcon },
  { name: "Bill of lading", icon: FileText },
] as const;

/** The drawn claim card in the story; all states are local and explicitly illustrative. */
export function ClaimCard() {
  const [state, setState] = useState<"review" | "approved" | "rejected" | "editing">("review");
  const [draft, setDraft] = useState("File inside the carrier's window.");
  const status =
    state === "approved"
      ? "Approved"
      : state === "rejected"
        ? "Rejected"
        : state === "editing"
          ? "Editing"
          : "Ready for review";

  return (
    <GrainCard className="fx-claim-card">
      <div className="fx-claim-head">
        <FaceShadowMark size={34} />
        <div>
          <span className="fx-mono-label">Illustrative claim card</span>
          <h3>Damaged shipment</h3>
        </div>
        <span className="fx-claim-status" role="status">
          {status}
        </span>
      </div>
      <ul className="fx-record-list">
        {records.map(({ name, icon: Icon }) => (
          <li key={name}>
            <Icon size={17} />
            <span>{name}</span>
            <Check size={14} aria-label="Attached" />
          </li>
        ))}
      </ul>
      <div className="fx-claim-rule">
        <span className="fx-mono-label">Rule</span>
        {state === "editing" ? (
          <label className="fx-edit-rule">
            Claim rule
            <textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={3} />
          </label>
        ) : (
          <p>{draft}</p>
        )}
      </div>
      <p className="fx-claim-note">
        The records and the rule stay attached. Nothing is sent from this illustration.
      </p>
      <div className="fx-claim-actions">
        <FxButton onClick={() => setState("approved")}>
          <Check size={15} />
          Approve
        </FxButton>
        <FxButton
          variant="secondary"
          onClick={() => setState(state === "editing" ? "review" : "editing")}
        >
          <Pencil size={14} />
          {state === "editing" ? "Keep draft" : "Edit"}
        </FxButton>
        <FxButton variant="ghost" onClick={() => setState("rejected")}>
          <X size={15} />
          Reject
        </FxButton>
      </div>
    </GrainCard>
  );
}

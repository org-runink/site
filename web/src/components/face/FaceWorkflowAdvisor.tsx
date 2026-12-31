import { useId, useState } from "react";
import { recommendFaceWorkflow } from "@/lib/assistant-client";
import type { Workflow } from "@/lib/workflow";
import { Eyebrow } from "./FaceKit";

export function FaceWorkflowAdvisor() {
  const recommend = recommendFaceWorkflow;
  const [needs, setNeeds] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [workflow, setWorkflow] = useState<Workflow | null>(null);
  const id = useId();
  const tooShort = needs.trim().length < 20;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (tooShort || loading) return;
    setLoading(true);
    setError(null);
    try {
      const res = await recommend({ data: { needs } });
      if (res.error) setError(res.error);
      else setWorkflow(res.workflow);
    } catch {
      setError("The recommendation could not be made right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="fx-section fx-advisor" id="workflow" aria-labelledby="fx-advisor-title">
      <Eyebrow>Clarify the handoff</Eyebrow>
      <h2 id="fx-advisor-title">A claim should not stall between teams.</h2>
      <p className="fx-lead">
        The evidence is with operations. The decision is with finance. The deadline belongs to
        neither. Describe where your claims get stuck: FACE's AI advisor suggests a path from
        evidence to review to approval, with clear responsibilities. Your team decides what to
        adopt.
      </p>
      <form onSubmit={submit} className="fx-advisor-form">
        <label htmlFor={`${id}-needs`}>Where does the claim get stuck?</label>
        <textarea
          id={`${id}-needs`}
          value={needs}
          onChange={(e) => setNeeds(e.target.value)}
          rows={5}
          maxLength={2000}
          aria-describedby={`${id}-hint`}
          placeholder="Damage photos stay with the drivers. Operations gathers the records, but finance needs them before approving a claim. We lose track of who should act next…"
        />
        <p id={`${id}-hint`} className="fx-caption">
          At least 20 characters. Don't include personal or confidential data.
        </p>
        <button type="submit" className="fx-btn fx-btn-primary" disabled={tooShort || loading}>
          {loading ? "Preparing your suggested flow…" : "Suggest an approval flow"}
        </button>
      </form>
      <div role="status" aria-live="polite">
        {error && <p className="fx-advisor-error">{error}</p>}
        {workflow && !loading && (
          <div className="fx-advisor-result">
            <p className="fx-advisor-summary">{workflow.summary}</p>
            <ol className="fx-advisor-steps">
              {workflow.steps.map((s, i) => (
                <li key={i}>
                  <strong>{s.title}</strong>
                  <span className="fx-mono">{s.owner}</span>
                  <p>{s.detail}</p>
                </li>
              ))}
            </ol>
            <p>
              <strong>Who approves:</strong> {workflow.approvers}
            </p>
            {workflow.watchouts.length > 0 && (
              <>
                <h3>Watch-outs</h3>
                <ul>
                  {workflow.watchouts.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </>
            )}
            <p className="fx-caption">
              AI-generated suggestion. Nothing is sent or filed without a person approving it.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

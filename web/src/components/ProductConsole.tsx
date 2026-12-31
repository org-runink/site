import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Play } from "lucide-react";
import type { ConsoleConfig } from "@/data/site";

type Tab = "fetch" | "actions" | "connectors";
type State = "idle" | "running" | "done" | "failed";
const tabs: { id: Tab; label: string }[] = [
  { id: "fetch", label: "Fetch" },
  { id: "actions", label: "Actions" },
  { id: "connectors", label: "Connectors" },
];
const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ProductConsole({ config, name }: { config: ConsoleConfig; name: string }) {
  const [tab, setTab] = useState<Tab>("fetch");
  const [lines, setLines] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [states, setStates] = useState<Record<string, State>>({});
  const [log, setLog] = useState<string[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const sel = open === null ? undefined : config.connectors[open];
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const later = (fn: () => void, ms: number) =>
    timers.current.push(window.setTimeout(fn, reduced() ? 0 : ms));
  const stamp = () =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  const run = () => {
    if (running) return;
    setRunning(true);
    setLines([]);
    config.fetch.response.forEach((l, i) =>
      later(
        () => {
          setLines((p) => [...p, l]);
          if (i === config.fetch.response.length - 1) setRunning(false);
        },
        600 * (i + 1),
      ),
    );
  };
  const act = (a: string, i: number) => {
    if (states[a] === "running") return;
    setStates((s) => ({ ...s, [a]: "running" }));
    setLog((l) => [`${stamp()} · ${a} — running`, ...l].slice(0, 8));
    later(() => {
      const ok = i !== config.actions.length - 1 || Math.random() > 0.3;
      setStates((s) => ({ ...s, [a]: ok ? "done" : "failed" }));
      setLog((l) => [`${stamp()} · ${a} — ${ok ? "done" : "failed"}`, ...l].slice(0, 8));
    }, 1400);
  };
  const onKey = (e: KeyboardEvent) => {
    const i = tabs.findIndex((t) => t.id === tab);
    const n = e.key === "ArrowRight" ? (i + 1) % 3 : e.key === "ArrowLeft" ? (i + 2) % 3 : -1;
    if (n < 0) return;
    const next = tabs[n]!.id;
    e.preventDefault();
    setTab(next);
    document.getElementById(`ctab-${next}`)?.focus();
  };
  const panel = (id: Tab) =>
    ({
      role: "tabpanel",
      id: `cpanel-${id}`,
      "aria-labelledby": `ctab-${id}`,
      "data-active": tab === id,
      className: "console-panel",
    }) as const;

  return (
    <div className="console spot">
      <div className="console-bar">
        <span className="console-dot" aria-hidden="true" /> {name} console
        <span className="console-tag">Illustrative preview</span>
      </div>
      <div className="console-tabs" role="tablist" aria-label={`${name} console`} onKeyDown={onKey}>
        {tabs.map((t) => (
          <button
            key={t.id}
            id={`ctab-${t.id}`}
            role="tab"
            type="button"
            aria-selected={tab === t.id}
            aria-controls={`cpanel-${t.id}`}
            tabIndex={tab === t.id ? 0 : -1}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="console-body">
        <section {...panel("fetch")}>
          <h3>Fetch</h3>
          <dl className="console-req">
            <dt>Source</dt>
            <dd>{config.fetch.source}</dd>
            <dt>Query</dt>
            <dd>“{config.fetch.query}”</dd>
            <dt>Parameters</dt>
            <dd>{config.fetch.params.join(" · ")}</dd>
          </dl>
          <button type="button" className="sub-btn" onClick={run} disabled={running}>
            <Play size={14} /> {running ? "Running…" : "Run"}
          </button>
          <div className="console-result" aria-live="polite">
            {lines.length === 0 ? (
              <p className="muted">Press Run to stream a sample response.</p>
            ) : (
              lines.map((l) => <p key={l}>› {l}</p>)
            )}
          </div>
        </section>
        <section {...panel("actions")}>
          <h3>Actions</h3>
          <div className="console-actions">
            {config.actions.map((a, i) => {
              const st = states[a.name] ?? "idle";
              return (
                <button
                  type="button"
                  key={a.name}
                  className="console-action"
                  data-state={st}
                  onClick={() => act(a.name, i)}
                >
                  <strong>{a.name}</strong>
                  <span>{a.body}</span>
                  <em>{st}</em>
                </button>
              );
            })}
          </div>
          <ol className="console-log" aria-live="polite" aria-label="Activity log">
            {log.length === 0 ? (
              <li className="muted">No activity yet.</li>
            ) : (
              log.map((l, i) => <li key={i + l}>{l}</li>)
            )}
          </ol>
        </section>
        <section {...panel("connectors")}>
          <h3>Connectors</h3>
          <div className="console-connectors">
            {config.connectors.map((c, i) => (
              <button
                type="button"
                key={c.name}
                className="connector"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="status" data-status={c.status} aria-hidden="true" />
                <strong>{c.name}</strong>
                <span>
                  {c.type} · {c.status}
                </span>
                <span className="connector-tip">{c.body}</span>
              </button>
            ))}
          </div>
          {sel && (
            <div className="connector-detail" role="region" aria-label={`${sel.name} details`}>
              <strong>{sel.name}</strong> — {sel.type}, {sel.status}.
              <p>
                {sel.body}
                {sel.fromRepo ? "" : " (illustrative label)"}
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

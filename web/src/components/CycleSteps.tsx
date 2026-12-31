const steps = [
  {
    n: "01",
    title: "Observe",
    body: "Bring invoices, delivery records and system state into view.",
    accent: "var(--observe)",
  },
  {
    n: "02",
    title: "Analyse",
    body: "Connect the records, check the rules and make uncertainty visible.",
    accent: "var(--analyse)",
  },
  {
    n: "03",
    title: "Decide",
    body: "A named person reviews the evidence and approves the next step, or a limit is set in advance.",
    accent: "var(--decide)",
  },
  {
    n: "04",
    title: "Act",
    body: "Run the authorised action and keep its record. The outcome informs the next review.",
    accent: "var(--act)",
  },
];

export function CycleSteps() {
  return (
    <section className="cycle-section" id="how-it-works">
      <div className="cycle-inner">
        <p className="eyebrow">The learning loop</p>
        <h2>From a signal to a signed decision.</h2>
        <p className="cycle-intro">
          Intelligence is only useful when it reaches the work. The same loop connects a finding to
          evidence, an owner and an authorised action.
        </p>
        <div className="cycle-grid" data-motion="reveal">
          {steps.map((s) => (
            <article className="cycle-card" key={s.n} style={{ ["--accent" as string]: s.accent }}>
              <span className="cycle-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

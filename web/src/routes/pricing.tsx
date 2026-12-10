import { createFileRoute, Link } from "@tanstack/react-router";
import { SubPage } from "@/components/SiteChrome";
import { RuninkLauncher } from "@/components/assistant/RuninkChatbot";
import { offers, comparison, faq, included, extras, pricingNote } from "@/data/pricing";

export const Route = createFileRoute("/pricing")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "FACE pricing — RUNINK" },
      { name: "description", content: "Runink FACE is priced per seat from $75 a month, by where it runs. Free 14-day trial, success fee only on money recovered." },
      { property: "og:title", content: "FACE pricing — RUNINK" },
      { property: "og:description", content: "Per-seat pricing from $75 a month, a free 14-day trial and a 20% success fee on funds recovered." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://runink.org/pricing" },
    ],
    links: [{ rel: "canonical", href: "https://runink.org/pricing" }],
  }),
  component: Pricing,
});

function Pricing() {
  return (
    <>
    <SubPage>
      <section className="sub-hero">
        <p className="eyebrow">Runink FACE pricing</p>
        <h1>Per seat, by where it runs</h1>
        <p className="sub-lead">{pricingNote}</p>
      </section>
      <section className="sub-section">
        <div className="sub-grid">
          {offers.map((o) => (
            <article className="cycle-card" key={o.name}>
              <h3>{o.name}</h3>
              <p className="sub-price">{o.price}</p>
              <p><small>{o.unit} · {o.monthly}</small></p>
              <p>{o.summary}</p>
              <Link to="/contact" search={{ product: "face", intent: "quote" }} className="sub-btn">Request a quote</Link>
            </article>
          ))}
        </div>
      </section>
      <section className="sub-section">
        <h2>Included in every seat</h2>
        <ul>{included.map((i) => <li key={i}>{i}</li>)}</ul>
      </section>
      <section className="sub-section">
        <h2>Trial, success fee and services</h2>
        <div className="sub-grid">
          {extras.map((e) => (
            <article className="cycle-card" key={e.title}>
              <h3>{e.title}</h3>
              <p className="sub-price">{e.price}</p>
              <p>{e.body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="sub-section">
        <h2>Comparison</h2>
        <div className="sub-table-wrap">
          <table className="sub-table">
            <thead><tr><th scope="col">Plan</th>{offers.map((o) => <th scope="col" key={o.name}>{o.name}</th>)}</tr></thead>
            <tbody>
              {comparison.rows.map((r, i) => (
                <tr key={r}><th scope="row">{r}</th>{(comparison.values[i] ?? []).map((v, j) => <td key={j}>{v}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="sub-section">
        <h2>Questions</h2>
        {faq.map((f) => (
          <details className="sub-faq" key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
        ))}
      </section>
    </SubPage>
    <RuninkLauncher />
    </>
  );
}

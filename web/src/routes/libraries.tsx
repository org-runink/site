import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Fragment, useEffect } from "react";
import { SubPage } from "@/components/SiteChrome";
import { libraries, GITHUB_ORG, barn, crateUrl } from "@/data/site";
import { LibraryAtelier } from "@/components/libraries/LibraryAtelier";
import { LibraryCatalog } from "@/components/LibraryCatalog";
import riverLogo from "@/assets/river-logo.png.asset.json";
import runiLogo from "@/assets/runi-logo.png.asset.json";
import barnLogo from "@/assets/barn-logo.png.asset.json";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/libraries")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Libraries — RUNINK" },
      {
        name: "description",
        content:
          "Try or install RIVER's KDE Plasma desktop, and explore RUNI's dependency-free Go packages for data and AI, from microservices to Kubernetes pods.",
      },
      { property: "og:title", content: "Libraries — RUNINK" },
      {
        property: "og:description",
        content:
          "RIVER: an Arch Linux OS with its installer. RUNI: standalone Go packages for data and AI, inside microservices, on Kubernetes and Linux edge.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://runink.org/libraries" },
    ],
    links: [{ rel: "canonical", href: "https://runink.org/libraries" }],
  }),
  component: Libraries,
});

type FlowPath = {
  label: string;
  steps: readonly { text: string; kind?: "far" | "hero" }[];
  note: string;
  highlight?: boolean;
};

/** The Without / With pair shown under "Where it fits": small flow chips and one plain sentence each. */
function FlowPaths({ paths }: { paths: readonly FlowPath[] }) {
  return (
    <div className="runi-paths">
      {paths.map((path) => (
        <div className={`runi-path${path.highlight ? " runi-path-after" : ""}`} key={path.label}>
          <span className="runi-path-label">{path.label}</span>
          <ol className="runi-flow" aria-label={path.steps.map((st) => st.text).join(", then ")}>
            {path.steps.map((st, i) => (
              <Fragment key={st.text}>
                {i > 0 && <i aria-hidden="true" />}
                <li
                  className={
                    st.kind === "far" ? "is-far" : st.kind === "hero" ? "is-runi" : undefined
                  }
                >
                  {st.text}
                </li>
              </Fragment>
            ))}
          </ol>
          <p>{path.note}</p>
        </div>
      ))}
    </div>
  );
}

function Libraries() {
  // Direct access with #river / #runi: re-anchor once fonts settle so the section's decor starts at the top.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id !== "river" && id !== "runi") return;
    const anchor = () =>
      document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "instant" });
    anchor();
    void document.fonts?.ready.then(anchor);
  }, []);
  return (
    <div className="libraries-page">
      <SubPage>
        <section className="sub-hero">
          <p className="eyebrow">Transparency</p>
          <h1>Libraries at RUNINK</h1>
          <p className="sub-lead">
            RIVER is our Arch Linux operating system, available through its installer. RUNI is our
            collection of open-source Go packages for data and AI. Two foundations for the people
            building underneath.
          </p>
          <div className="sub-actions">
            <a href={GITHUB_ORG} className="sub-btn" target="_blank" rel="noreferrer">
              View on GitHub <ArrowUpRight size={14} />
            </a>
            <Link to="/contact" search={{ product: "runi" }} className="sub-btn sub-btn-ghost">
              Request a demo
            </Link>
          </div>
        </section>
        {libraries.map((l) => (
          <Fragment key={l.id}>
            <section className="lib-hero" id={l.id}>
              <div className="lib-hero-stage">
                <LibraryAtelier focus={l.id} />
              </div>
              <div className="lib-hero-copy">
                <img
                  className="lib-product-logo"
                  src={l.id === "runi" ? runiLogo.url : riverLogo.url}
                  alt={`${l.name} puppy logo`}
                  width={96}
                  height={96}
                />
                <p className="eyebrow">
                  {l.id === "river" ? "Arch Linux operating system" : "Open-source Go packages"}
                </p>
                <h2 id={`${l.id}-h2`} tabIndex={-1}>
                  {l.name}
                </h2>
                <p className="sub-statement">{l.role}</p>
                {l.id === "river" ? (
                  <p className="sub-copy">
                    Your computer, your choice: nothing is installed until you say so.
                  </p>
                ) : (
                  <p className="sub-copy">
                    Statistics, BM25 ranking, forecasting and LLM output repair — beside the local
                    inference server you run, on every Kubernetes pod and Linux edge node. Standard
                    library only. Apache-2.0.
                  </p>
                )}
                <div className="sub-actions">
                  {l.installer ? (
                    <Button asChild>
                      <a href={l.installer} target="_blank" rel="noreferrer">
                        Install RIVER <ArrowUpRight size={14} />
                      </a>
                    </Button>
                  ) : (
                    <a href={l.github} className="sub-btn" target="_blank" rel="noreferrer">
                      View on GitHub <ArrowUpRight size={14} />
                    </a>
                  )}
                  {l.id !== "river" && l.docs && (
                    <a
                      href={l.docs}
                      className="sub-btn sub-btn-ghost"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Choose a package <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </section>
            <section className="sub-section library-about" aria-labelledby={`${l.id}-about`}>
              <p className="eyebrow">About {l.id === "river" ? "RIVER" : "RUNI"}</p>
              <h3 id={`${l.id}-about`}>
                {l.id === "river"
                  ? "A full desktop to try before it moves in."
                  : "Data & AI, directly inside your Go handler."}
              </h3>
              <div className="library-about-grid">
                <div className="library-about-copy">
                  {l.about.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {l.id === "runi" && l.docs && (
                    <a className="library-text-link" href={l.docs} target="_blank" rel="noreferrer">
                      Explore all the packages <ArrowUpRight size={15} />
                    </a>
                  )}
                  {l.id === "runi" && <p className="sub-copy">Licence: {l.license}</p>}
                  {l.commands && (
                    <div className="library-command">
                      <h4>{l.commands.title}</h4>
                      <p>{l.commands.body}</p>
                      <pre>
                        <code>{l.commands.lines.join("\n\n")}</code>
                      </pre>
                      <p className="library-command-note">
                        Start with the dry run. UEFI is required; installation works offline. Back
                        up first, and replace <code>/dev/sdX</code> only after confirming the USB
                        serial — writing the stick erases it, and installation erases the disks you
                        confirm.
                      </p>
                    </div>
                  )}
                </div>
                {l.principles && (
                  <div className="library-principles">
                    {l.principles.map((principle) => (
                      <article className="library-principle" key={principle.title}>
                        <h4>{principle.title}</h4>
                        <p>{principle.body}</p>
                        {principle.href && (
                          <a
                            className="library-text-link"
                            href={principle.href}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {principle.linkLabel} <ArrowUpRight size={15} />
                          </a>
                        )}
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </section>
            {l.enhances && (
              <section
                className="sub-section library-enhances"
                aria-labelledby={`${l.id}-enhances`}
              >
                <p className="eyebrow">Where it fits</p>
                <h3 id={`${l.id}-enhances`}>{l.enhances.heading}</h3>
                <p className="sub-lead">{l.enhances.lead}</p>
                {l.enhances.paths && <FlowPaths paths={l.enhances.paths} />}
                <div className="library-enhance-grid">
                  {l.enhances.items.map((item) => (
                    <article className="library-enhance" key={item.title}>
                      <span className="library-enhance-tag">{item.tag}</span>
                      <h4>{item.title}</h4>
                      <p>{item.body}</p>
                    </article>
                  ))}
                </div>
                {l.enhances.href && (
                  <a
                    className="library-text-link"
                    href={l.enhances.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {l.enhances.linkLabel} <ArrowUpRight size={15} />
                  </a>
                )}
              </section>
            )}
          </Fragment>
        ))}
        <section className="sub-section library-enhances" id="barn" aria-labelledby="barn-h">
          <div className="barn-intro">
            <img
              className="barn-logo"
              src={barnLogo.url}
              alt="Runink BARN logo"
              width={305}
              height={512}
            />
            <div>
              <p className="eyebrow">Where it fits</p>
              <h3 id="barn-h" tabIndex={-1}>
                {barn.fits.heading}
              </h3>
              <p className="sub-lead">{barn.fits.lead}</p>
              <p className="barn-acronym">
                <strong>{barn.name}</strong> stands for {barn.acronym}.
              </p>
            </div>
          </div>
          <FlowPaths paths={barn.fits.paths} />
          <div className="library-enhance-grid">
            {barn.fits.items.map((item) => (
              <article className="library-enhance" key={item.title}>
                <span className="library-enhance-tag">{item.tag}</span>
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>
        <section
          className="sub-section library-enhances barn-crates"
          aria-labelledby="barn-crates-h"
        >
          <p className="eyebrow">Open Rust crates</p>
          <h3 id="barn-crates-h">{barn.cratesHeading}</h3>
          <p className="sub-lead">{barn.cratesLead}</p>
          <div className="library-enhance-grid">
            {barn.crates.map((c) => (
              <article className="library-enhance" key={c.name}>
                <span className="library-enhance-tag">
                  {c.version} · {barn.license}
                </span>
                <h4>
                  <a href={crateUrl(c.name)} target="_blank" rel="noreferrer">
                    {c.name} <ArrowUpRight size={14} />
                  </a>
                </h4>
                <p>{c.description}</p>
              </article>
            ))}
          </div>
          <div className="sub-actions">
            <a
              href={barn.docsUrl}
              className="sub-btn sub-btn-ghost"
              target="_blank"
              rel="noreferrer"
            >
              Read the BARN documentation <ArrowUpRight size={14} />
            </a>
          </div>
        </section>
        <LibraryCatalog />
      </SubPage>
    </div>
  );
}

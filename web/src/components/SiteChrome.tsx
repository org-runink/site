import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import logo from "@/assets/runink-logo.png.asset.json";
import { productPages, GITHUB_ORG, CONTACT_EMAIL } from "@/data/site";

function Brand() {
  return (
    <Link to="/" className="wordmark" aria-label="RUNINK, home">
      <img className="brand-mark" src={logo.url} alt="" width={40} height={40} />
      RUNINK<span className="accent-dot">.</span>
    </Link>
  );
}

export function SubHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header sub-header">
      <Brand />
      <nav className="header-nav sub-nav" aria-label="Main navigation">
        <div className="nav-drop" onMouseLeave={() => setOpen(false)}>
          <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            Products <ChevronDown size={13} />
          </button>
          {open && (
            <ul className="nav-menu">
              {productPages.map((p) => (
                <li key={p.slug}>
                  <Link to="/products/$slug" params={{ slug: p.slug }} onClick={() => setOpen(false)} className="nav-menu-item">
                    {p.logo ? <img src={p.logo} alt="" width={24} height={24} /> : null}
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        <Link to="/libraries">Libraries</Link>
        <Link to="/lore">Lore</Link>
        <Link to="/team">Team</Link>
        <Link to="/pricing">Pricing</Link>
      </nav>
      <Link to="/contact" search={{}} className="sub-btn">
        Request a demo <ArrowUpRight size={14} />
      </Link>
    </header>
  );
}

export function SubFooter() {
  return (
    <footer className="sub-footer">
      <div>
        <Brand />
        <p className="footer-note">Contact: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
      </div>
      <nav aria-label="Footer" className="sub-footer-links">
        <Link to="/">Home</Link>
        {productPages.map((p) => (
          <Link key={p.slug} to="/products/$slug" params={{ slug: p.slug }}>{p.name}</Link>
        ))}
        <Link to="/libraries">Libraries</Link>
        <Link to="/lore">Lore</Link>
        <Link to="/team">Team</Link>
        <Link to="/pricing">Pricing</Link>
        <Link to="/contact" search={{}}>Contact</Link>
        <a href={GITHUB_ORG} target="_blank" rel="noreferrer">GitHub</a>
        <Link to="/privacy">Privacy</Link>
        <Link to="/legal">Legal</Link>
      </nav>
      <span className="footer-note">© 2026 RUNINK</span>
    </footer>
  );
}

export function SubPage({ children }: { children: ReactNode }) {
  return (
    <div className="sub-page">
      <SubHeader />
      <main>{children}</main>
      <SubFooter />
    </div>
  );
}

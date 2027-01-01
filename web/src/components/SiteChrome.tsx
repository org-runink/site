import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { BRAND_LOGO } from "@/lib/assets";
import { ROOMS, roomLogoUrl } from "@/data/rooms";
import { CONTACT_EMAIL, GITHUB_ORG } from "@/data/site";

function Brand({ uppercase = false, compact = false }: { uppercase?: boolean; compact?: boolean }) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2 font-display font-bold tracking-tight text-ink shrink-0 ${
        compact ? "text-base sm:text-lg" : "text-xl"
      }`}
      aria-label={uppercase ? "RUNINK, home" : "Runink, home"}
    >
      <img
        src={BRAND_LOGO()}
        alt="Runink logo"
        className={`${compact ? "w-6 h-6" : "w-8 h-8"} object-contain shrink-0`}
        width={compact ? 24 : 32}
        height={compact ? 24 : 32}
      />
      <span>
        {uppercase ? "RUNINK" : "Runink"}
        <span className="text-amber-bright">.</span>
      </span>
    </Link>
  );
}

export type SubHeaderProps = {
  /** Optional breadcrumb label shown beside the Runink wordmark (e.g. "Pricing", "Team & Partners"). */
  crumb?: string;
  /** Optional room logo shown next to the crumb. */
  crumbLogo?: string;
  /** Optional pill badge shown on the right (e.g. "Step 3 · Floor 1"). */
  badge?: string;
  badgeTone?: "amber" | "olive";
  /** Back link override (defaults to "/" when crumb is present). */
  backTo?: "/" | "/lore";
  backLabel?: string;
  /** Optional CTA button override. */
  ctaLabel?: string;
  ctaSearch?: { product?: string; intent?: string };
  /** Callback for "Open Tower" on landing header. */
  onOpenTower?: () => void;
  variant?: "landing" | "subpage";
};

export function SubHeader({
  crumb,
  crumbLogo,
  badge,
  badgeTone = "olive",
  backTo = "/",
  backLabel = "Back to Tower",
  ctaLabel = "Request a demo",
  ctaSearch = {},
  onOpenTower,
  variant = "subpage",
}: SubHeaderProps) {
  const [roomsOpen, setRoomsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hair bg-ground/90 backdrop-blur-md">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-5">
        <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
          {variant === "subpage" && (
            <Link
              to={backTo}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border border-hair bg-surface hover:bg-surface-elevated text-xs font-medium text-ink-muted hover:text-ink transition-colors shrink-0"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span className="hidden sm:inline">{backLabel}</span>
              <span className="sm:hidden">{backTo === "/lore" ? "Lore" : "Tower"}</span>
            </Link>
          )}
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <Brand compact={variant === "subpage"} />
            {crumb && (
              <>
                <span className="text-hair hidden sm:inline" aria-hidden="true">
                  /
                </span>
                {crumbLogo && (
                  <img
                    src={crumbLogo}
                    alt=""
                    className="w-5 h-5 object-contain shrink-0 hidden sm:block"
                    width={20}
                    height={20}
                  />
                )}
                <span className="text-xs sm:text-sm font-medium text-ink-muted truncate hidden sm:inline">
                  {crumb}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Desktop navigation */}
        {variant === "landing" && (
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-ink-muted"
          >
            <div className="relative" onMouseLeave={() => setRoomsOpen(false)}>
              <button
                type="button"
                aria-expanded={roomsOpen}
                onClick={() => setRoomsOpen((o) => !o)}
                className="inline-flex items-center gap-1 text-ink-muted hover:text-ink transition-colors cursor-pointer"
              >
                <span>7 Tool Spaces</span>
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              {roomsOpen && (
                <div className="absolute left-0 top-full pt-2 w-64 z-50">
                  <ul className="rounded-xl border border-hair bg-surface/95 backdrop-blur-md p-2 shadow-2xl space-y-0.5">
                    {ROOMS.map((room) => (
                      <li key={room.id}>
                        <Link
                          to="/products/$slug"
                          params={{ slug: room.routeSlug }}
                          onClick={() => setRoomsOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-ink hover:bg-surface-elevated transition-colors"
                        >
                          <img
                            src={roomLogoUrl(room)}
                            alt=""
                            className="w-5 h-5 object-contain shrink-0"
                            width={20}
                            height={20}
                          />
                          <span className="font-medium truncate">{room.name}</span>
                          {room.isOpenSource && (
                            <span className="ml-auto font-mono text-[10px] text-olive-bright">
                              OSS
                            </span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <Link to="/pricing" className="hover:text-ink transition-colors">
              Pricing
            </Link>
            <Link to="/team" className="hover:text-ink transition-colors">
              Team
            </Link>
            <Link to="/lore" className="hover:text-ink transition-colors">
              Lore
            </Link>
          </nav>
        )}

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {badge && (
            <span
              className={`hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-mono ${
                badgeTone === "amber"
                  ? "border-amber-bright/50 bg-amber/60 text-amber-bright"
                  : "border-olive-bright/30 bg-olive/55 text-ink"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  badgeTone === "amber" ? "bg-amber-bright" : "bg-olive-bright"
                }`}
              />
              {badge}
            </span>
          )}
          {onOpenTower && (
            <button
              type="button"
              onClick={onOpenTower}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-hair bg-surface hover:bg-surface-elevated text-ink text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>Open Building</span>
            </button>
          )}
          <Link
            to="/contact"
            search={ctaSearch}
            className="inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-4 py-2 rounded-lg bg-amber hover:bg-amber-deep text-ink border border-amber-bright/40 font-semibold text-xs sm:text-sm transition-colors"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          {variant === "landing" && (
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-hair bg-surface text-ink hover:bg-surface-elevated transition-colors cursor-pointer"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile drawer for landing navigation */}
      {variant === "landing" && mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-hair bg-surface/95 backdrop-blur-md px-4 py-4 space-y-3"
        >
          <div className="grid grid-cols-2 gap-2">
            {ROOMS.map((room) => (
              <Link
                key={room.id}
                to="/products/$slug"
                params={{ slug: room.routeSlug }}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-ground border border-hair text-xs font-medium text-ink"
              >
                <img
                  src={roomLogoUrl(room)}
                  alt=""
                  className="w-5 h-5 object-contain shrink-0"
                  width={20}
                  height={20}
                />
                <span className="truncate">{room.shortName}</span>
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 pt-2 border-t border-hair text-sm font-medium text-ink-muted">
            <Link to="/pricing" onClick={() => setMobileOpen(false)} className="hover:text-ink">
              Pricing
            </Link>
            <Link to="/team" onClick={() => setMobileOpen(false)} className="hover:text-ink">
              Team
            </Link>
            <Link to="/lore" onClick={() => setMobileOpen(false)} className="hover:text-ink">
              Lore
            </Link>
            <Link
              to="/contact"
              search={{}}
              onClick={() => setMobileOpen(false)}
              className="hover:text-ink"
            >
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

export function SubFooter() {
  return (
    <footer className="border-t border-hair bg-ground py-6 sm:py-10 px-4 sm:px-6">
      <div className="max-w-[1360px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6">
        <div className="flex flex-col gap-1.5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-display font-bold text-lg tracking-tight text-ink"
            aria-label="RUNINK, home"
          >
            <img
              src={BRAND_LOGO()}
              alt="Runink logo"
              className="w-7 h-7 object-contain shrink-0"
              width={28}
              height={28}
            />
            <span>
              RUNINK<span className="text-amber-bright">.</span>
            </span>
          </Link>
          <p className="text-xs text-ink-muted">
            Contact:{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-ink hover:text-amber-bright transition-colors underline underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-medium text-ink-muted"
        >
          <Link to="/" className="hover:text-ink transition-colors">
            Home
          </Link>
          <Link to="/lore" className="hover:text-ink transition-colors">
            Lore
          </Link>
          <Link to="/team" className="hover:text-ink transition-colors">
            Team
          </Link>
          <Link to="/pricing" className="hover:text-ink transition-colors">
            Pricing
          </Link>
          <Link to="/contact" search={{}} className="hover:text-ink transition-colors">
            Contact
          </Link>
          <Link to="/privacy" className="hover:text-ink transition-colors">
            Privacy
          </Link>
          <Link to="/legal" className="hover:text-ink transition-colors">
            Legal
          </Link>
        </nav>

        <span className="text-xs font-mono text-ink-muted shrink-0">© 2026 RUNINK</span>
      </div>
    </footer>
  );
}

export function SubPage({
  children,
  ...headerProps
}: {
  children: ReactNode;
} & Omit<SubHeaderProps, "onOpenTower" | "variant">) {
  return (
    <div className="min-h-screen flex flex-col bg-ground text-ink antialiased overflow-x-clip">
      <SubHeader variant="subpage" {...headerProps} />
      <main className="flex-1">{children}</main>
      <SubFooter />
    </div>
  );
}

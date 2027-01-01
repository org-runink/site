import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Building2, Check, X } from "lucide-react";
import { type RoomId } from "@/data/rooms";
import { PLAIN } from "@/data/library-metrics";
import { BRAND_LOGO, CAMPUS_DOORS, CAMPUS_IMAGE, LOBBY_DOORS } from "@/lib/assets";
import { animateDoorsOpen, animateLandingHero, animateTowerApproach } from "@/lib/motion";
import { SubFooter } from "@/components/SiteChrome";
import { CampusScene } from "@/components/CampusScene";
import { TowerCutaway } from "@/components/TowerCutaway";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Runink — Sovereign intelligence, in motion" },
      {
        name: "description",
        content:
          "Runink connects freight claims, storage, infrastructure, private computers, open-source libraries, daily workflows, and marketing inside one 7-room tower.",
      },
      { property: "og:title", content: "Runink — Sovereign intelligence, in motion" },
      {
        property: "og:description",
        content:
          "Explore the 7-room Runink Tower: FACE, BARN, TIDDE, River, RUNI, LUNA, and PULSE.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://runink.org/" },
    ],
    links: [{ rel: "canonical", href: "https://runink.org/" }],
  }),
  component: Index,
});

function Index() {
  const [selectedRoomId, setSelectedRoomId] = useState<RoomId>("face");
  const [towerModalOpen, setTowerModalOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const heroBgRef = useRef<HTMLImageElement>(null);
  const campusDoorsRef = useRef<HTMLDivElement>(null);
  const approachRef = useRef<(() => void) | null>(null);

  /** Push in on the entry port, and let the doors start while we are still moving. */
  const openTower = () => {
    if (towerModalOpen) return;
    if (!heroBgRef.current) {
      setTowerModalOpen(true);
      return;
    }
    approachRef.current?.();
    approachRef.current = animateTowerApproach(heroBgRef.current, campusDoorsRef.current, () =>
      setTowerModalOpen(true),
    );
  };

  useEffect(() => {
    if (!heroRef.current) return;
    return animateLandingHero(heroRef.current);
  }, []);

  const doorsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!towerModalOpen) {
      // Back out of the building: the campus comes back to where it was.
      approachRef.current?.();
      approachRef.current = null;
      return;
    }
    if (!doorsRef.current) return;
    const stop = animateDoorsOpen(doorsRef.current);
    return () => stop();
  }, [towerModalOpen]);

  useEffect(() => {
    if (!towerModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTowerModalOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [towerModalOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-ground text-ink antialiased overflow-x-clip">
      {/* No header here: the landing page is the picture, the footer and the
          assistant. The ways in are the buttons over the picture and the
          footer links. */}
      <main className="flex-1 flex flex-col">
        {/* Step 1: Full-Bleed Sunset Campus Hero with Interactive Tower Hotspot */}
        <section
          ref={heroRef}
          id="ecosystem"
          data-motion-hero
          // The landing page is one screen and must never scroll. flex-1 inside the
          // min-h-screen column already gives the hero every pixel the footer does
          // not use, so any floor taller than that forces a scrollbar: the old
          // 740px floor plus a 131px footer came to 871px at 1280x760, and on a
          // phone the 640px floor plus a footer that stacks to 237px came to 877px
          // in an 844px window. There is no floor now; the picture is object-cover
          // and crops, which is what it is for.
          className="relative w-full flex-1 min-h-0 flex flex-col md:block overflow-hidden border-b border-hair bg-ground"
        >
          {/*
           * THE PICTURE AREA.
           *
           * From md up this covers the section and the copy is laid over it, as
           * before. Below md it is a band of its own with a 16:9 box, and the
           * copy sits underneath on solid ground.
           *
           * The reason is the crop. object-cover scales the plate to fill its
           * box, so a 1920x1088 landscape inside a 320x505 portrait was being
           * cut to about a third of its width: a narrow vertical slice with the
           * composition gone. At 16:9 the box matches the artwork and nearly all
           * of it is shown. It also ends the collision -- the campus has its own
           * Runink sign painted on the billboard, and centred on a phone that
           * sign landed directly behind the headline, so the page appeared to
           * carry two competing logos and a headline over busy detail.
           */}
          <div className="relative w-full aspect-[2/1] sm:aspect-[16/9] shrink-0 overflow-hidden md:absolute md:inset-0 md:aspect-auto md:w-auto md:h-auto">
            <img
              ref={heroBgRef}
              data-hero-bg
              src={CAMPUS_IMAGE()}
              alt="Runink golden-hour industrial campus with the central Runink tower, logistics dock, server facility, and port terminal"
              className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
            />
            {/* The lobby's own glass leaves, painted on the same frame as the
              campus and clipped to their doorway, so they pocket into the wall
              instead of sliding across it. The doorway was measured off the
              sprite's own alpha: 36.2-41.2% across, 56.2-64.5% down. */}
            <div
              ref={campusDoorsRef}
              className="absolute inset-0 overflow-hidden pointer-events-none"
              aria-hidden="true"
            >
              <div
                data-campus-leaf="a"
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: "inset(56.2% 61.3% 35.5% 36.2%)" }}
              >
                <img
                  data-campus-glass="a"
                  src={CAMPUS_DOORS()}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </div>
              <div
                data-campus-leaf="b"
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: "inset(56.2% 58.8% 35.5% 38.7%)" }}
              >
                <img
                  data-campus-glass="b"
                  src={CAMPUS_DOORS()}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </div>
            </div>
            {/* The traffic and the banner, under the scrim and the copy. */}
            <CampusScene />

            <div
              className="campus-hero-scrim absolute inset-0 pointer-events-none"
              aria-hidden="true"
            />

            {/* Desktop Interactive Hotspot over the Main Runink Tower */}
            <button
              type="button"
              onClick={openTower}
              aria-label="Select the main Runink building to open the 7-room cutaway view"
              className="tower-hotspot hidden md:block group absolute left-[24.5%] top-[14%] w-[21.5%] h-[54%] z-20 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-bright text-left"
            >
              <div className="tower-outline w-full h-full rounded-xl relative"></div>
            </button>
          </div>

          {/* Hero Copy Overlay (Left) */}
          <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 flex flex-1 md:flex-none flex-col justify-center pt-6 pb-24 sm:pt-8 sm:pb-10 md:py-12 md:h-full pointer-events-none">
            {/* From md up the building is a target on the left, so the copy moves to
                the right half and stops sitting on top of it. */}
            <div className="max-w-[460px] md:ml-auto pointer-events-auto">
              <div
                data-hero-reveal
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface/90 border border-hair text-xs font-mono text-amber-bright mb-5"
              >
                <span className="w-2 h-2 rounded-full bg-olive-bright" />
                Your data. Your rules. Real-world answers.
              </div>

              <h1
                data-hero-reveal
                data-sheen-headline
                className="font-display font-bold text-[26px] sm:text-4xl lg:text-5xl leading-tight tracking-tight text-ink text-balance"
              >
                <span className="inline-flex items-center gap-3">
                  <img
                    src={BRAND_LOGO()}
                    alt="Runink logo"
                    className="w-10 h-10 sm:w-11 sm:h-11 object-contain shrink-0"
                    width={44}
                    height={44}
                  />
                  <span>
                    Runink<span className="text-amber-bright">.</span>
                  </span>
                </span>
                <br />
                <span className="text-amber-bright italic font-medium">
                  Every mile tells a story.
                </span>
              </h1>

              <p
                data-hero-reveal
                className="mt-3 sm:mt-4 text-[13px] sm:text-base text-ink-muted leading-relaxed text-pretty max-w-[42ch]"
              >
                A shipment overcharged. A problem nobody can trace. A warm lead still waiting for a
                reply. Click the main building to step inside and see how each room solves one real
                headache.
              </p>

              {/* Mobile Primary CTA to Open 7-Room Tower */}
              <div data-hero-reveal className="mt-4 sm:mt-6 md:hidden">
                <button
                  type="button"
                  onClick={openTower}
                  data-sheen
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-amber hover:bg-amber-deep text-ink border border-amber-bright/30 font-semibold text-sm shadow-lg transition-colors cursor-pointer"
                >
                  <span>Open 7-Room Tower</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>

              <div
                data-hero-reveal
                className="mt-3 sm:mt-5 md:mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3"
              >
                <button
                  type="button"
                  onClick={openTower}
                  data-sheen
                  className="hidden md:inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-amber hover:bg-amber-deep text-ink border border-amber-bright/40 font-semibold text-sm shadow-lg transition-colors cursor-pointer"
                >
                  <Building2 size={17} aria-hidden="true" />
                  <span>Step Inside the Building</span>
                </button>
                <Link
                  to="/contact"
                  search={{}}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-hair bg-surface/85 hover:bg-surface-elevated text-ink font-medium text-sm transition-colors"
                >
                  <span>Request a demo</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>

              {/*
               * Three measured claims, inside the hero rather than in a band
               * under it. The landing page is one screen that must not scroll,
               * so a new section below the picture is not available; these sit
               * in the space the buttons already left. They are deliberately
               * the plain-language forms from data/library-metrics.ts, with no
               * package names and no units to interpret -- the tables they come
               * from are on the RUNI page, one click away.
               */}
              <ul
                data-hero-reveal
                className="mt-4 md:mt-5 hidden sm:flex flex-wrap items-center gap-x-4 gap-y-1.5 max-w-[52ch]"
              >
                {PLAIN.map((p) => (
                  <li key={p.headline} className="flex items-center gap-1.5" title={p.short}>
                    <Check className="shrink-0 w-3.5 h-3.5 text-amber-bright" aria-hidden="true" />
                    <span className="text-[12px] leading-snug text-ink-muted">{p.headline}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* The strip that used to run along the foot of the campus picture
                is gone: the hero is the picture and the words over it, and the
                three lines it carried are said again further down the page. */}
          </div>
        </section>
      </main>

      {/* Interactive Cutaway Modal */}
      {towerModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-ground/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Inside the Runink Tower cutaway"
          onClick={() => setTowerModalOpen(false)}
          ref={doorsRef}
        >
          {/* Shutter doors: they part to let the reader in, then are gone. */}
          <div
            className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
            aria-hidden="true"
          >
            <div
              data-door="left"
              className="tower-door absolute inset-y-0 left-0 w-1/2"
              style={{ backgroundImage: `url(${LOBBY_DOORS()})` }}
            />
            <div
              data-door="right"
              className="tower-door absolute inset-y-0 right-0 w-1/2"
              style={{ backgroundImage: `url(${LOBBY_DOORS()})` }}
            />
            <div
              data-door-seam
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-amber-bright opacity-0"
            />
          </div>

          <div
            data-door-panel
            className="w-full max-w-[1200px] h-full max-h-full flex flex-col rounded-2xl bg-surface border border-amber-bright/50 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="shrink-0 px-4 sm:px-6 py-3 border-b border-hair flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={BRAND_LOGO()}
                  alt="Runink logo"
                  className="w-6 h-6 object-contain shrink-0"
                  width={24}
                  height={24}
                />
                <h2 className="font-display font-bold text-base sm:text-lg text-ink truncate">
                  Inside the Runink Tower — 7 Rooms, 7 Solutions
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setTowerModalOpen(false)}
                aria-label="Close building view"
                className="p-2 rounded-lg hover:bg-surface-elevated text-ink-muted hover:text-ink cursor-pointer shrink-0"
              >
                <X size={20} />
              </button>
            </div>
            {/* The one body. It gets whatever height is left and never scrolls:
                the cutaway inside shrinks to fit it. */}
            <div className="flex-1 min-h-0 p-3 sm:p-4 overflow-hidden">
              <TowerCutaway initialRoom={selectedRoomId} visible={towerModalOpen} />
            </div>
          </div>
        </div>
      )}

      <SubFooter />
    </div>
  );
}

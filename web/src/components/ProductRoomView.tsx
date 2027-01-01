import { Link } from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Camera,
  CheckCircle2,
  Clock,
  EyeOff,
  FileText,
  Gauge,
  Heart,
  History,
  Link2Off,
  Lock,
  Megaphone,
  Package,
  Receipt,
  Scale,
  Server,
  ShieldCheck,
  Store,
  Users,
  WifiOff,
} from "lucide-react";
import {
  ROOMS,
  roomImageUrl,
  roomLogoUrl,
  type RoomDefinition,
  type RoomEvidenceItem,
} from "@/data/rooms";
import { RoomStage } from "@/components/RoomStage";
import { ProductScreens } from "@/components/ProductScreens";
import { ProductInstall } from "@/components/ProductInstall";
import { LibraryMetrics } from "@/components/LibraryMetrics";
import { LibraryCatalog } from "@/components/LibraryCatalog";
import { PRODUCT_INSTALL } from "@/data/install";
import { ProductPricing } from "@/components/ProductPricing";
import { ROOM_STAGE } from "@/data/room-stage";
import { animateCardSwap, animateRoomStage } from "@/lib/motion";
import { SubPage } from "@/components/SiteChrome";

function EvidenceIcon({ icon, tone }: { icon: RoomEvidenceItem["icon"]; tone: "amber" | "olive" }) {
  const color = tone === "olive" ? "text-olive-bright" : "text-amber-bright";
  const cls = `shrink-0 ${color}`;
  const size = 18;
  switch (icon) {
    case "camera":
      return <Camera size={size} className={cls} aria-hidden="true" />;
    case "file":
      return <FileText size={size} className={cls} aria-hidden="true" />;
    case "receipt":
      return <Receipt size={size} className={cls} aria-hidden="true" />;
    case "scale":
      return <Scale size={size} className={cls} aria-hidden="true" />;
    case "clock":
      return <Clock size={size} className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck size={size} className={cls} aria-hidden="true" />;
    case "lock":
      return <Lock size={size} className={cls} aria-hidden="true" />;
    case "history":
      return <History size={size} className={cls} aria-hidden="true" />;
    case "box":
      return <Package size={size} className={cls} aria-hidden="true" />;
    case "speed":
      return <Gauge size={size} className={cls} aria-hidden="true" />;
    case "server":
      return <Server size={size} className={cls} aria-hidden="true" />;
    case "linkoff":
      return <Link2Off size={size} className={cls} aria-hidden="true" />;
    case "eyeoff":
      return <EyeOff size={size} className={cls} aria-hidden="true" />;
    case "wifioff":
      return <WifiOff size={size} className={cls} aria-hidden="true" />;
    case "heart":
      return <Heart size={size} className={cls} aria-hidden="true" />;
    case "users":
      return <Users size={size} className={cls} aria-hidden="true" />;
    case "store":
      return <Store size={size} className={cls} aria-hidden="true" />;
    case "campaign":
      return <Megaphone size={size} className={cls} aria-hidden="true" />;
    case "book":
      return <BookOpen size={size} className={cls} aria-hidden="true" />;
    case "check":
    default:
      return <CheckCircle2 size={size} className={cls} aria-hidden="true" />;
  }
}

const useEntranceEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function ProductRoomView({ room }: { room: RoomDefinition }) {
  const [activeCaseId, setActiveCaseId] = useState(room.cases[0]!.id);
  const [actionDone, setActionDone] = useState(false);
  const roomRootRef = useRef<HTMLDivElement>(null);
  const swapLeftRef = useRef<HTMLDivElement>(null);
  const swapRightRef = useRef<HTMLDivElement>(null);
  const stopEntryRef = useRef<(() => void) | null>(null);

  const isOlive = room.accent === "olive";
  const activeCase = room.cases.find((c) => c.id === activeCaseId) ?? room.cases[0]!;
  const logoSrc = roomLogoUrl(room);

  // Reset case & play room entry choreography on room change
  useEntranceEffect(() => {
    setActiveCaseId(room.cases[0]!.id);
    setActionDone(false);
    if (!roomRootRef.current) return;
    stopEntryRef.current?.();
    const stop = animateRoomStage(roomRootRef.current, ROOM_STAGE[room.id]);
    stopEntryRef.current = stop;
    return () => {
      stop();
    };
  }, [room]);

  const selectCase = (nextId: string) => {
    if (nextId === activeCaseId) return;
    const targets = [swapLeftRef.current, swapRightRef.current].filter(
      (el): el is HTMLDivElement => el !== null,
    );
    animateCardSwap(targets, () => {
      setActiveCaseId(nextId);
      setActionDone(false);
    });
  };

  const contactProduct = room.id === "tidde" ? "tide" : room.id;
  const secondaryTo = room.heroSecondaryHref;

  return (
    <SubPage
      crumb={`${room.roomLabel} · ${room.shortName}`}
      crumbLogo={logoSrc}
      badge={room.isOpenSource ? "Open Source · Apache-2.0" : room.floorLabel}
      badgeTone={room.accent}
      backTo="/"
      backLabel="Back to Tower"
      ctaLabel={room.isOpenSource ? "Explore Libraries" : "Request a demo"}
      ctaSearch={room.isOpenSource ? { product: "runi" } : { product: contactProduct }}
    >
      <div ref={roomRootRef}>
        {/* Hero: Full-Bleed Room Background with Dolly Entry */}
        <section
          id="room-hero"
          data-motion-hero
          className="relative w-full min-h-[560px] md:min-h-[600px] lg:h-[680px] overflow-hidden border-b border-hair bg-ground"
        >
          <img
            data-room-bg
            src={roomImageUrl(room)}
            alt={room.roomImageAlt}
            className="room-bg-motion absolute inset-0 w-full h-full object-cover object-[70%_center] md:object-center pointer-events-none select-none will-change-transform"
          />
          <div
            className="room-hero-scrim absolute inset-0 pointer-events-none"
            aria-hidden="true"
          />
          {/* The door, what lights up inside, and what arrives last. */}
          <RoomStage spec={ROOM_STAGE[room.id]} roomKey={room.id} />

          <div className="room-copy-motion relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 h-full flex flex-col justify-end md:justify-center pt-56 pb-10 md:py-14">
            <div className="max-w-[440px]">
              <div
                data-room-hud
                className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-ground/80 backdrop-blur-sm border font-mono text-[11px] sm:text-xs mb-4 ${
                  isOlive
                    ? "border-olive-bright/40 text-olive-bright"
                    : "border-amber-bright/50 text-amber-bright"
                }`}
              >
                <img
                  src={logoSrc}
                  alt={`${room.name} logo`}
                  className="w-4 h-4 object-contain shrink-0"
                  width={16}
                  height={16}
                />
                <span>
                  {room.floorLabel} · {room.name}
                </span>
              </div>

              <h1
                data-room-hud
                data-sheen-headline
                className="font-display font-bold text-3xl lg:text-4xl leading-tight tracking-tight text-ink text-balance"
              >
                {room.heroHeadlineTop}
                <br />
                <span className={isOlive ? "text-olive-bright" : "text-amber-bright"}>
                  {room.heroHeadlineAccent}
                </span>
              </h1>

              <p
                data-room-hud
                className="mt-4 text-sm lg:text-base text-ink/90 leading-relaxed text-pretty"
              >
                {room.heroBody}
              </p>

              <div data-room-hud className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={room.heroPrimaryHref}
                  data-sheen
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-sm shadow-lg transition-colors border ${
                    isOlive
                      ? "bg-olive hover:bg-olive/90 text-ink border-olive-bright/35"
                      : "bg-amber hover:bg-amber-deep text-ink border-amber-bright/40"
                  }`}
                >
                  <span>{room.heroPrimaryCta}</span>
                </a>

                {room.heroSecondaryExternal ? (
                  <a
                    href={secondaryTo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-hair bg-ground/85 backdrop-blur-sm hover:bg-surface-elevated text-ink font-semibold text-sm transition-colors"
                  >
                    <span>{room.heroSecondaryCta}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    search={{
                      product: contactProduct,
                      intent: room.id === "face" ? "invoices" : "demo",
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-hair bg-ground/85 backdrop-blur-sm hover:bg-surface-elevated text-ink font-semibold text-sm transition-colors"
                  >
                    <span>{room.heroSecondaryCta}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                )}

                {/*
                 * Products a reader can run themselves carry their steps two
                 * thirds of the way down the page, which is past four sections
                 * and, in practice, past the reader: the commands were there
                 * and nobody found them. This jumps straight to them.
                 */}
                {PRODUCT_INSTALL[room.id] ? (
                  <a
                    href="#install"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-hair bg-ground/85 backdrop-blur-sm hover:bg-surface-elevated text-ink font-semibold text-sm transition-colors"
                  >
                    <span>{room.isOpenSource ? "Quick start" : "Install it yourself"}</span>
                    <ArrowDown size={16} aria-hidden="true" />
                  </a>
                ) : null}
              </div>

              <p data-room-hud className="mt-4 font-mono text-[11px] text-ink-muted">
                {room.heroFootnote}
              </p>
            </div>
          </div>
        </section>

        {/* Quick Room Switcher Strip */}
        <section className="border-b border-hair bg-ground/90">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 overflow-x-auto">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted shrink-0 mr-1">
              Tower rooms:
            </span>
            {ROOMS.map((r) => {
              const active = r.id === room.id;
              return (
                <Link
                  key={r.id}
                  to="/products/$slug"
                  params={{ slug: r.routeSlug }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium shrink-0 transition-colors ${
                    active
                      ? r.accent === "olive"
                        ? "bg-olive border-olive-bright/40 text-ink"
                        : "bg-amber border-amber-bright/40 text-ink"
                      : "bg-surface border-hair text-ink-muted hover:text-ink hover:bg-surface-elevated"
                  }`}
                >
                  <img
                    src={roomLogoUrl(r)}
                    alt=""
                    className="w-4 h-4 object-contain shrink-0"
                    width={16}
                    height={16}
                  />
                  <span>{r.shortName}</span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* The tool's own screens, for the rooms that have them. */}
        <ProductScreens room={room.id} accent={isOlive ? "olive" : "amber"} />

        {/* Active Room Status Strip / Interactive Hotspot Cards */}
        <section className="border-b border-hair bg-surface/40">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-7">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`font-mono text-xs uppercase tracking-wider ${
                    isOlive ? "text-olive-bright" : "text-amber-bright"
                  }`}
                >
                  {room.stripTitle}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-olive/55 border border-olive-bright/25 font-mono text-[11px] text-olive-bright">
                  {room.stripBadge}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-6">
                {room.stripStats.map((stat) => (
                  <div key={stat.label} className="flex items-baseline gap-2">
                    <span className="font-mono text-xs text-ink-muted">{stat.label}</span>
                    <span
                      className={`font-display font-bold text-xl tabular-nums ${
                        stat.accent === "olive"
                          ? "text-olive-bright"
                          : stat.accent === "amber"
                            ? "text-amber-bright"
                            : "text-ink"
                      }`}
                    >
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {room.stripItems.map((item) => {
                const isSelected = activeCaseId === item.caseId;
                return (
                  <button
                    key={item.title}
                    type="button"
                    data-room-hotspot
                    onClick={() => {
                      selectCase(item.caseId);
                      document
                        .getElementById(room.deskSectionId)
                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className={`text-left px-4 py-3.5 rounded-xl bg-ground border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? item.tone === "olive"
                          ? "border-olive-bright/60"
                          : "border-amber-bright/60"
                        : "border-hair hover:border-amber-bright/45"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-ink truncate">{item.title}</div>
                      <div className="font-mono text-xs text-ink-muted mt-0.5">{item.meta}</div>
                    </div>
                    <span
                      className={`font-mono text-sm font-bold tabular-nums shrink-0 ${
                        item.tone === "olive" ? "text-olive-bright" : "text-amber-bright"
                      }`}
                    >
                      {item.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Dedicated Open-Source Framing Banner for RUNI */}
        {room.isOpenSource && room.openSourceMeta && (
          <section className="border-b border-hair bg-olive/15">
            <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 mb-8">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-olive border border-olive-bright/30 font-mono text-xs text-ink mb-4">
                    <span>Open-Source Room · {room.openSourceMeta.license}</span>
                  </div>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
                    Built in the open, separate from commercial products.
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                    {room.openSourceMeta.summary}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <a
                    href={room.openSourceMeta.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-olive hover:bg-olive/90 text-ink border border-olive-bright/30 font-semibold text-sm transition-colors"
                  >
                    <span>Source on GitHub</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <a
                    href={room.openSourceMeta.docs}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-hair bg-surface hover:bg-surface-elevated text-ink font-semibold text-sm transition-colors"
                  >
                    <span>Read the docs</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {room.openSourceMeta.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="rounded-xl bg-surface border border-olive-bright/25 p-5"
                  >
                    <h3 className="font-display font-bold text-base text-olive-bright">
                      {h.label}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">{h.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Interactive Desk Section */}
        <section id={room.deskSectionId} className="max-w-[1360px] mx-auto px-4 sm:px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p
                className={`font-mono text-xs uppercase tracking-widest mb-2 ${
                  isOlive ? "text-olive-bright" : "text-amber-bright"
                }`}
              >
                {room.deskEyebrow}
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
                {room.deskTitle}
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label={`Choose a sample scenario for ${room.name}`}
            >
              {room.cases.map((c) => {
                const active = c.id === activeCaseId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => selectCase(c.id)}
                    className={`px-3.5 py-2 rounded-lg font-semibold text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                      isOlive
                        ? "focus-visible:ring-olive-bright"
                        : "focus-visible:ring-amber-bright"
                    } ${
                      active
                        ? isOlive
                          ? "bg-olive text-ink border border-olive-bright/40"
                          : "bg-amber text-ink border border-amber-bright/40"
                        : "bg-surface border border-hair text-ink-muted hover:text-ink"
                    }`}
                  >
                    {c.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Scenario Story & Evidence Rows */}
            <div
              ref={swapLeftRef}
              className="lg:col-span-5 rounded-2xl bg-surface border border-hair p-6 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span
                    className={`font-mono text-xs uppercase tracking-wider ${
                      isOlive ? "text-olive-bright" : "text-amber-bright"
                    }`}
                  >
                    {activeCase.eyebrow}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber/65 border border-amber-bright/40 font-mono text-xs text-amber-bright tabular-nums">
                    {activeCase.badge}
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl text-ink leading-snug">
                  {activeCase.title}
                </h3>
                <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">{activeCase.story}</p>

                <div className="mt-5 flex flex-col gap-2.5">
                  <div className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                    {activeCase.evidenceHeading}
                  </div>
                  <div className="flex flex-col gap-2">
                    {activeCase.evidence.map((ev, idx) => (
                      <div
                        key={`${ev.label}-${idx}`}
                        className={`px-3.5 py-2.5 rounded-xl bg-ground border ${
                          idx === 0 ? "border-amber-bright/35" : "border-hair"
                        } flex items-center justify-between gap-3`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <EvidenceIcon icon={ev.icon} tone={ev.tone} />
                          <div className="text-xs min-w-0">
                            <strong className="text-ink">{ev.label}</strong>{" "}
                            <span className="text-ink-muted">· {ev.note}</span>
                          </div>
                        </div>
                        {ev.badge && (
                          <span
                            className={`font-mono text-[11px] shrink-0 ${
                              ev.tone === "olive" ? "text-olive-bright" : "text-amber-bright"
                            }`}
                          >
                            {ev.badge}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-hair/70 text-xs text-ink-muted flex items-center gap-2">
                <History size={15} className="text-olive-bright shrink-0" aria-hidden="true" />
                <span>{activeCase.pattern}</span>
              </div>
            </div>

            {/* Right: Interactive Decision Card */}
            <div
              ref={swapRightRef}
              className="lg:col-span-7 rounded-2xl bg-gradient-to-br from-surface-elevated via-surface to-ground border border-amber-bright/50 p-6 lg:p-8 flex flex-col justify-between gap-6 shadow-2xl relative overflow-hidden"
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber via-copper to-olive" />

              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-3 py-1 rounded-full bg-ground border border-hair font-mono text-xs text-ink">
                      {activeCase.cardTitle}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full border font-mono text-xs ${
                        actionDone
                          ? "bg-olive/55 border-olive-bright/30 text-olive-bright"
                          : "bg-amber/65 border-amber-bright/50 text-amber-bright"
                      }`}
                    >
                      {actionDone ? activeCase.cardStatusDone : activeCase.cardStatusDefault}
                    </span>
                  </div>
                  <span
                    className={`font-display font-bold text-2xl sm:text-3xl tabular-nums ${
                      isOlive ? "text-olive-bright" : "text-amber-bright"
                    }`}
                  >
                    {activeCase.cardMetric}
                  </span>
                </div>

                <div className="rounded-xl bg-ground/90 border border-hair p-5 flex flex-col gap-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {activeCase.meta.map((m) => (
                      <div key={m.label}>
                        <div className="font-mono text-ink-muted">{m.label}</div>
                        <div className="text-ink font-semibold mt-0.5 break-words">{m.value}</div>
                      </div>
                    ))}
                  </div>
                  <div className="pt-3 border-t border-hair/60">
                    <div className="font-mono text-xs text-ink-muted mb-1">
                      {activeCase.summaryLabel}
                    </div>
                    <p className="text-sm text-ink leading-relaxed">{activeCase.summary}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-hair/70 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-ink-muted">{activeCase.footerNote}</div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActionDone(false)}
                    className="px-4 py-2.5 rounded-lg border border-hair bg-ground hover:bg-surface-elevated text-ink-muted hover:text-ink text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {activeCase.resetLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActionDone(true)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border font-semibold text-sm shadow-lg transition-colors cursor-pointer ${
                      actionDone
                        ? "bg-olive text-ink border-olive-bright/35"
                        : isOlive
                          ? "bg-olive hover:bg-olive/90 text-ink border-olive-bright/35"
                          : "bg-amber hover:bg-amber-deep text-ink border-amber-bright/40"
                    }`}
                  >
                    <CheckCircle2 size={17} aria-hidden="true" />
                    <span>{actionDone ? activeCase.actionDoneLabel : activeCase.actionLabel}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Simple 3-Step Flow */}
        <section className="border-y border-hair bg-surface/40">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-16">
            <div className="max-w-[540px] mb-10">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-bright mb-2">
                Simple as 1, 2, 3
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
                {room.stepsTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {room.steps.map((step, i) => (
                <div
                  key={step.title}
                  className="p-6 rounded-2xl bg-surface border border-hair flex flex-col gap-3"
                >
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center font-display font-bold text-lg ${
                      i === 1
                        ? "bg-olive/55 border-olive-bright/30 text-olive-bright"
                        : "bg-amber/65 border-amber-bright/40 text-amber-bright"
                    }`}
                  >
                    {i + 1}
                  </div>
                  <h3 className="font-display font-bold text-xl text-ink">{step.title}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Questions Every Team Asks First */}
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 py-16">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-widest text-olive-bright mb-2">
              No surprises
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
              The questions every team asks first.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {room.questions.map((item, i) => (
              <div
                key={item.q}
                className="p-5 rounded-2xl bg-surface border border-hair flex flex-col gap-2"
              >
                <h3
                  className={`font-display font-bold text-base ${
                    i % 2 === 0 ? "text-amber-bright" : "text-olive-bright"
                  }`}
                >
                  {item.q}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What it costs. Last, after the work it does: the reader who has
            seen the screens and the desk is the one the price is for. */}
        {/*
         * The benchmarks the hero promises. Only the open-source room has them:
         * they are measurements of RUNI, published in its own repository, and
         * there is nothing equivalent to show for a commercial product.
         */}
        {room.isOpenSource ? <LibraryMetrics /> : null}
        {room.isOpenSource ? <LibraryCatalog /> : null}
        <ProductInstall room={room.id} accent={isOlive ? "olive" : "amber"} />

        <ProductPricing room={room.id} accent={isOlive ? "olive" : "amber"} />

        {/* Bottom CTA Band */}
        <section className="border-t border-hair bg-surface/60">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-[640px]">
              <div className="flex items-center gap-2 mb-2">
                <img
                  src={logoSrc}
                  alt={`${room.name} logo`}
                  className="w-5 h-5 object-contain shrink-0"
                  width={20}
                  height={20}
                />
                <p
                  className={`font-mono text-xs uppercase tracking-widest ${
                    isOlive ? "text-olive-bright" : "text-amber-bright"
                  }`}
                >
                  {room.ctaEyebrow}
                </p>
              </div>
              <h2 className="font-display font-bold text-3xl lg:text-4xl text-ink leading-tight">
                {room.ctaTitle}
              </h2>
              <p className="mt-3 text-base text-ink-muted leading-relaxed">{room.ctaDesc}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={`#${room.deskSectionId}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-hair bg-ground hover:bg-surface-elevated text-ink font-semibold text-sm transition-colors"
              >
                <span>{room.ctaBackLabel}</span>
              </a>
              {room.isOpenSource ? (
                <Link
                  to="/libraries"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-olive hover:bg-olive/90 text-ink border border-olive-bright/35 font-semibold text-sm shadow-lg transition-colors"
                >
                  <span>{room.ctaBtnLabel}</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  to="/contact"
                  search={{ product: contactProduct }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-amber hover:bg-amber-deep text-ink border border-amber-bright/40 font-semibold text-sm shadow-lg transition-colors"
                >
                  <span>{room.ctaBtnLabel}</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </section>
      </div>
    </SubPage>
  );
}

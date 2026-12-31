import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ROOMS, roomLogoUrl, type RoomId } from "@/data/rooms";
import { TOWER_CUTAWAY_IMAGE } from "@/lib/assets";
import { animateRoomSelect, animateTowerCutaway, animateTowerHighlight } from "@/lib/motion";

export type TowerCutawayProps = {
  /** Initial selected room ID (defaults to "face"). */
  initialRoom?: RoomId;
  /** Whether the cutaway is currently visible (used to re-trigger entrance animation inside modals). */
  visible?: boolean;
};

export function TowerCutaway({ initialRoom = "face", visible = true }: TowerCutawayProps) {
  const [selectedId, setSelectedId] = useState<RoomId>(initialRoom);
  const [hoveredId, setHoveredId] = useState<RoomId | null>(null);
  const panelRef = useRef<HTMLElement>(null);

  const navigate = useNavigate();

  /**
   * Picking a room walks into it. The panel underneath still updates on the way,
   * so the choice is visible for the moment before the room takes over, and a
   * second click on the room you are already in simply goes there.
   */
  const selectRoom = (id: RoomId) => {
    const next = ROOMS.find((r) => r.id === id);
    const go = () =>
      void navigate({ to: "/products/$slug", params: { slug: next?.routeSlug ?? id } });
    if (id === selectedId) {
      go();
      return;
    }
    animateRoomSelect(panelRef.current, next?.motion ?? "dock", () => {
      setSelectedId(id);
      go();
    });
  };
  const rootRef = useRef<HTMLDivElement>(null);

  const selectedRoom = ROOMS.find((r) => r.id === selectedId) ?? ROOMS[ROOMS.length - 1]!;

  useEffect(() => {
    if (!visible || !rootRef.current) return;
    return animateTowerCutaway(rootRef.current);
  }, [visible]);

  useEffect(() => {
    if (!visible || !rootRef.current) return;
    animateTowerHighlight(rootRef.current, hoveredId);
  }, [hoveredId, visible]);

  return (
    /*
     * Everything here fits the height it is given, and never scrolls: the
     * cutaway takes whatever is left after the room panel, and the drawing is
     * object-contain inside it, so a short window gets a smaller tower rather
     * than a scrollbar. That is why there are no min-heights on the stage.
     */
    <div ref={rootRef} className="w-full h-full min-h-0 flex flex-col gap-4">
      {/* 3D Isometric Cutaway Stage with 7 Interactive Rooms */}
      <section
        aria-label="Interactive building cutaway"
        className="relative w-full flex-1 min-h-0 flex flex-col rounded-2xl border border-hair bg-ground overflow-hidden shadow-2xl"
      >
        <div className="relative w-full flex-1 min-h-[200px]">
          <img
            src={TOWER_CUTAWAY_IMAGE()}
            alt="3D isometric cutaway of the rectangular Runink tower showing 7 rooms across 4 floors and panoramic top-floor windows"
            className="absolute inset-0 w-full h-full object-contain select-none"
          />

          {/* SVG Leader Lines connecting desktop floating cards to each room */}
          <svg
            viewBox="0 0 1000 562.5"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-10"
          >
            {ROOMS.map((room) => {
              const baseStroke =
                room.accent === "olive" ? "rgba(110, 168, 133, 0.45)" : "rgba(226, 164, 76, 0.45)";
              return (
                <polyline
                  key={room.id}
                  data-leader-line={room.id}
                  data-base-stroke={baseStroke}
                  points={room.leaderPoints}
                  fill="none"
                  stroke={baseStroke}
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              );
            })}
          </svg>

          {/* 7 Room Hotspots (always aligned to the cutaway image) */}
          {ROOMS.map((room) => {
            const isSelected = room.id === selectedId;
            const ringClass =
              room.accent === "olive"
                ? "focus-visible:ring-olive-bright"
                : "focus-visible:ring-amber-bright";
            const dotClass = room.accent === "olive" ? "bg-olive-bright" : "bg-amber-bright";
            return (
              <button
                key={`spot-${room.id}`}
                type="button"
                data-room={room.id}
                onClick={() => selectRoom(room.id)}
                onMouseEnter={() => setHoveredId(room.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(room.id)}
                onBlur={() => setHoveredId(null)}
                aria-label={`${room.roomLabel}: ${room.name}, ${room.towerSubtitle}`}
                aria-pressed={isSelected}
                style={{ left: room.hotspot.left, top: room.hotspot.top }}
                className={`tower-room-hitbox ${
                  isSelected ? "is-active" : ""
                } absolute -translate-x-1/2 -translate-y-1/2 z-20 ${room.hotspot.widthClass} ${
                  room.hotspot.heightClass
                } rounded-lg cursor-pointer flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 ${ringClass}`}
              >
                <span
                  data-hotspot-ring={room.id}
                  className={`tower-room-dot w-3 h-3 rounded-full ${dotClass} border-2 border-ground shadow-md`}
                />
              </button>
            );
          })}

          {/* 7 Floating Desktop Cards (lg and up) */}
          {ROOMS.map((room) => {
            const isSelected = room.id === selectedId;
            const isOlive = room.accent === "olive";
            const posStyle =
              room.cardPosition.side === "left"
                ? { left: "1.5%", top: room.cardPosition.top }
                : { right: "1.5%", top: room.cardPosition.top };
            return (
              <button
                key={`desk-${room.id}`}
                type="button"
                data-tower-card={room.id}
                onClick={() => selectRoom(room.id)}
                onMouseEnter={() => setHoveredId(room.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(room.id)}
                onBlur={() => setHoveredId(null)}
                style={posStyle}
                className={`tower-room-card ${
                  isSelected ? "is-active" : ""
                } hidden lg:block absolute z-20 w-[248px] text-left px-4 py-3 rounded-xl bg-surface/95 border border-hair backdrop-blur-sm cursor-pointer ${
                  isOlive
                    ? "hover:border-olive-bright/70 focus-visible:ring-olive-bright"
                    : "hover:border-amber-bright/70 focus-visible:ring-amber-bright"
                } focus-visible:outline-none focus-visible:ring-2`}
              >
                <div
                  className={`font-mono text-[10px] uppercase tracking-wider whitespace-nowrap ${
                    isOlive ? "text-olive-bright" : "text-amber-bright"
                  }`}
                >
                  {room.floorLabel}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <img
                    src={roomLogoUrl(room)}
                    alt={`${room.name} logo`}
                    className="w-7 h-7 object-contain shrink-0"
                    width={28}
                    height={28}
                  />
                  <div className="font-display font-bold text-base text-ink">{room.name}</div>
                </div>
                <div className="text-xs text-ink-muted mt-0.5">{room.towerSubtitle}</div>
              </button>
            );
          })}
        </div>

        {/* Mobile & Tablet 7-Room Selector Grid */}
        <div className="lg:hidden shrink-0 max-h-[38%] overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 border-t border-hair bg-surface/40">
          {ROOMS.map((room) => {
            const isSelected = room.id === selectedId;
            const isOlive = room.accent === "olive";
            return (
              <button
                key={`mob-${room.id}`}
                type="button"
                data-tower-card={room.id}
                onClick={() => selectRoom(room.id)}
                className={`tower-room-card ${
                  isSelected ? "is-active" : ""
                } text-left px-4 py-3 rounded-xl bg-surface/95 border border-hair cursor-pointer ${
                  isOlive
                    ? "hover:border-olive-bright/70 focus-visible:ring-olive-bright"
                    : "hover:border-amber-bright/70 focus-visible:ring-amber-bright"
                } focus-visible:outline-none focus-visible:ring-2 ${
                  room.id === "face" ? "sm:col-span-2" : ""
                }`}
              >
                <div
                  className={`font-mono text-[10px] uppercase tracking-wider ${
                    isOlive ? "text-olive-bright" : "text-amber-bright"
                  }`}
                >
                  {room.floorLabel}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <img
                    src={roomLogoUrl(room)}
                    alt={`${room.name} logo`}
                    className="w-6 h-6 object-contain shrink-0"
                    width={24}
                    height={24}
                  />
                  <div className="font-display font-bold text-sm text-ink">{room.name}</div>
                </div>
                <div className="text-xs text-ink-muted mt-0.5">{room.towerSubtitle}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Tool Space Panel */}
      <section
        ref={panelRef}
        data-room-panel
        className="shrink-0 rounded-2xl bg-surface border border-hair p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
      >
        <div className="max-w-[740px]">
          <div className="flex flex-wrap items-center gap-2.5 mb-2">
            <span
              className={`font-mono text-xs uppercase tracking-wider ${
                selectedRoom.accent === "olive" ? "text-olive-bright" : "text-amber-bright"
              }`}
            >
              {selectedRoom.towerDetailRoom}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-surface-elevated border border-hair font-mono text-[11px] text-olive-bright">
              {selectedRoom.towerDetailStatus}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <img
              src={roomLogoUrl(selectedRoom)}
              alt={`${selectedRoom.name} logo`}
              className="w-8 h-8 object-contain shrink-0"
              width={32}
              height={32}
            />
            <h3 className="font-display font-bold text-xl sm:text-2xl text-ink leading-snug">
              {selectedRoom.towerDetailTitle}
            </h3>
          </div>
          <p className="mt-2 text-sm text-ink-muted leading-relaxed">
            {selectedRoom.towerDetailDesc}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {selectedRoom.towerDetailTags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md bg-ground border border-hair font-mono text-xs text-ink-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
          <Link
            to="/products/$slug"
            params={{ slug: selectedRoom.routeSlug }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-amber hover:bg-amber-deep text-ink border border-amber-bright/40 font-semibold text-sm transition-colors"
          >
            <span>Enter {selectedRoom.shortName} Room</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          {selectedRoom.isOpenSource ? (
            <span className="font-mono text-xs text-olive-bright">
              Open-source room · Apache-2.0
            </span>
          ) : (
            <Link
              to="/contact"
              search={{ product: selectedRoom.id === "tidde" ? "tide" : selectedRoom.id }}
              className="font-mono text-xs text-ink-muted hover:text-amber-bright underline underline-offset-4 transition-colors"
            >
              Request a demo for {selectedRoom.shortName}
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}

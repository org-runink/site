import room from "@/assets/runink-pulse-room.webp.asset.json";
import pulseLogo from "@/assets/runink-logo-pulse.png.asset.json";
import { PulseCampaign } from "./PulseCampaign";

export const pulseRoomUrl = room.url;
export const pulseLogoUrl = pulseLogo.url;

/* Painting coordinates (1920×1088): frame band, wall screen, the pupitre's two monitors. */
const BAND = { x: 948, y: 98, w: 600, h: 50 };
const WALL = { x: 955, y: 168, w: 585, h: 342 };
const MONITORS = [
  { x: 1083, y: 558, w: 170, h: 78, format: "pc-wide" },
  { x: 1270, y: 558, w: 172, h: 78, format: "pc-tall" },
];
const pct = (r: { x: number; y: number; w: number; h: number }) => ({
  left: `${(r.x / 1920) * 100}%`,
  top: `${(r.y / 1088) * 100}%`,
  width: `${(r.w / 1920) * 100}%`,
  height: `${(r.h / 1088) * 100}%`,
});

/**
 * The PULSE régie, shared by the entry's last frame and the permanent
 * /products/pulse hero: dark title zone on the left, framed wall screen with
 * the PULSE band, pupitre with two monitors on the right. The same campaign
 * visual shows landscape and vertical. CSS channels (--power) default to settled.
 */
export function PulseControlRoom() {
  return (
    <div className="pulse-room" aria-hidden="true">
      <div className="pulse-frame">
        <img
          className="pulse-room-image"
          src={room.url}
          alt=""
          fetchPriority="high"
          decoding="sync"
        />
        <div className="pulse-band" style={pct(BAND)}>
          <img src={pulseLogo.url} alt="" decoding="sync" />
          <span>PULSE</span>
        </div>
        <div className="pulse-wall" style={pct(WALL)}>
          <div className="pulse-wall-wide">
            <PulseCampaign className="pc-wide" />
          </div>
          <div className="pulse-wall-tall">
            <PulseCampaign className="pc-tall" />
          </div>
        </div>
        {MONITORS.map((m) => (
          <div key={m.format} className="pulse-monitor" style={pct(m)}>
            <PulseCampaign className={m.format} />
          </div>
        ))}
      </div>
      <div className="pulse-veil" />
    </div>
  );
}

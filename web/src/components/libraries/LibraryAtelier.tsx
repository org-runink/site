import atelier from "@/assets/runink-libraries-atelier.webp.asset.json";
import libs from "@/assets/runink-logo-river_runi.png.asset.json";
import runi from "@/assets/runink-runi-logo.png.asset.json";
import { TYPED } from "@/components/entry/journeys";

export const atelierUrl = atelier.url;
export const librariesLogoUrl = libs.url;
export type AtelierFocus = "river" | "runi";

/* Painting coordinates (1920×1088): the right-hand workbench — monitor, RIVER plate on the desk, RUNI sticker on the bezel. */
const SCREEN = { x: 1448, y: 416, w: 312, h: 170 };
const PLATE = { x: 1395, y: 640, w: 132, h: 30 };
const STICKER = { x: 1690, y: 572, w: 58, h: 16 };
const pct = (r: { x: number; y: number; w: number; h: number }) => ({
  left: `${(r.x / 1920) * 100}%`,
  top: `${(r.y / 1088) * 100}%`,
  width: `${(r.w / 1920) * 100}%`,
  height: `${(r.h / 1088) * 100}%`,
});

/** Letter-by-letter reveal driven by --type (0..1), already snapped to whole characters by the entry. */
function Typed({ text }: { text: string }) {
  return (
    <span className="atelier-type" style={{ ["--n" as string]: text.length }}>
      {text}
    </span>
  );
}

/**
 * The shared open-source workbench behind the workshop door. One painting, two
 * framings: `river` is the wide shot (screen lights up, `river up`, aqua status);
 * `runi` is the push onto the same monitor (`go get runink/runi`, module tree in
 * Go blue, RUNI sticker). Used by the entry's last frame and as the full-screen
 * header of the matching /libraries section; every channel defaults to settled.
 */
export function LibraryAtelier({ focus }: { focus: AtelierFocus }) {
  return (
    <div className={`atelier atelier-${focus}`} aria-hidden="true">
      <div className="atelier-frame">
        <img className="atelier-image" src={atelier.url} alt="" decoding="sync" />
        <div className="atelier-screen" style={pct(SCREEN)}>
          <div className="atelier-screen-head">
            <img src={focus === "runi" ? runi.url : libs.url} alt="" decoding="sync" />
            {focus}
          </div>
          {focus === "river" ? (
            <pre>
              {"$ "}
              <Typed text={TYPED.river} />
              {"\n"}
              <span className="atelier-status">{"● workstation ready"}</span>
            </pre>
          ) : (
            <pre>
              {"$ "}
              <Typed text={TYPED.runi} />
              {"\n"}
              <span className="atelier-status atelier-tree">
                {"runink/runi\n├── 18 Go packages\n└── 0 dependencies"}
              </span>
            </pre>
          )}
        </div>
        {focus === "river" ? (
          <div className="atelier-plate" style={pct(PLATE)}>
            RIVER
          </div>
        ) : (
          <div className="atelier-sticker" style={pct(STICKER)}>
            RUNI
          </div>
        )}
      </div>
      <div className="atelier-veil" />
    </div>
  );
}

/** Drawn close-up of the workshop door, with its metal shutter as a separate element. Entry only. */
export function WorkshopDoor() {
  return (
    <div className="workshop-door" aria-hidden="true">
      <div className="workshop-door-opening">
        <div className="workshop-door-shutter" />
      </div>
      <div className="workshop-door-lintel" />
    </div>
  );
}

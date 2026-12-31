import terminal from "@/assets/runink-tide-terminal.webp.asset.json";
import logo from "@/assets/runink-logo-tide.png.asset.json";

export const tideTerminalUrl = terminal.url;
export const tideLogoUrl = logo.url;
/* Painting coordinates (1672×941): trolley underside, target bay and cabin sign. */
const TROLLEY_Y = 196,
  CX = 1175,
  W = 250,
  H = 112,
  LAND = 724,
  DROP = 300,
  LIFT = 230;

/**
 * The one terminal close-up, shared by the last frame of the entry and the
 * permanent /products/tide hero. Motion is read from CSS channels
 * (--slot, --align, --drop, --confirm, --lift); defaults are the settled scene.
 */
export function TideTerminal() {
  const top = LAND - H;
  return (
    <div className="tide-terminal" aria-hidden="true">
      <div className="tide-frame">
        <img
          className="tide-terminal-image"
          src={tideTerminalUrl}
          alt=""
          fetchPriority="high"
          decoding="sync"
        />
        <svg className="tide-terminal-svg" viewBox="0 0 1672 941">
          <defs>
            <linearGradient id="tide-box-light" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0" stopColor="oklch(0.15 0.03 230)" stopOpacity=".28" />
              <stop offset=".55" stopColor="oklch(0.8 0.12 60)" stopOpacity=".06" />
              <stop offset="1" stopColor="oklch(0.85 0.13 65)" stopOpacity=".22" />
            </linearGradient>
          </defs>
          <polygon
            className="tide-slot"
            points={`${CX - 150},${LAND - 22} ${CX + 150},${LAND - 22} ${CX + 172},${LAND + 26} ${CX - 172},${LAND + 26}`}
          />
          <g className="tide-hoist">
            <g className="tide-load">
              <ellipse className="tide-contact" cx={CX} cy={LAND + 4} rx={W * 0.55} ry="10" />
              <g className="tide-box">
                <rect
                  x={CX - W / 2}
                  y={top}
                  width={W}
                  height={H}
                  rx="3"
                  className="tide-box-face"
                />
                {/* Painted livery: the real TIDE logo, under the ribs and the light, so it reads as paint on steel. */}
                <image
                  href={tideLogoUrl}
                  x={CX - 92}
                  y={top + 14}
                  width="84"
                  height="84"
                  className="tide-box-logo"
                  preserveAspectRatio="xMidYMid meet"
                />
                <text x={CX + 2} y={top + 70} className="tide-box-text">
                  TIDDE
                </text>
                {Array.from({ length: 11 }, (_, i) => (
                  <path
                    key={i}
                    d={`M${CX - W / 2 + 14 + i * 22} ${top + 8}v${H - 16}`}
                    className="tide-box-rib"
                  />
                ))}
                <rect x={CX - W / 2} y={top} width={W} height={H} className="tide-box-light" />
                <rect x={CX - W / 2} y={top} width={W} height="9" className="tide-box-rail" />
                <rect
                  x={CX - W / 2}
                  y={top + H - 9}
                  width={W}
                  height="9"
                  className="tide-box-rail"
                />
              </g>
            </g>
            <g className="tide-cables">
              <rect className="tide-cable" x={CX - 52} y={TROLLEY_Y} width="3" height="1" />
              <rect className="tide-cable" x={CX + 49} y={TROLLEY_Y} width="3" height="1" />
            </g>
            <g className="tide-rig">
              <g className="tide-spreader">
                <rect
                  x={CX - W / 2 - 6}
                  y={top - 16}
                  width={W + 12}
                  height="16"
                  rx="2"
                  className="tide-spreader-bar"
                />
                <rect
                  x={CX - W / 2 - 4}
                  y={top - 4}
                  width="12"
                  height="10"
                  className="tide-spreader-lock"
                />
                <rect
                  x={CX + W / 2 - 8}
                  y={top - 4}
                  width="12"
                  height="10"
                  className="tide-spreader-lock"
                />
              </g>
            </g>
          </g>
          <g className="tide-confirm">
            <circle cx={CX} cy={top - 70} r="20" className="tide-confirm-dot" />
            <path d={`M${CX - 9} ${top - 70}l6 6 12-13`} className="tide-confirm-tick" />
          </g>
          <g className="tide-sign">
            <rect x="1484" y="296" width="178" height="48" rx="2" className="tide-sign-panel" />
            <text x="1542" y="331" className="tide-sign-text">
              TIDDE
            </text>
          </g>
        </svg>
        <img className="tide-sign-logo" src={tideLogoUrl} alt="" decoding="sync" />
      </div>
      <div className="tide-veil" />
    </div>
  );
}
export const TIDE_GEOMETRY = { TROLLEY_Y, LAND, H, DROP, LIFT };

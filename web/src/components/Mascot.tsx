import face from "@/assets/runink-face-cel.png.asset.json";
import tide from "@/assets/runink-tide-cel.png.asset.json";
import pulse from "@/assets/runink-pulse-cel.png.asset.json";
import { mascotPaths, WALK_SECONDS, type ProductId } from "./runink-products";

// Placeholder mascot renders: the puppy artwork behind these pointers is the
// identity, so only the files change, never the coordinates.
const renders: Partial<Record<ProductId, string>> = {
  face: face.url,
  tide: tide.url,
  pulse: pulse.url,
};

/**
 * A mascot walking its own leg of the loop: out, a short action at the far
 * building, then back. The contact shadow travels with it.
 */
export function Walker({ id, size = 96 }: { id: ProductId; size?: number }) {
  const href = renders[id];
  if (!href) return null;
  return (
    <g className={`walker walker-${id}`} aria-hidden="true">
      <animateMotion
        dur={`${WALK_SECONDS}s`}
        repeatCount="indefinite"
        calcMode="linear"
        path={mascotPaths[id]}
        keyPoints="0;0;1;1;0;0"
        keyTimes="0;0.1;0.45;0.55;0.9;1"
        rotate="0"
      />
      <ellipse
        className="walker-shadow"
        cx={size * 0.08}
        cy="2"
        rx={size * 0.38}
        ry={size * 0.07}
      />
      <g className="mascot-facing" style={{ animationDuration: `${WALK_SECONDS}s` }}>
        <image
          className="mascot-render"
          href={href}
          x={-size / 2}
          y={-size}
          width={size}
          height={size}
        />
      </g>
    </g>
  );
}

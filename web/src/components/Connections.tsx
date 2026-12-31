import { useEffect, useRef } from "react";
import { PLATE, products, sharedLogo, type ProductId } from "./runink-products";

/** Product-to-product links, drawn in plate pixels between the hotspot centres. */
const pt = (id: ProductId | "libs") => {
  const p = id === "libs" ? sharedLogo : products.find((q) => q.id === id)!;
  return [(p.x / 100) * PLATE.width, (p.y / 100) * PLATE.height] as const;
};

const LINKS: [ProductId | "libs", ProductId | "libs", number][] = [
  ["face", "libs", -120],
  ["libs", "pulse", -60],
  ["libs", "tide", -90],
  ["pulse", "tide", 40],
  ["face", "pulse", 160],
];

function curve(a: ProductId | "libs", b: ProductId | "libs", bend: number) {
  const [x1, y1] = pt(a);
  const [x2, y2] = pt(b);
  return `M ${x1} ${y1} Q ${(x1 + x2) / 2} ${(y1 + y2) / 2 + bend} ${x2} ${y2}`;
}

export function Connections({ paused }: { paused: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const still = paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) svg.pauseAnimations();
    else svg.unpauseAnimations();
  }, [paused]);

  return (
    <svg
      ref={ref}
      className="scene-links"
      viewBox={`0 0 ${PLATE.width} ${PLATE.height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {LINKS.map(([a, b, bend], i) => {
        const d = curve(a, b, bend);
        return (
          <g key={i}>
            <path d={d} className="link-glow" />
            <path d={d} className="link-line" />
            {[0, 1].map((k) => (
              <circle key={k} r="5" className="link-packet">
                <animateMotion
                  dur="6s"
                  begin={`${k * 3 + i * 0.6}s`}
                  repeatCount="indefinite"
                  path={d}
                  keyPoints={i % 2 ? "1;0" : "0;1"}
                  keyTimes="0;1"
                  calcMode="linear"
                />
              </circle>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

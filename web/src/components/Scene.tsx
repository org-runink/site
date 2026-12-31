import { Link } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import plate from "@/assets/runink-sunset-sign-only.webp.asset.json";
import libs from "@/assets/runink-logo-river_runi.png.asset.json";
import facilitySign from "@/assets/runink-billboard-capture-v3.png.asset.json";
import { Building } from "./Building";
import { Connections } from "./Connections";
import { PLATE, products, sharedLogo, type Product } from "./runink-products";

/**
 * Supplied Runink artwork mounted on the tower's sign panel.
 * Coordinates are plate pixels: the sign board painted in the illustration
 * The right edge recedes into the facade; project the artwork itself rather
 * than just skewing its rectangular frame.
 */
function FacilityHud() {
  return (
    <g className="facility-hud">
      <foreignObject x="621" y="374" width="248" height="72" className="facility-plaque-space">
        <div className="facility-plaque-plane">
          <img src={facilitySign.url} alt="" className="facility-plaque-art" />
        </div>
      </foreignObject>
      <path
        className="facility-neon-trace"
        d="M 621 374 L 866.7 377.8 L 866.7 436.2 L 621 444 Z"
        pathLength="100"
      />
    </g>
  );
}

/**
 * The open-source libraries share one mark, parked midway between the RIVER and
 * RUNI labels so it reads as belonging to both.
 */
function LibraryMark() {
  return (
    <Link
      to="/libraries"
      className="library-marker"
      style={{ left: `${sharedLogo.x}%`, top: `${sharedLogo.y}%`, pointerEvents: "auto" }}
      aria-label="RIVER and RUNI, the open-source libraries"
    >
      <span className="building-ring" />
      <img className="library-logo" src={libs.url} alt="" width={56} height={56} />
    </Link>
  );
}

/* ------------------------------------------------------------------- scene */

export function Scene({
  active,
  onOpen,
  onPreview,
  children,
}: {
  active: Product | null;
  onOpen: (p: Product) => void;
  onPreview?: (p: Product) => void;
  children?: ReactNode;
}) {
  // Reduced motion: keep the backdrop still, but never hide the scene.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => document.documentElement.classList.toggle("reduce-motion", query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  // Scroll and pointer depth for the backdrop.
  useEffect(() => {
    let frame = 0;
    const read = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--scroll", String(window.scrollY));
      });
    };
    const tilt = (e: PointerEvent) => {
      document.documentElement.style.setProperty(
        "--tilt-x",
        String((e.clientX / window.innerWidth - 0.5) * 2),
      );
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("pointermove", tilt, { passive: true });
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("pointermove", tilt);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={`scene-backdrop${active ? " scene-paused" : ""}`}>
      <div className="scene-stage">
        <img
          className="scene-plate"
          src={plate.url}
          alt=""
          width={PLATE.width}
          height={PLATE.height}
          fetchPriority="high"
        />

        <Connections paused={!!active} />

        <div className="scene-hotspots">
          {products.map((p) => (
            <Building
              key={p.id}
              product={p}
              active={active?.id === p.id}
              onOpen={onOpen}
              {...(onPreview ? { onPreview } : {})}
            />
          ))}
          <LibraryMark />
        </div>

        <div className="scene-grain" />
        <div className="scene-scrim" />
        {children}
      </div>

      {/* The veil sits above the plate but below the readout, so the tower
          screen stays lit while the headline keeps its contrast. */}
      <div className="hero-veil" aria-hidden="true" />

      <svg
        className="scene-hud"
        viewBox={`0 0 ${PLATE.width} ${PLATE.height}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <FacilityHud />
      </svg>
    </div>
  );
}

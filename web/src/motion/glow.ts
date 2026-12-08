import { MOTION } from "./config";
import { noop, type Stop } from "./dom";
import { createAnimatable } from "./engine";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

type Axis = (value: number, durationMs?: number) => unknown;

/**
 * A soft light that follows a mouse while it is over the hero, and fades out
 * when it leaves.
 *
 * Mouse and pen only: a touch screen has no pointer to follow. The light is one
 * fixed, click-through node added to the page when this starts and removed when
 * it stops. It moves by transform alone, so nothing reflows.
 */
export function heroGlow(root: ParentNode): Stop {
  if (!window.matchMedia(FINE_POINTER).matches) return noop;
  const hero = root.querySelector<HTMLElement>(".hero");
  if (!hero) return noop;

  const { size, opacity, followMs, fadeMs } = MOTION.glow;
  const glow = document.createElement("div");
  glow.className = "motion-glow";
  glow.setAttribute("aria-hidden", "true");
  glow.style.width = `${size}px`;
  glow.style.height = `${size}px`;
  glow.style.margin = `${-size / 2}px 0 0 ${-size / 2}px`;
  document.body.appendChild(glow);

  const rig = createAnimatable(glow, {
    x: followMs,
    y: followMs,
    opacity: fadeMs,
    ease: MOTION.followEase,
  });
  const axes = rig as unknown as Record<"x" | "y" | "opacity", Axis>;
  let shown = false;

  const show = (on: boolean) => {
    if (on === shown) return;
    shown = on;
    axes.opacity(on ? opacity : 0);
  };
  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    const rect = hero.getBoundingClientRect();
    const inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    if (inside) {
      axes.x(event.clientX);
      axes.y(event.clientY);
    }
    show(inside);
  };
  const onLeave = () => show(false);

  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  window.addEventListener("blur", onLeave);

  return () => {
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    window.removeEventListener("blur", onLeave);
    rig.revert();
    glow.remove();
  };
}

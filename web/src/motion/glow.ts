import { MOTION } from "./config";
import { noop, type Stop } from "./dom";
import { createAnimatable } from "./engine";
import { glowSize, onWidthChange } from "./fit";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
/** The old home hero, and any redesign surface that opts in (landing hero, product rooms). */
const HERO = ".hero, [data-motion-hero]";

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
  const hero = root.querySelector<HTMLElement>(HERO);
  if (!hero) return noop;

  const { opacity, followMs, fadeMs } = MOTION.glow;
  const resize = (width: number) => {
    const size = glowSize(width);
    glow.style.width = `${size}px`;
    glow.style.height = `${size}px`;
    glow.style.margin = `${-size / 2}px 0 0 ${-size / 2}px`;
  };
  const glow = document.createElement("div");
  glow.className = "motion-glow";
  glow.setAttribute("aria-hidden", "true");
  resize(window.innerWidth);
  document.body.appendChild(glow);
  const stopWidth = onWidthChange(resize);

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
    stopWidth();
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    window.removeEventListener("blur", onLeave);
    rig.revert();
    glow.remove();
  };
}

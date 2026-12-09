import { MOTION } from "./config";
import { noop, restore, type Stop } from "./dom";
import { createAnimatable } from "./engine";
import { fit, onWidthChange } from "./fit";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

type Axis = (value: number, durationMs?: number) => unknown;
type Rig = ReturnType<typeof createAnimatable>;

/** Anime.js hands back an object with one method per animated property. */
function axesOf(rig: Rig): { x: Axis; y: Axis } {
  const bag = rig as unknown as Record<string, Axis>;
  return { x: bag["x"] as Axis, y: bag["y"] as Axis };
}

/**
 * Buttons marked data-motion="magnetic" lean a few pixels toward a nearby
 * pointer and settle back when it leaves.
 *
 * Mouse and trackpad only: on a touch screen there is no hover to lean toward.
 * It moves only the transform, never the layout, and it never touches focus, so
 * keyboard use and the focus ring behave exactly as without it.
 */
export function magneticButtons(root: ParentNode): Stop {
  if (!window.matchMedia(FINE_POINTER).matches) return noop;
  const buttons = Array.from(root.querySelectorAll<HTMLElement>('[data-motion="magnetic"]'));
  if (buttons.length === 0) return noop;

  const { followMs, settleMs, radius, pull, max } = MOTION.magnet;
  const rigs = buttons.map((el) => {
    const rig = createAnimatable(el, { x: followMs, y: followMs, ease: MOTION.followEase });
    return { el, rig, ...axesOf(rig), atRest: true };
  });

  let reach = fit(max, window.innerWidth);
  const stopWidth = onWidthChange((width) => {
    reach = fit(max, width);
  });
  const clamp = (n: number) => Math.max(-reach, Math.min(reach, n));
  let frame = 0;
  let pointer: { x: number; y: number } | null = null;

  const update = () => {
    frame = 0;
    for (const rig of rigs) {
      const rect = rig.el.getBoundingClientRect();
      if (!pointer || rect.width === 0) {
        if (!rig.atRest) {
          rig.x(0, settleMs);
          rig.y(0, settleMs);
          rig.atRest = true;
        }
        continue;
      }
      const dx = pointer.x - (rect.left + rect.width / 2);
      const dy = pointer.y - (rect.top + rect.height / 2);
      const outX = Math.max(Math.abs(dx) - rect.width / 2, 0);
      const outY = Math.max(Math.abs(dy) - rect.height / 2, 0);
      if (Math.hypot(outX, outY) > radius) {
        if (!rig.atRest) {
          rig.x(0, settleMs);
          rig.y(0, settleMs);
          rig.atRest = true;
        }
        continue;
      }
      rig.x(clamp(dx * pull));
      rig.y(clamp(dy * pull));
      rig.atRest = false;
    }
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    pointer = { x: event.clientX, y: event.clientY };
    schedule();
  };
  const onLeave = () => {
    pointer = null;
    schedule();
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  window.addEventListener("blur", onLeave);

  return () => {
    stopWidth();
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    window.removeEventListener("blur", onLeave);
    if (frame) cancelAnimationFrame(frame);
    rigs.forEach((item) => item.rig.revert());
    restore(buttons);
  };
}

import { MOTION } from "./config";
import { noop, restore, type Stop } from "./dom";
import { createAnimatable } from "./engine";
import { fit, onWidthChange } from "./fit";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

type Axis = (value: number, durationMs?: number) => unknown;
type Rig = ReturnType<typeof createAnimatable>;

function axesOf(rig: Rig): { x: Axis; y: Axis } {
  const bag = rig as unknown as Record<string, Axis>;
  return { x: bag["x"] as Axis, y: bag["y"] as Axis };
}

/**
 * Depth on a room: the background picture leans a few pixels against the pointer
 * and the cards above it lean the same way but less far, so the view reads as a
 * place with distance in it rather than a flat picture.
 *
 * Marked with data-motion-parallax, whose value is the layer's depth: 1 is the
 * picture at the back, 0.2 a card near the front. The background leans *against*
 * the pointer and the near layers lean *with* it, which is what gives the sense
 * of looking into the room rather than at it.
 *
 * Mouse and pen only: a touch screen has no pointer to lean toward. It starts
 * only after the entrance timeline has finished, so the two never write the same
 * transform at once, and it moves transforms alone, so nothing reflows.
 */
export function roomParallax(root: ParentNode): Stop {
  if (!window.matchMedia(FINE_POINTER).matches) return noop;
  const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-motion-parallax]"));
  if (layers.length === 0) return noop;

  const { max, followMs, settleMs, after } = MOTION.parallax;
  let reach = fit(max, window.innerWidth);
  const stopWidth = onWidthChange((width) => {
    reach = fit(max, width);
  });

  const rigs = layers.map((el) => {
    const depth = Number(el.getAttribute("data-motion-parallax")) || 1;
    const rig = createAnimatable(el, { x: followMs, y: followMs, ease: MOTION.followEase });
    return { el, rig, ...axesOf(rig), depth, atRest: true };
  });

  let frame = 0;
  let pointer: { x: number; y: number } | null = null;
  let live = false;

  const update = () => {
    frame = 0;
    for (const rig of rigs) {
      if (!pointer) {
        if (!rig.atRest) {
          rig.x(0, settleMs);
          rig.y(0, settleMs);
          rig.atRest = true;
        }
        continue;
      }
      // -1..1 from the middle of the screen, times this layer's depth.
      const nx = (pointer.x / window.innerWidth) * 2 - 1;
      const ny = (pointer.y / window.innerHeight) * 2 - 1;
      // The far layer moves against the pointer, the near ones with it.
      const sign = rig.depth >= 1 ? -1 : 1;
      rig.x(nx * reach * rig.depth * sign);
      rig.y(ny * reach * rig.depth * sign * 0.6);
      rig.atRest = false;
    }
  };
  const schedule = () => {
    if (live && !frame) frame = requestAnimationFrame(update);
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

  // Let the entrance finish before depth takes over the same transforms.
  const start = window.setTimeout(() => {
    live = true;
  }, after);

  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  window.addEventListener("blur", onLeave);

  return () => {
    window.clearTimeout(start);
    stopWidth();
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    window.removeEventListener("blur", onLeave);
    if (frame) cancelAnimationFrame(frame);
    rigs.forEach((item) => item.rig.revert());
    restore(layers);
  };
}

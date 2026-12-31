import { MOTION } from "./config";
import { noop, type Stop } from "./dom";
import { animate } from "./engine";
import { onWidthChange } from "./fit";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

type Pass = { box: HTMLElement; animation: { pause: () => unknown } };

/**
 * One band of light crossing an element, once.
 *
 * The band lives in a throwaway box laid over the element, in page coordinates so
 * it scrolls with the page, and the box is removed when the pass ends. The
 * element itself is never touched: nothing in the page changes, no layout moves,
 * and a page without this code has no trace of it.
 */
function sweep(el: HTMLElement, delay: number, passes: Set<Pass>): boolean {
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return false;

  /*
   * The box is laid over the element but parented to the body, so it is not
   * subject to the element's own opacity. On a room page the headline is held
   * at opacity 0 until the entrance brings it in, and a band swept over it then
   * paints a bare grey rectangle on the artwork where the words are not yet
   * showing. So: no light over something that is not being shown.
   */
  const shown = getComputedStyle(el).opacity;
  if (shown !== "" && Number(shown) < 0.9) return false;

  const box = document.createElement("span");
  box.className = "motion-sheen";
  box.setAttribute("aria-hidden", "true");
  box.style.left = `${rect.left + window.scrollX}px`;
  box.style.top = `${rect.top + window.scrollY}px`;
  box.style.width = `${rect.width}px`;
  box.style.height = `${rect.height}px`;
  box.style.borderRadius = getComputedStyle(el).borderRadius;

  const bandWidth = rect.width * MOTION.sheen.band;
  const band = document.createElement("span");
  band.className = "motion-sheen-band";
  band.style.width = `${bandWidth}px`;
  box.appendChild(band);
  document.body.appendChild(box);

  const { duration, peak } = MOTION.sheen;
  const pass: Pass = {
    box,
    animation: animate(band, {
      translateX: [-bandWidth, rect.width],
      opacity: [
        { to: peak, duration: duration * 0.45 },
        { to: 0, duration: duration * 0.55 },
      ],
      duration,
      delay,
      ease: "inOut(2)",
      onComplete: () => {
        box.remove();
        passes.delete(pass);
      },
    }),
  };
  passes.add(pass);
  return true;
}

/**
 * Light passes over the home headline a moment after the hero has arrived, and
 * over each primary button (marked data-sheen) when a mouse enters it.
 */
export function sheen(root: ParentNode): Stop {
  const passes = new Set<Pass>();
  const timers: number[] = [];
  const cleanups: Array<() => void> = [];

  const headline = root.querySelector<HTMLElement>(".hero h1, [data-sheen-headline]");
  if (headline) {
    /*
     * On the home page the headline is there by heroDelay. On a room page it is
     * still being brought in by the room's entrance, which runs longer than the
     * sheen's own delay, so the pass is retried a few times rather than lost.
     */
    let tries = 0;
    const tryHeadline = () => {
      if (sweep(headline, 0, passes)) return;
      if (++tries > 4) return;
      timers.push(window.setTimeout(tryHeadline, 500));
    };
    timers.push(window.setTimeout(tryHeadline, MOTION.sheen.heroDelay));
  }

  if (window.matchMedia(FINE_POINTER).matches) {
    for (const button of Array.from(root.querySelectorAll<HTMLElement>("[data-sheen]"))) {
      let busy = false;
      const enter = (event: PointerEvent) => {
        if (busy || (event.pointerType !== "mouse" && event.pointerType !== "pen")) return;
        busy = true;
        sweep(button, 0, passes);
        timers.push(window.setTimeout(() => (busy = false), MOTION.sheen.duration));
      };
      button.addEventListener("pointerenter", enter);
      cleanups.push(() => button.removeEventListener("pointerenter", enter));
    }
  }

  if (timers.length === 0 && cleanups.length === 0) return noop;
  // A pass was measured for the old width: end it rather than let it sweep the wrong box.
  const stopWidth = onWidthChange(() => {
    for (const pass of passes) {
      pass.animation.pause();
      pass.box.remove();
    }
    passes.clear();
  });
  return () => {
    stopWidth();
    timers.forEach((t) => window.clearTimeout(t));
    cleanups.forEach((fn) => fn());
    for (const pass of passes) {
      pass.animation.pause();
      pass.box.remove();
    }
    passes.clear();
  };
}

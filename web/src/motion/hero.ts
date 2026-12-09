import { MOTION } from "./config";
import { noop, restore, type Stop } from "./dom";
import { createTimeline, set } from "./engine";
import { fit } from "./fit";

const STEPS = [".sovereign-label", "h1", ".hero-copy > p", ".home-hero-actions"] as const;

/**
 * The home page's first view, in five moves: the label, the headline, the line
 * under it, the two buttons, and the strip along the bottom.
 *
 * The starting state is set at the instant of playing, never in the stylesheet,
 * so a page without JavaScript, or before this runs, is the finished page. Only
 * opacity and transform change, so nothing on the page moves to make room: no
 * layout shift.
 */
export function heroEntrance(root: ParentNode): Stop {
  const hero = root.querySelector<HTMLElement>(".hero");
  if (!hero) return noop;

  const steps = STEPS.map((selector) => hero.querySelector<HTMLElement>(selector)).filter(
    (el): el is HTMLElement => el !== null,
  );
  const bottom = hero.querySelector<HTMLElement>(".hero-bottom");
  const everything = bottom ? [...steps, bottom] : steps;
  if (everything.length === 0) return noop;

  set(everything, { opacity: 0, translateY: fit(MOTION.distance.hero, window.innerWidth) });

  const timeline = createTimeline({
    defaults: { ease: MOTION.ease, duration: MOTION.duration.hero },
    onComplete: () => restore(everything),
  });
  steps.forEach((el, i) => {
    timeline.add(el, { opacity: 1, translateY: 0 }, i * MOTION.stagger.hero);
  });
  if (bottom) {
    timeline.add(bottom, { opacity: 1, translateY: 0 }, steps.length * MOTION.stagger.hero);
  }

  return () => {
    timeline.pause();
    restore(everything);
  };
}

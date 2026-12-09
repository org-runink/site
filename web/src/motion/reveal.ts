import { MOTION } from "./config";
import { childrenOf, noop, restore, type Stop } from "./dom";
import { animate, set, stagger } from "./engine";
import { fit } from "./fit";

/**
 * A group that has an order (the loop's four steps, the three principles, the
 * product tabs) arrives one child after another the first time any of it is on
 * screen, and is then left alone.
 *
 * Nothing is hidden until the moment it plays. An element the reader never
 * scrolls to stays exactly as drawn.
 */
export function revealGroups(root: ParentNode): Stop {
  const groups = Array.from(root.querySelectorAll<HTMLElement>('[data-motion="reveal"]'));
  if (groups.length === 0 || !("IntersectionObserver" in window)) return noop;

  const touched = new Set<HTMLElement>();
  const running: Array<{ pause: () => unknown }> = [];

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        const items = childrenOf(entry.target as HTMLElement);
        if (items.length === 0) continue;
        items.forEach((item) => touched.add(item));
        set(items, { opacity: 0, translateY: fit(MOTION.distance.reveal, window.innerWidth) });
        running.push(
          animate(items, {
            opacity: 1,
            translateY: 0,
            duration: MOTION.duration.reveal,
            ease: MOTION.ease,
            delay: stagger(MOTION.stagger.reveal),
            onComplete: () => restore(items),
          }),
        );
      }
    },
    { threshold: MOTION.reveal.threshold, rootMargin: MOTION.reveal.rootMargin },
  );
  groups.forEach((group) => observer.observe(group));

  return () => {
    observer.disconnect();
    running.forEach((a) => a.pause());
    restore(touched);
  };
}

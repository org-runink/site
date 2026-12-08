import { MOTION } from "./config";
import { noop, restore, type Stop } from "./dom";
import { animate, set } from "./engine";

/**
 * The sign on the tower powers on once: it stutters up to full brightness, the
 * way a real neon tube does, and then the stylesheet's slow breathing and the
 * travelling trace carry on as before.
 *
 * Only the opacity of the plaque's own frame is touched. The breathing is a CSS
 * filter on the picture inside it, so the two never fight over a property.
 */
export function neonPowerOn(root: ParentNode): Stop {
  const sign = root.querySelector<SVGElement>(".facility-plaque-space");
  if (!sign) return noop;

  set(sign, { opacity: 0 });
  const animation = animate(sign, {
    opacity: MOTION.neon.steps.map((to) => ({ to })),
    duration: MOTION.duration.neonFlicker,
    delay: MOTION.neon.delay,
    ease: "linear",
    onComplete: () => restore([sign]),
  });

  return () => {
    animation.pause();
    restore([sign]);
  };
}

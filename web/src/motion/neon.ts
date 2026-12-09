import { MOTION } from "./config";
import { noop, restore, type Stop } from "./dom";
import { animate, set } from "./engine";
import { glintSizes, inViewport } from "./fit";

/**
 * A handful of sparks thrown off the sign as it comes up to full brightness.
 *
 * They are plain nodes added for the moment and removed when it ends: no canvas,
 * nothing left behind. Their places are worked out from the sign's own edge, not
 * chosen at random, so the same page throws the same sparks every time.
 */
function glints(sign: Element): Stop {
  const rect = sign.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return noop;
  // A sign scrolled or dragged out of view throws no sparks at nothing.
  if (!inViewport(rect, window.innerWidth, window.innerHeight)) return noop;

  const { count, duration, stagger: gap, after } = MOTION.glint;
  const { spread, size } = glintSizes(rect.width);
  const nodes = Array.from({ length: count }, (_, i) => {
    const node = document.createElement("i");
    node.className = "motion-glint";
    node.setAttribute("aria-hidden", "true");
    node.style.width = `${size}px`;
    node.style.height = `${size}px`;
    node.style.margin = `${-size / 2}px 0 0 ${-size / 2}px`;
    node.style.left = `${rect.left + window.scrollX + (rect.width * (i + 0.5)) / count}px`;
    node.style.top = `${rect.top + window.scrollY + (i % 2 === 0 ? 0 : rect.height)}px`;
    document.body.appendChild(node);
    return node;
  });

  const drop = () => nodes.forEach((node) => node.remove());
  const animations = nodes.map((node, i) =>
    animate(node, {
      translateY: i % 2 === 0 ? -spread : spread,
      translateX: (i - (count - 1) / 2) * (spread / count),
      scale: [
        { to: 1, duration: duration * 0.35 },
        { to: 0, duration: duration * 0.65 },
      ],
      opacity: [
        { to: 1, duration: duration * 0.2 },
        { to: 0, duration: duration * 0.8 },
      ],
      delay: MOTION.neon.delay + after + i * gap,
      ease: MOTION.ease,
      onComplete: () => {
        node.remove();
      },
    }),
  );

  return () => {
    animations.forEach((a) => a.pause());
    drop();
  };
}

/**
 * The sign on the tower powers on once: it stutters up to full brightness, the
 * way a real neon tube does, throws a few sparks, and then the stylesheet's slow
 * breathing and the travelling trace carry on as before.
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
  const stopGlints = glints(sign);

  return () => {
    animation.pause();
    stopGlints();
    restore([sign]);
  };
}

/**
 * Every timing, distance and easing the motion layer uses, in one place.
 *
 * Tune the feel of the whole site here. Nothing else in src/motion hard-codes a
 * number. The values follow the old site's DESIGN.md: one decisive ease-out with
 * no overshoot, 120 ms for a state change, 200 ms for a transition, 320 ms for an
 * entrance. The hero and the reveals run a little longer because they carry more
 * distance, but they use the same curve, so the site moves at one speed.
 */
export const MOTION = {
  /** One curve for everything that enters. Decisive, no overshoot. */
  ease: "cubicBezier(.2, 0, 0, 1)",
  /** Pointer-follow easing for the magnetic buttons (Anime.js "out(3)" curve). */
  followEase: "out(3)",

  duration: {
    state: 120,
    transition: 200,
    enter: 320,
    hero: 720,
    reveal: 640,
    neonFlicker: 1400,
  },

  /** Gap between siblings, in milliseconds. */
  stagger: {
    hero: 90,
    reveal: 80,
  },

  /** How far an element travels while it arrives, in pixels. */
  distance: {
    hero: 18,
    reveal: 24,
  },

  /**
   * When a reveal fires. Threshold 0 plus a margin, never a fraction of the
   * element: a fraction can never be reached by an element taller than the
   * screen, and then it would never appear.
   */
  reveal: {
    threshold: 0,
    rootMargin: "0px 0px -8% 0px",
  },

  magnet: {
    /** Pointer distance from the button's edge at which the pull starts. */
    radius: 90,
    /** Share of the pointer's offset the button follows. */
    pull: 0.22,
    /** Furthest the button may travel from rest, in pixels. */
    max: 10,
    /** How long the button takes to follow, and to settle back. */
    followMs: 240,
    settleMs: 520,
  },

  /** The sign powers on: opacity steps, first to last, ending at full. */
  neon: {
    steps: [0.15, 1, 0.35, 1, 0.7, 1],
    /** Wait after load before the sign powers on. */
    delay: 400,
  },
} as const;

export type MotionConfig = typeof MOTION;

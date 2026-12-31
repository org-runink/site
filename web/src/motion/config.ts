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

  /**
   * How distances follow the screen. Distances below are written for a screen
   * `reference` pixels wide and shrink in proportion on narrower ones, never past
   * `floor` of their written size. `debounceMs` is the quiet period after a resize.
   */
  fit: {
    reference: 1280,
    floor: 0.5,
    debounceMs: 150,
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

  /** A band of light passes once over the headline and the primary buttons. */
  sheen: {
    /** Wait after the hero has arrived before the headline is swept. */
    heroDelay: 900,
    /** How long one pass takes, headline and button alike. */
    duration: 1100,
    /** Width of the band as a share of the thing it crosses. */
    band: 0.35,
    /** Peak opacity of the band. */
    peak: 0.55,
  },

  /** A soft light that follows a mouse over the hero. Mouse and pen only. */
  glow: {
    /** Widest the light gets, in pixels; on a narrow screen it is a share of the width. */
    size: 360,
    min: 160,
    share: 0.3,
    opacity: 0.4,
    followMs: 420,
    fadeMs: 360,
  },

  /** Sparks thrown when the sign powers on: a handful of nodes, then gone. */
  glint: {
    count: 9,
    /** How far a spark travels from the sign's edge, in pixels, at most. */
    spread: 56,
    size: 6,
    /** Reach as a share of the sign's own width, with a floor, so a small sign is not buried. */
    signShare: 0.4,
    minSpread: 12,
    minSize: 3,
    duration: 900,
    stagger: 70,
    /** Wait after the power-on starts: the first full-brightness step. */
    after: 560,
  },

  /**
   * Depth on the big background pictures: the picture leans a few pixels against
   * the pointer, the layers above it lean with it but less far. Mouse and pen
   * only, and only once the entrance has finished, so the two never fight over
   * the same transform.
   */
  parallax: {
    /** Furthest a layer travels from rest, in pixels, at depth 1. */
    max: 16,
    /** How long a layer takes to follow the pointer, and to settle back. */
    followMs: 700,
    settleMs: 900,
    /** Wait before depth takes over from the entrance timeline. */
    after: 900,
  },

  /** The sign powers on: opacity steps, first to last, ending at full. */
  neon: {
    steps: [0.15, 1, 0.35, 1, 0.7, 1],
    /** Wait after load before the sign powers on. */
    delay: 400,
  },
} as const;

export type MotionConfig = typeof MOTION;

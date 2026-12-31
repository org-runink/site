// The staging layer for a room's entrance.
//
// Each room ships as a background plus a set of transparent layers cut from the
// same 1376x768 frame, so the things a room is about - a shutter, a rack of
// servers, a log in the water, a map on a table - can move and light up on their
// own. Everything here is expressed in IMAGE space, as percentages of the room
// picture itself, never of the box it is drawn in: the picture is object-cover
// and is cropped differently at every window size, so anchorInImage() in
// RoomStage.tsx maps these back to pixels and keeps a door leaf on its doorway.

import type { RoomId } from "./rooms";

/** How the way into a room opens. */
export type DoorKind = "roller" | "double" | "elevator" | "window" | "vault";

/**
 * The way in. With `file` it is the painted doors from the artwork, clipped to
 * their own opening and slid out of it, so they pocket into the wall instead of
 * sliding across it. Without `file` the CSS panels in styles.css stand in, which
 * is what the rooms whose artwork has no door in shot use.
 */
export type Barrier = {
  kind: DoorKind;
  file?: string;
  /** The opening in image space: [x1, y1, x2, y2] as percentages. */
  box?: [number, number, number, number];
  /** Where the two leaves meet, as a percentage across the frame. */
  split?: number;
  duration: number;
};

/** A layer that arrives on its own. */
export type Arrival = {
  file: string;
  motion: "fade" | "enter" | "jump" | "rise";
  /** Where it comes from, in frame percentages, for enter and jump. */
  from?: { x?: number; y?: number; rotate?: number; scale?: number };
  at: number;
  duration: number;
  /**
   * A second move once it has arrived: lean out, hold, then come back. The
   * crane uses it to reach over and set the book down, so the arm is seen to
   * place it instead of standing still while the book travels on its own.
   *
   * `origin` is the pivot as a CSS transform-origin on the LAYER box. The layer
   * is object-cover, so it is measured on the rendered page, not off the art.
   */
  place?: {
    rotate: number;
    origin: string;
    at: number;
    out: number;
    hold: number;
    back: number;
  };
};

/** Layers that come on one at a time, in order. */
export type Reveal = {
  files: string[];
  at: number;
  step: number;
  duration: number;
  /** pop scales up as it lands; fade just arrives. */
  motion?: "fade" | "pop";
};

export type RoomStageSpec = {
  /** Background file stem under public/images. */
  bg: string;
  barrier: Barrier;
  reveal?: Reveal;
  arrivals?: Arrival[];
};

/*
 * Geometry below was measured off the artwork, not estimated: each door's
 * `box` and `split` come from the alpha bounding box of its own sprite with the
 * alpha thresholded at 60%, because the raw bounding box of every one of these
 * layers is the whole frame - they carry faint anti-aliased glow into the
 * corners, which makes an unthresholded measurement useless.
 */
export const ROOM_STAGE: Record<RoomId, RoomStageSpec> = {
  // The cargo shutter rolls up, and the dog wheels the dolly in through it.
  face: {
    bg: "room-face-bg",
    barrier: {
      kind: "roller",
      file: "room-face-door",
      box: [76.6, 18.0, 94.1, 68.1],
      duration: 950,
    },
    arrivals: [
      // It ends at 32-52% across, and the doorway it comes through is at 85%,
      // so it travels in from the right rather than fading in on the spot.
      { file: "room-face-dog", motion: "enter", from: { x: 38 }, at: 880, duration: 950 },
    ],
  },

  // The door at the back opens and the racks come up, one bank at a time.
  barn: {
    bg: "room-barn-bg",
    barrier: {
      kind: "double",
      file: "room-barn-door",
      box: [34.2, 44.5, 39.2, 60.3],
      split: 36.7,
      duration: 820,
    },
    reveal: {
      files: [
        "room-barn-rack-1",
        "room-barn-rack-2",
        "room-barn-rack-3",
        "room-barn-rack-4",
        "room-barn-rack-5",
        "room-barn-rack-6",
      ],
      at: 760,
      step: 150,
      duration: 540,
    },
  },

  // The plinth throws the tide up, and the dog rides in on it.
  tidde: {
    bg: "room-tidde-bg",
    barrier: { kind: "double", duration: 820 },
    arrivals: [
      { file: "room-tidde-wave", motion: "rise", at: 740, duration: 980 },
      { file: "room-tidde-dog", motion: "jump", from: { x: 10, y: -12 }, at: 1420, duration: 760 },
    ],
  },

  // The window swings and she lands in the room.
  luna: {
    bg: "room-luna-bg",
    barrier: { kind: "window", duration: 1000 },
    arrivals: [
      {
        file: "room-luna-dog",
        motion: "jump",
        from: { x: 13, y: -17, rotate: -7 },
        at: 820,
        duration: 880,
      },
    ],
  },

  // The crane comes down off its rail and sets the book on the bench.
  //
  // The arm used to be painted into the background, which left RUNI the one
  // room where nothing moved: a still crane over a book that faded in beside
  // it. The background now keeps only the rail and the carriage the arm hangs
  // from, so `room-runi-arm` can be lowered through its own travel and land
  // back on the carriage, exactly where the artwork had it. The book follows
  // once the claw is over the bench.
  runi: {
    bg: "room-runi-bg",
    barrier: { kind: "double", duration: 820 },
    arrivals: [
      // Far enough to read as an arm coming down off its rail: 11% was a fade
      // with a nudge, and nobody saw it move.
      {
        file: "room-runi-arm",
        motion: "enter",
        from: { y: -34 },
        at: 300,
        duration: 980,
        // The arm hangs from a mount at 55.7% 10.2% of the layer box, measured
        // on the rendered page. Once it is down it leans towards the table
        // while the book travels, holds while the book settles, then comes
        // back to rest - so the crane is seen to place the book, rather than
        // standing still while the book crosses the room by itself.
        place: { rotate: 24, origin: "55.7% 10.2%", at: 1280, out: 600, hold: 160, back: 620 },
      },
      // The book ends on the table under the dog's paw, which is where the
      // layer sits. It travels there from the claw, so the crane is seen to
      // carry it over and set it down in front of the reader.
      {
        file: "room-runi-book",
        motion: "enter",
        // -26% across and -26% down is where the book sits in the gripper of the
        // claw. It is measured on the RENDERED page by moving the layer, not
        // off the ART, because the layer is object-cover: the percentage is of the
        // element box and the art is scaled and cropped inside it.
        from: { x: -26, y: -26 },
        // The arm lands at 1280. Starting the book before that put it beside a
        // claw that was still coming down, so it read as appearing from nowhere.
        at: 1280,
        duration: 760,
      },
    ],
  },

  // The lift opens on the vault and the logs surface one by one, downstream.
  river: {
    bg: "room-river-bg",
    barrier: {
      kind: "elevator",
      file: "room-river-lift",
      box: [35.6, 24.2, 48.3, 61.2],
      split: 41.9,
      duration: 1000,
    },
    reveal: {
      files: ["room-river-log-1", "room-river-log-2", "room-river-log-3", "room-river-log-4"],
      at: 900,
      step: 200,
      duration: 560,
      motion: "pop",
    },
  },

  // The lift opens behind the table and the plan draws itself across it.
  pulse: {
    bg: "room-pulse-bg",
    barrier: {
      kind: "elevator",
      file: "room-pulse-lift",
      box: [15.6, 27.9, 29.1, 65.4],
      split: 22.3,
      duration: 1150,
    },
    reveal: {
      files: [
        "room-pulse-map-1-plane",
        "room-pulse-map-2-plane",
        "room-pulse-map-3-plane",
        "room-pulse-map-4-plane",
        "room-pulse-map-5-plane",
      ],
      at: 1040,
      step: 210,
      duration: 540,
    },
  },
};

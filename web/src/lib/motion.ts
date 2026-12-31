// Weighted architectural motion helpers powered by Anime.js v4.
// All transitions use zero-bounce ease-out curves and honor prefers-reduced-motion.

import type { DoorKind, RoomStageSpec } from "@/data/room-stage";
import { animate, createTimeline, set, stagger, svg } from "@/motion/engine";

/** Weighted, zero-bounce architectural ease-out. */
export const EASE_ARCH = "out(4)";

/** Check whether the user prefers reduced motion. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return true;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type StopFn = () => void;

/**
 * Landing Hero choreography:
 * 1. Ambient camera-settle zoom on the campus background (scale 1.04 -> 1.0, opacity 0 -> 1, 800ms)
 * 2. Staggered blur-to-sharp reveal on hero copy & CTAs (blur 8px -> 0, translateY 14 -> 0, stagger 55ms)
 * 3. Gentle looping pulse ring on the desktop tower hotspot pin
 */
export function animateLandingHero(root: HTMLElement): StopFn {
  const bg = root.querySelector<HTMLElement>("[data-hero-bg]");
  const items = Array.from(root.querySelectorAll<HTMLElement>("[data-hero-reveal]"));
  const pulse = root.querySelector<HTMLElement>("[data-hotspot-pulse]");
  const calls: Array<{ pause?: () => void; revert?: () => void }> = [];

  if (prefersReducedMotion()) {
    if (bg) {
      bg.style.opacity = "1";
      bg.style.transform = "none";
    }
    for (const el of items) {
      el.style.opacity = "1";
      el.style.transform = "none";
      el.style.filter = "none";
    }
    return () => {};
  }

  if (bg) {
    calls.push(
      // A plain settle, not a zoom: the campus is the establishing shot and
      // should not read as another view opening from the middle.
      animate(bg, {
        opacity: [0, 1],
        duration: 800,
        ease: EASE_ARCH,
      }),
    );
  }

  if (items.length > 0) {
    calls.push(
      animate(items, {
        opacity: [0, 1],
        translateY: [14, 0],
        filter: ["blur(8px)", "blur(0px)"],
        duration: 680,
        delay: stagger(55, { start: 120 }),
        ease: EASE_ARCH,
      }),
    );
  }

  if (pulse) {
    calls.push(
      animate(pulse, {
        scale: [1, 1.9],
        opacity: [0.85, 0],
        duration: 2100,
        loop: true,
        ease: "out(2)",
      }),
    );
  }

  return () => {
    for (const c of calls) {
      c.pause?.();
    }
  };
}

/**
 * Interactive 7-Room Tower Cutaway entrance:
 * - Draws desktop SVG leader lines via svg.createDrawable() (draw: ['0 0', '0 1'], 900ms, stagger 90ms)
 * - Staggers 7 desktop floating cards & mobile 7-room grid buttons in with blur-to-sharp reveal
 */
export function animateTowerCutaway(root: HTMLElement): StopFn {
  const leaderEls = Array.from(root.querySelectorAll<SVGPolylineElement>("[data-leader-line]"));
  const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-tower-card]"));
  const calls: Array<{ pause?: () => void }> = [];

  if (prefersReducedMotion()) {
    for (const card of cards) {
      card.style.opacity = "1";
      card.style.transform = "none";
      card.style.filter = "none";
    }
    return () => {};
  }

  if (leaderEls.length > 0) {
    try {
      const drawables = svg.createDrawable(leaderEls);
      calls.push(
        animate(drawables, {
          draw: ["0 0", "0 1"],
          duration: 900,
          delay: stagger(90, { start: 100 }),
          ease: EASE_ARCH,
        }),
      );
    } catch {
      // Fallback for non-layout environments (e.g. jsdom).
    }
  }

  if (cards.length > 0) {
    calls.push(
      animate(cards, {
        opacity: [0, 1],
        translateY: [14, 0],
        filter: ["blur(6px)", "blur(0px)"],
        duration: 580,
        delay: stagger(60, { start: 160 }),
        ease: EASE_ARCH,
      }),
    );
  }

  return () => {
    for (const c of calls) {
      c.pause?.();
    }
  };
}

/**
 * Hover/focus state synchronization for the 7-room tower cutaway:
 * - Highlights the connected SVG leader line (#e2a44c amber-bright glow)
 * - Softly dims non-active room cards (opacity: 0.55)
 * - Scales the active hotspot ring
 */
export function animateTowerHighlight(root: HTMLElement, activeId: string | null): void {
  const lines = Array.from(root.querySelectorAll<SVGPolylineElement>("[data-leader-line]"));
  const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-tower-card]"));
  const dots = Array.from(root.querySelectorAll<HTMLElement>("[data-hotspot-ring]"));

  const reduced = prefersReducedMotion();

  for (const line of lines) {
    const id = line.getAttribute("data-leader-line");
    const isActive = activeId !== null && id === activeId;
    const baseStroke = line.getAttribute("data-base-stroke") ?? "rgba(226, 164, 76, 0.4)";
    const targetStroke = isActive ? "#e2a44c" : baseStroke;
    const targetWidth = isActive ? 2.4 : 1.2;
    const targetOpacity = activeId === null ? 1 : isActive ? 1 : 0.25;
    line.style.filter = isActive ? "drop-shadow(0 0 6px rgba(226, 164, 76, 0.65))" : "none";

    if (reduced) {
      line.setAttribute("stroke", targetStroke);
      line.setAttribute("stroke-width", String(targetWidth));
      line.style.opacity = String(targetOpacity);
    } else {
      animate(line, {
        stroke: targetStroke,
        strokeWidth: targetWidth,
        opacity: targetOpacity,
        duration: 240,
        ease: EASE_ARCH,
      });
    }
  }

  for (const card of cards) {
    const id = card.getAttribute("data-tower-card");
    const isActive = activeId !== null && id === activeId;
    const targetOpacity = activeId === null ? 1 : isActive ? 1 : 0.55;
    if (reduced) {
      card.style.opacity = String(targetOpacity);
    } else {
      animate(card, {
        opacity: targetOpacity,
        duration: 240,
        ease: EASE_ARCH,
      });
    }
  }

  for (const ring of dots) {
    const id = ring.getAttribute("data-hotspot-ring");
    const isActive = activeId !== null && id === activeId;
    if (reduced) {
      ring.style.transform = isActive ? "scale(1.65)" : "scale(1)";
    } else {
      animate(ring, {
        scale: isActive ? 1.65 : 1,
        duration: 240,
        ease: EASE_ARCH,
      });
    }
  }
}

/** The seven rooms each walk in their own way. */
export type RoomMotionVariant =
  "dock" | "racks" | "monitors" | "vault" | "blueprint" | "daylight" | "spotlight";

/**
 * How each room's picture arrives, and how the cards over it follow.
 *
 * Every room uses the same weighted ease-out, so the site still moves at one
 * speed; what changes is the direction, the origin and the light, so that walking
 * into the migration dock does not feel like walking into the security room.
 * `veil` is a plain overlay the room can sweep or iris with, and it is the only
 * extra node any of these add.
 */
type TweenBag = Parameters<typeof animate>[1];

const ROOM_ENTRANCES: Record<
  RoomMotionVariant,
  {
    bg: TweenBag;
    origin?: string;
    /** The HUD cards' travel, as [x, y] pixels. */
    hud: [number, number];
    /** Milliseconds between one card and the next. */
    stagger: number;
    /** Last card first, for a room that fills from the far end. */
    reverse?: boolean;
    veil?: TweenBag;
  }
> = {
  // Migration dock: the load travels in from the port side. No zoom at all, so
  // it reads as something arriving rather than a view opening.
  dock: {
    bg: { translateX: ["18%", "0%"], opacity: [0, 1], duration: 1000 },
    hud: [-70, 0],
    stagger: 105,
  },
  // Server room: nothing moves. The racks simply come up to power, rank by rank.
  racks: {
    bg: {
      opacity: [0, 1],
      filter: [
        "brightness(0.06)",
        "brightness(1.5)",
        "brightness(0.2)",
        "brightness(1.35)",
        "brightness(0.5)",
        "brightness(1)",
      ],
      duration: 1250,
    },
    hud: [0, 46],
    stagger: 150,
  },
  // IT operations: the wall wipes downward as the screens take the signal.
  monitors: {
    bg: { translateY: ["-7%", "0%"], opacity: [0, 1], duration: 900 },
    hud: [0, -52],
    stagger: 95,
    veil: {
      opacity: [0, 0.85, 0],
      translateY: ["-110%", "110%"],
      duration: 1150,
    },
  },
  // Security room: the only room that opens from the middle, because it is the
  // only one with a door that does that.
  vault: {
    bg: { scale: [1.45, 1], opacity: [0, 1], duration: 1150 },
    hud: [0, 30],
    stagger: 100,
    veil: { opacity: [1, 0], scale: [0.5, 2.6], duration: 1000 },
  },
  // AI lab: nothing travels; the plan resolves out of the blur.
  blueprint: {
    bg: {
      opacity: [0, 1],
      filter: ["blur(30px) saturate(0)", "blur(8px) saturate(0.4)", "blur(0px) saturate(1)"],
      duration: 1300,
    },
    hud: [0, 34],
    stagger: 175,
  },
  // Collaborative open floor: no movement either, just the light coming up.
  daylight: {
    bg: {
      opacity: [0, 1],
      filter: ["brightness(0.08) saturate(0.15)", "brightness(1) saturate(1)"],
      duration: 1400,
    },
    hud: [0, 22],
    stagger: 130,
  },
  // Meeting room: the view lifts from the floor, anchored at the bottom edge.
  spotlight: {
    bg: { translateY: ["10%", "0%"], scale: [1.1, 1], opacity: [0, 1], duration: 1200 },
    origin: "50% 100%",
    hud: [0, 60],
    stagger: 120,
    reverse: true,
  },
};

/**
 * A room's entrance: the picture arrives the way that room should, the HUD cards
 * follow it in, and the things you can point at inside the room come last.
 *
 * Under reduced motion nothing starts and the room is simply there.
 */
export function animateRoomEntry(root: HTMLElement, variant: RoomMotionVariant = "dock"): StopFn {
  const bg = root.querySelector<HTMLElement>("[data-room-bg]");
  const veil = root.querySelector<HTMLElement>("[data-room-veil]");
  const hud = Array.from(root.querySelectorAll<HTMLElement>("[data-room-hud]"));
  const hotspots = Array.from(root.querySelectorAll<HTMLElement>("[data-room-hotspot]"));
  const spec = ROOM_ENTRANCES[variant] ?? ROOM_ENTRANCES.dock;

  if (prefersReducedMotion()) {
    if (bg) {
      bg.style.transform = "none";
      bg.style.opacity = "1";
      bg.style.filter = "none";
    }
    if (veil) veil.style.display = "none";
    for (const el of [...hud, ...hotspots]) {
      el.style.opacity = "1";
      el.style.transform = "none";
      el.style.filter = "none";
    }
    return () => {};
  }

  const arriving = [...hud, ...hotspots];
  if (arriving.length > 0) set(arriving, { opacity: 0 });
  if (bg) set(bg, { opacity: 0 });

  const tl = createTimeline({ defaults: { ease: EASE_ARCH } });

  if (bg) {
    if (spec.origin) bg.style.transformOrigin = spec.origin;
    tl.add(bg, { ...spec.bg }, 0);
  }
  if (veil && spec.veil) {
    tl.add(veil, { ...spec.veil }, 0);
  } else if (veil) {
    veil.style.display = "none";
  }

  const [hx, hy] = spec.hud;
  const cards = spec.reverse ? [...hud].reverse() : hud;
  if (cards.length > 0) {
    tl.add(
      cards,
      {
        opacity: [0, 1],
        ...(hx === 0 ? {} : { translateX: [hx, 0] }),
        ...(hy === 0 ? {} : { translateY: [hy, 0] }),
        filter: ["blur(8px)", "blur(0px)"],
        duration: 760,
        delay: stagger(spec.stagger),
      },
      320,
    );
  }

  if (hotspots.length > 0) {
    tl.add(
      hotspots,
      {
        opacity: [0, 1],
        scale: [0.82, 1],
        duration: 520,
        delay: stagger(90),
      },
      620,
    );
  }

  return () => {
    tl.pause();
  };
}

/**
 * Smooth card-to-card state swap when clicking interactive tabs/elements inside a room:
 * (opacity: 0, translateY: -10, blur(6px) out -> swap -> opacity: 1, translateY: 0, blur(0px) in)
 */
export function animateCardSwap(elements: HTMLElement[], onSwap: () => void): void {
  const targets = elements.filter(Boolean);
  if (prefersReducedMotion() || targets.length === 0) {
    onSwap();
    return;
  }

  animate(targets, {
    opacity: [1, 0],
    translateY: [0, -10],
    filter: ["blur(0px)", "blur(6px)"],
    duration: 150,
    ease: EASE_ARCH,
    onComplete: () => {
      onSwap();
      requestAnimationFrame(() => {
        animate(targets, {
          opacity: [0, 1],
          translateY: [10, 0],
          filter: ["blur(6px)", "blur(0px)"],
          duration: 320,
          ease: EASE_ARCH,
        });
      });
    },
  });
}

/**
 * A door that has finished opening is gone.
 *
 * Every way in used to stop at the edge of its frame and stay there at full
 * opacity: off the doorway, but still painted, still a layer over the room
 * behind it, and still something the browser composites on every frame after.
 * The rule is that an opened door vanishes, on every animation. So each opening
 * fades out over its last DOOR_VANISH_MS and is then taken out of the picture:
 * `visibility: hidden` rather than `display: none`, because the leaves are
 * positioned against their frame and collapsing them can move what is left.
 */
export const DOOR_VANISH_MS = 220;

/**
 * Put a door back before it opens again.
 *
 * The stage keeps the same elements when the reader walks into another room, so
 * a door left hidden by the last opening would stay hidden for the next one.
 */
function restoreDoors(els: Array<HTMLElement | null>): void {
  for (const el of els) {
    if (!el) continue;
    el.style.opacity = "";
    el.style.visibility = "";
    el.style.pointerEvents = "";
  }
}

/** Fade a door out as it finishes opening at `endsAt`, then take it away. */
function vanishWhenOpen(
  tl: ReturnType<typeof createTimeline>,
  els: Array<HTMLElement | null>,
  endsAt: number,
  { fade = true }: { fade?: boolean } = {},
): void {
  const span = fade ? Math.min(DOOR_VANISH_MS, endsAt) : 0;
  for (const el of els) {
    if (!el) continue;
    const gone = () => {
      el.style.opacity = "0";
      el.style.visibility = "hidden";
      el.style.pointerEvents = "none";
    };
    if (!fade) {
      tl.call(gone, endsAt);
      continue;
    }
    tl.add(
      el,
      { opacity: [1, 0], duration: span, ease: "linear", onComplete: gone },
      Math.max(0, endsAt - span),
    );
  }
}

/**
 * Stepping inside the building: two shutter doors part down the middle to reveal
 * the cutaway behind them, and the panel itself rises the last few pixels as they
 * clear. Once they are clear they are gone (see `vanishWhenOpen`).
 *
 * The doors are the only thing that moves at first, so the reveal reads as a way
 * in rather than a dialog appearing. Under reduced motion there are no doors at
 * all and the panel is simply there.
 */
export function animateDoorsOpen(root: HTMLElement): StopFn {
  const left = root.querySelector<HTMLElement>("[data-door='left']");
  const right = root.querySelector<HTMLElement>("[data-door='right']");
  const panel = root.querySelector<HTMLElement>("[data-door-panel]");
  const seam = root.querySelector<HTMLElement>("[data-door-seam]");

  if (prefersReducedMotion()) {
    for (const el of [left, right, seam]) {
      if (el) el.style.display = "none";
    }
    if (panel) {
      panel.style.opacity = "1";
      panel.style.transform = "none";
    }
    return () => {};
  }

  restoreDoors([left, right, seam]);

  const tl = createTimeline({ defaults: { ease: EASE_ARCH } });

  // The seam of light down the middle, then the doors draw back from it.
  if (seam) {
    tl.add(seam, { opacity: [0, 1], scaleY: [0.2, 1], duration: 220 }, 0).add(
      seam,
      { opacity: [1, 0], duration: 420 },
      260,
    );
  }
  if (left) {
    tl.add(left, { translateX: ["0%", "-101%"], duration: 760 }, 160);
  }
  if (right) {
    tl.add(right, { translateX: ["0%", "101%"], duration: 760 }, 160);
  }
  // Open at 160 + 760; the leaves fade over the end of that travel and are gone.
  vanishWhenOpen(tl, [left, right], 920);
  // The seam has already faded on its own cue; it only has to stop being there.
  vanishWhenOpen(tl, [seam], 920, { fade: false });
  if (panel) {
    tl.add(
      panel,
      {
        opacity: [0, 1],
        translateY: [26, 0],
        scale: [0.975, 1],
        filter: ["blur(10px)", "blur(0px)"],
        duration: 640,
      },
      300,
    );
  }

  return () => {
    tl.pause();
  };
}

/**
 * Picking a room from the tower, or from the list of floors, opens that room in
 * the way that room opens: the panel arrives on the same path its full page
 * would, so choosing River feels like a door and choosing PULSE feels like a
 * light coming up.
 *
 * Shorter than the full entrance, because this is a panel changing rather than a
 * room being walked into, but it is the same move.
 */
export function animateRoomSelect(
  panel: HTMLElement | null,
  variant: RoomMotionVariant,
  onSwap?: () => void,
): void {
  if (!panel) {
    onSwap?.();
    return;
  }
  if (prefersReducedMotion()) {
    onSwap?.();
    return;
  }

  const spec = ROOM_ENTRANCES[variant] ?? ROOM_ENTRANCES.dock;
  const [hx, hy] = spec.hud;

  animate(panel, {
    opacity: [1, 0],
    ...(hx === 0 ? {} : { translateX: [0, hx * 0.5] }),
    ...(hy === 0 ? {} : { translateY: [0, hy * 0.5] }),
    filter: ["blur(0px)", "blur(7px)"],
    duration: 160,
    ease: EASE_ARCH,
    onComplete: () => {
      onSwap?.();
      requestAnimationFrame(() => {
        if (spec.origin) panel.style.transformOrigin = spec.origin;
        animate(panel, {
          opacity: [0, 1],
          ...(hx === 0 ? {} : { translateX: [hx, 0] }),
          ...(hy === 0 ? {} : { translateY: [hy, 0] }),
          ...(variant === "vault" || variant === "spotlight" ? { scale: [0.94, 1] } : {}),
          ...(variant === "racks" || variant === "daylight"
            ? { filter: ["brightness(0.5) blur(6px)", "brightness(1) blur(0px)"] }
            : { filter: ["blur(7px)", "blur(0px)"] }),
          duration: 460,
          ease: EASE_ARCH,
        });
      });
    },
  });
}

/* -------------------------------------------------------------------------- */
/* Room stage: the way in opens, then the room does its one thing.             */
/* -------------------------------------------------------------------------- */

/** How each kind of way-in gets out of the way. */
const DOOR_OPENINGS: Record<DoorKind, { a: TweenBag; b?: TweenBag }> = {
  roller: { a: { translateY: ["0%", "-101%"] } },
  double: { a: { translateX: ["0%", "-101%"] }, b: { translateX: ["0%", "101%"] } },
  elevator: { a: { translateX: ["0%", "-101%"] }, b: { translateX: ["0%", "101%"] } },
  window: { a: { rotateY: [0, -105], opacity: [1, 0] }, b: { rotateY: [0, 105], opacity: [1, 0] } },
  vault: { a: { clipPath: ["circle(140% at 50% 50%)", "circle(0% at 50% 50%)"] } },
};

/**
 * Walk into a room: the way in opens, the room comes up behind it, whatever the
 * room is about appears, and the words follow.
 *
 * A painted leaf travels by its own share of the opening rather than by the
 * whole frame. The leaf sits inside a clip the width of its half of the doorway,
 * so moving it 101% of the frame would fling it far past that clip and the door
 * would vanish in a frame or two instead of sliding; the distances below are in
 * percentages of the frame, scaled to the doorway the artwork actually has.
 */
export function animateRoomStage(root: HTMLElement, spec: RoomStageSpec): StopFn {
  if (prefersReducedMotion()) return () => {};

  const q = <T extends Element>(sel: string) => Array.from(root.querySelectorAll<T>(sel));
  const bg = root.querySelector<HTMLElement>("[data-room-bg]");
  const leafA = root.querySelector<HTMLElement>('[data-room-leaf="a"]');
  const leafB = root.querySelector<HTMLElement>('[data-room-leaf="b"]');
  const panelA = root.querySelector<HTMLElement>('[data-room-door="a"]');
  const panelB = root.querySelector<HTMLElement>('[data-room-door="b"]');
  const seam = root.querySelector<HTMLElement>("[data-room-door-seam]");
  const doorGroup = root.querySelector<HTMLElement>("[data-room-door-group]");
  const reveals = q<HTMLElement>("[data-room-reveal]");
  const arrivals = q<HTMLElement>("[data-room-arrival]");
  const hud = q<HTMLElement>("[data-room-hud]");

  const { barrier } = spec;
  const opening = DOOR_OPENINGS[barrier.kind];

  // Everything that is not there yet is hidden before the first frame, or the
  // finished room shows for an instant and then replays itself.
  const hidden = [...reveals, ...arrivals, ...hud];
  if (hidden.length > 0) set(hidden, { opacity: 0 });
  if (bg) set(bg, { opacity: 0 });
  // The last room's opening left its door hidden; this room needs it back.
  restoreDoors([leafA, leafB, panelA, panelB, seam, doorGroup]);

  const tl = createTimeline({ defaults: { ease: EASE_ARCH } });

  // The room behind the way in comes up as it clears.
  if (bg) {
    tl.add(
      bg,
      {
        opacity: [0, 1],
        filter: ["brightness(0.3) saturate(0.7)", "brightness(1) saturate(1)"],
        duration: barrier.duration,
      },
      0,
    );
  }

  if (seam && (barrier.kind === "double" || barrier.kind === "elevator")) {
    tl.add(seam, { opacity: [0, 1, 0], scaleX: [1, 2.4], duration: 620 }, 60);
  }

  if (barrier.file && barrier.box) {
    // A painted leaf only has to clear its own half of the doorway.
    const [x1, , x2] = barrier.box;
    const split = barrier.split ?? (x1 + x2) / 2;
    const travelA = barrier.kind === "roller" ? barrier.box[3] - barrier.box[1] : split - x1;
    const travelB = x2 - split;
    if (leafA) {
      const move =
        barrier.kind === "roller"
          ? { translateY: ["0%", `-${travelA + 1}%`] }
          : { translateX: ["0%", `-${travelA + 1}%`] };
      tl.add(leafA, { ...move, duration: barrier.duration }, 140);
    }
    if (leafB) {
      tl.add(leafB, { translateX: ["0%", `${travelB + 1}%`], duration: barrier.duration }, 140);
    }
    vanishWhenOpen(tl, [leafA, leafB], 140 + barrier.duration);
  } else {
    if (panelA) tl.add(panelA, { ...opening.a, duration: barrier.duration }, 140);
    if (panelB && opening.b) tl.add(panelB, { ...opening.b, duration: barrier.duration }, 140);
    // A window already swings away on its own opacity, and a vault iris leaves
    // nothing to see; those are only taken away. The rest fade as they clear.
    const fade = barrier.kind !== "window";
    vanishWhenOpen(tl, [panelA, panelB], 140 + barrier.duration, { fade });
  }
  // Whatever kind it was, the doorway itself stops being a layer over the room.
  vanishWhenOpen(tl, [doorGroup, seam], 140 + barrier.duration, { fade: false });

  // What comes on one at a time.
  const { reveal } = spec;
  if (reveal && reveals.length > 0) {
    const pop = reveal.motion === "pop";
    tl.add(
      reveals,
      {
        opacity: [0, 1],
        ...(pop ? { scale: [0.86, 1.04, 1] } : {}),
        duration: reveal.duration,
        delay: stagger(reveal.step),
      },
      reveal.at,
    );
  }

  // What arrives, each on its own cue.
  (spec.arrivals ?? []).forEach((a, i) => {
    const el = arrivals[i];
    if (!el) return;
    const from = a.from ?? {};
    const travels = a.motion === "enter" || a.motion === "jump";
    /*
     * A layer that travels must be VISIBLE while it travels. Sharing one
     * duration between the fade and the move meant opacity reached ~0.9 while
     * the move still had most of its distance left to cover, so the layer read
     * as a pop-in and the journey went unseen. That is why widening the RUNI
     * crane from 11% to 34% changed nothing: the fade, not the distance, was
     * hiding the motion. The fade now lands inside the first third.
     */
    const fade = travels ? Math.min(260, Math.round(a.duration * 0.3)) : a.duration;
    const bag: TweenBag = {
      opacity: { from: 0, to: 1, duration: fade },
      duration: a.duration,
      ...(travels && from.x ? { translateX: [`${from.x}%`, "0%"] } : {}),
      ...(travels && from.y ? { translateY: [`${from.y}%`, "0%"] } : {}),
      ...(travels && from.rotate ? { rotate: [from.rotate, 0] } : {}),
      ...(a.motion === "rise" ? { translateY: ["14%", "0%"], scale: [0.82, 1] } : {}),
    };
    tl.add(el, bag, a.at);

    /*
     * A layer that is carried has to be seen doing the carrying. The crane came
     * down and then stood still while the book crossed the room on its own, so
     * nothing connected the two.
     *
     * It travels along its rail, because that is the one direction a crane on a
     * carriage can go: out towards the bench while the book is on its way, a
     * hold while the book settles, then back to where it started. Rotating it
     * about its mount was the first attempt and it was wrong twice over - a
     * carriage does not pivot, and swinging it lifted the claw away from the
     * bench instead of bringing it closer.
     */
    if (a.place) {
      tl.add(el, { translateX: ["0%", `${a.place.x}%`], duration: a.place.out }, a.place.at);
      tl.add(
        el,
        { translateX: [`${a.place.x}%`, "0%"], duration: a.place.back },
        a.place.at + a.place.out + a.place.hold,
      );
    }
  });

  // The words come in behind all of it.
  if (hud.length > 0) {
    /*
     * The words come in once the way is mostly clear, and deliberately NOT
     * after the room has finished lighting itself: waiting for the last rack or
     * the last piece of the map put the headline at 2.2s, which is a long time
     * to look at a page you cannot read yet. They arrive over the sequence
     * instead, which also stops the text and the lights competing for the eye.
     */
    const hudAt = Math.min(140 + barrier.duration * 0.75, 1050);
    tl.add(
      hud,
      {
        opacity: [0, 1],
        translateY: [22, 0],
        filter: ["blur(8px)", "blur(0px)"],
        duration: 700,
        delay: stagger(90),
      },
      hudAt,
    );
  }

  return () => {
    tl.pause();
  };
}

/**
 * Walk up to the building before going in.
 *
 * The lobby entrance sits at 36.2-41.2% across and 56.2-64.5% down the campus
 * picture - measured from the alpha of the door sprite itself, not guessed - so
 * the push lands on 38.7%, 60%. Pushing in on the doorway rather than on the
 * middle of the frame is what makes the cut to the doors read as stepping
 * through them instead of as a new screen appearing.
 *
 * onArrive fires while the push is still running, so the doors are already
 * parting as the camera lands.
 */
export function animateTowerApproach(
  bg: HTMLElement,
  doors: HTMLElement | null,
  onArrive: () => void,
): StopFn {
  if (prefersReducedMotion()) {
    onArrive();
    return () => {};
  }

  const ORIGIN = "38.7% 60%";
  const calls: Array<{ pause?: () => void }> = [];

  // The doors are a separate layer over the campus, so they have to be pushed
  // on exactly the same origin and curve, or they drift off their doorway as
  // the camera closes.
  for (const el of [bg, doors]) {
    if (!el) continue;
    el.style.transformOrigin = ORIGIN;
    calls.push(
      animate(el, {
        scale: [1, 2.4],
        filter: ["brightness(1)", "brightness(1.55)"],
        duration: 900,
        ease: "in(2)", // gathering speed, the way you close on a door
      }),
    );
  }
  calls.push(animate(bg, { opacity: [1, 0.3], duration: 900, ease: "in(2)" }));

  /*
   * Partway in, the doors slide open on the lit lobby.
   *
   * The clipped div is the doorway and holds still; the glass inside it is the
   * leaf and travels. Each half of the doorway is 2.5% of the frame wide
   * (36.2-38.7% and 38.7-41.2%), so a leaf is clear of its opening once the
   * picture has moved that far, and 2.9% leaves a margin. Nothing fades: the
   * glass is gone because it is behind the jamb, which is what a sliding door
   * does. Moving the clipped div instead moved the doorway with it, which is
   * why this used to need an opacity fade to hide what it was doing.
   */
  const glassA = doors?.querySelector<HTMLElement>('[data-campus-glass="a"]');
  const glassB = doors?.querySelector<HTMLElement>('[data-campus-glass="b"]');
  if (glassA)
    calls.push(
      animate(glassA, { translateX: ["0%", "-2.9%"], duration: 620, delay: 180, ease: "out(3)" }),
    );
  if (glassB)
    calls.push(
      animate(glassB, { translateX: ["0%", "2.9%"], duration: 620, delay: 180, ease: "out(3)" }),
    );

  const arrive = window.setTimeout(onArrive, 520);

  return () => {
    window.clearTimeout(arrive);
    for (const c of calls) c.pause?.();
    for (const el of [bg, doors, glassA, glassB]) {
      if (!el) continue;
      el.style.transformOrigin = "";
      el.style.transform = "";
      el.style.opacity = "";
      el.style.filter = "";
    }
  };
}

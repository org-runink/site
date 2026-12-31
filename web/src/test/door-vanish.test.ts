// A door that has finished opening is gone, on every animation.
//
// The three openings that leave an element behind are covered here: the tower
// shutters on the home page, a room whose doors are CSS panels, and a room whose
// doors are painted leaves from the artwork. The FACE glass doors are driven by
// a CSS variable instead of a timeline and are covered in styles.css by
// `.face-door-frame { opacity: calc(1 - var(--door-vanish, 0)) }`, which this
// file also asserts, because the rule is the whole point of the variable.

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";

type Tween = { el: HTMLElement; props: Record<string, unknown>; at: number };

const engine = vi.hoisted(() => {
  const tweens: Tween[] = [];
  const calls: Array<{ fn: () => void; at: number }> = [];
  const timeline = {
    add: vi.fn((el: HTMLElement, props: Record<string, unknown>, at: number) => {
      tweens.push({ el, props, at });
      return timeline;
    }),
    call: vi.fn((fn: () => void, at: number) => {
      calls.push({ fn, at });
      return timeline;
    }),
    pause: vi.fn(),
  };
  return {
    tweens,
    calls,
    timeline,
    set: vi.fn(),
    animate: vi.fn(() => ({ pause: vi.fn(), revert: vi.fn() })),
    createTimeline: vi.fn(() => timeline),
    createAnimatable: vi.fn(() => ({ revert: vi.fn() })),
    cleanInlineStyles: vi.fn(),
    stagger: vi.fn((n: number) => `stagger(${n})`),
    svg: {},
  };
});
vi.mock("../motion/engine", () => engine);

import { ROOM_STAGE } from "@/data/room-stage";
import { animateDoorsOpen, animateRoomStage, DOOR_VANISH_MS } from "@/lib/motion";

function fullMotion() {
  window.matchMedia = vi.fn(() => ({
    matches: false,
    media: "",
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
    onchange: null,
  })) as unknown as typeof window.matchMedia;
}

/** Run everything the timeline would have run by the time `at` has passed. */
function play(upTo: number) {
  for (const t of engine.tweens) {
    const onComplete = t.props["onComplete"] as (() => void) | undefined;
    const duration = (t.props["duration"] as number) ?? 0;
    if (onComplete && t.at + duration <= upTo) onComplete();
  }
  for (const c of engine.calls) if (c.at <= upTo) c.fn();
}

function isGone(el: HTMLElement) {
  return el.style.visibility === "hidden" && el.style.opacity === "0";
}

beforeEach(() => {
  fullMotion();
  engine.tweens.length = 0;
  engine.calls.length = 0;
  engine.timeline.add.mockClear();
  engine.timeline.call.mockClear();
});

describe("the tower shutters", () => {
  const html = `
    <div id="root">
      <div data-door="left" class="tower-door"></div>
      <div data-door="right" class="tower-door"></div>
      <div data-door-seam></div>
      <div data-door-panel></div>
    </div>`;

  it("fades each leaf out as it finishes travelling, and then takes it away", () => {
    document.body.innerHTML = html;
    const root = document.getElementById("root")!;
    animateDoorsOpen(root);

    for (const side of ["left", "right"]) {
      const leaf = root.querySelector<HTMLElement>(`[data-door='${side}']`)!;
      const fade = engine.tweens.find(
        (t) => t.el === leaf && Array.isArray((t.props as { opacity?: unknown }).opacity),
      );
      expect(fade, `${side} leaf never fades`).toBeDefined();
      // The travel is 760ms from 160ms, so the fade has to end with it, at 920.
      expect(fade!.at + (fade!.props["duration"] as number)).toBe(920);
      expect(fade!.props["duration"]).toBe(DOOR_VANISH_MS);
    }

    play(920);
    for (const sel of ["[data-door='left']", "[data-door='right']", "[data-door-seam]"]) {
      expect(isGone(root.querySelector<HTMLElement>(sel)!), `${sel} still there`).toBe(true);
    }
  });

  it("leaves the panel it revealed alone", () => {
    document.body.innerHTML = html;
    const root = document.getElementById("root")!;
    animateDoorsOpen(root);
    play(2000);
    expect(isGone(root.querySelector<HTMLElement>("[data-door-panel]")!)).toBe(false);
  });
});

describe("a room's way in", () => {
  const PANELS = `
    <div id="stage">
      <div data-room-bg></div>
      <div data-room-door-group class="room-door-group">
        <div data-room-door="a"></div>
        <div data-room-door="b"></div>
        <div data-room-door-seam></div>
      </div>
    </div>`;
  const LEAVES = `
    <div id="stage">
      <div data-room-bg></div>
      <div data-room-leaf="a"></div>
      <div data-room-leaf="b"></div>
    </div>`;

  it("takes CSS panels, their seam and the doorway away once they are open", () => {
    document.body.innerHTML = PANELS;
    const stage = document.getElementById("stage")!;
    // tidde's doors are the CSS panels; its barrier carries no artwork file.
    const spec = { ...ROOM_STAGE.tidde, barrier: { kind: "double" as const, duration: 900 } };
    animateRoomStage(stage, spec);

    play(140 + 900);
    for (const sel of [
      '[data-room-door="a"]',
      '[data-room-door="b"]',
      "[data-room-door-seam]",
      "[data-room-door-group]",
    ]) {
      expect(isGone(stage.querySelector<HTMLElement>(sel)!), `${sel} still there`).toBe(true);
    }
  });

  it("takes a painted leaf away once it has pocketed into the wall", () => {
    document.body.innerHTML = LEAVES;
    const stage = document.getElementById("stage")!;
    animateRoomStage(stage, ROOM_STAGE.face);

    play(140 + ROOM_STAGE.face.barrier.duration);
    expect(isGone(stage.querySelector<HTMLElement>('[data-room-leaf="a"]')!)).toBe(true);
  });

  it("puts the doors back for the next room, so the second one still opens", () => {
    document.body.innerHTML = PANELS;
    const stage = document.getElementById("stage")!;
    const spec = { ...ROOM_STAGE.tidde, barrier: { kind: "double" as const, duration: 900 } };
    animateRoomStage(stage, spec);
    play(140 + 900);

    engine.tweens.length = 0;
    engine.calls.length = 0;
    animateRoomStage(stage, spec); // the reader walks into another room
    const leaf = stage.querySelector<HTMLElement>('[data-room-door="a"]')!;
    expect(leaf.style.visibility).toBe("");
    expect(leaf.style.opacity).toBe("");
  });
});

describe("the FACE glass doors", () => {
  it("fade off the lobby on --door-vanish", () => {
    const css = readFileSync(resolve(__dirname, "../styles.css"), "utf8");
    expect(css).toMatch(
      /\.face-door-frame\s*\{[^}]*opacity:\s*calc\(1 - var\(--door-vanish, 0\)\)/,
    );
  });
});

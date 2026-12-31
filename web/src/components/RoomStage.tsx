import type { CSSProperties } from "react";
import type { Barrier, RoomStageSpec } from "@/data/room-stage";
import { publicAsset } from "@/lib/assets";

/**
 * The layers a room's entrance plays over its background: the way in, the things
 * that come on one at a time, and the things that arrive.
 *
 * Every layer is a full-frame transparent image cut from the same 1376x768 plate
 * as the background, so each one sits at `inset-0` with `object-cover` and the
 * same `object-position` as the background. That is the whole alignment story -
 * no measuring, no anchoring - because the artwork does the registering for us.
 * It is also why every layer must keep that frame: a cropped sprite would need
 * its offsets threading through by hand.
 */

const layerClass =
  "absolute inset-0 w-full h-full object-cover object-[70%_center] md:object-center " +
  "pointer-events-none select-none will-change-transform";

/*
 * These start hidden in the HTML rather than being hidden by the entrance.
 * The page is prerendered, so markup that shows a finished room is painted and
 * sits there until hydration, and the entrance then blanks it to animate it in:
 * a lit server room for a frame, then darkness, then the racks coming up. The
 * cost is that a reader with no JavaScript would get a room with no racks in
 * it, so styles.css puts every one of these back at full opacity under
 * `prefers-reduced-motion` and inside `<noscript>`.
 */
const HIDDEN: CSSProperties = { opacity: 0 };

function src(stem: string) {
  return publicAsset(`images/${stem}.webp`);
}

/**
 * One leaf of a painted door.
 *
 * The leaf is clipped to its own half of the opening and then slides out of that
 * clip, so it disappears into the wall like a pocket door. Sliding the sprite
 * without the clip would drag a door leaf across the wall beside it, which is
 * what a naive translate looks like and why the clip is not optional.
 */
function DoorLeaf({ barrier, side }: { barrier: Barrier; side: "a" | "b" }) {
  if (!barrier.file || !barrier.box) return null;
  const [x1, y1, x2, y2] = barrier.box;
  const split = barrier.split ?? (x1 + x2) / 2;

  const rolling = barrier.kind === "roller";
  // A shutter is one piece; everything else parts in two.
  if (rolling && side === "b") return null;

  const left = rolling ? x1 : side === "a" ? x1 : split;
  const right = rolling ? x2 : side === "a" ? split : x2;

  return (
    <div
      data-room-leaf={side}
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ clipPath: `inset(${y1}% ${100 - right}% ${100 - y2}% ${left}%)` }}
      aria-hidden="true"
    >
      <img src={src(barrier.file)} alt="" className={layerClass} />
    </div>
  );
}

export type RoomStageProps = {
  spec: RoomStageSpec;
  /** Changes when the reader walks into a different room. */
  roomKey: string;
};

export function RoomStage({ spec, roomKey }: RoomStageProps) {
  const { barrier, reveal, arrivals } = spec;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Things that come on one at a time: racks powering up, logs surfacing,
          a plan drawing itself. These sit under whatever arrives. */}
      {(reveal?.files ?? []).map((file, i) => (
        <img
          key={`${roomKey}-reveal-${i}`}
          data-room-reveal={i}
          src={src(file)}
          alt=""
          className={layerClass}
          style={HIDDEN}
        />
      ))}

      {/* Things that arrive: a dog, a wave, a book. */}
      {(arrivals ?? []).map((a, i) => (
        <img
          key={`${roomKey}-arrival-${i}`}
          data-room-arrival={i}
          src={src(a.file)}
          alt=""
          className={layerClass}
          style={HIDDEN}
        />
      ))}

      {/* The way in, over everything, because you see it before the room. */}
      {barrier.file ? (
        <>
          <DoorLeaf barrier={barrier} side="a" />
          <DoorLeaf barrier={barrier} side="b" />
        </>
      ) : (
        <div data-room-door-group className={`room-door-group room-door-${barrier.kind}`}>
          <div data-room-door="a" className="room-door room-door-a" />
          <div data-room-door="b" className="room-door room-door-b" />
          <div data-room-door-seam className="room-door-seam" />
        </div>
      )}
    </div>
  );
}

export type { CSSProperties };

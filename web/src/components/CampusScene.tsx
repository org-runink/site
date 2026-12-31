import { useEffect, useState } from "react";
import { publicAsset } from "@/lib/assets";

/**
 * Our banner, on the blank sign the campus plate leaves for it.
 *
 * The sign is painted into `runink-sunset-plate.webp`, and the picture is drawn
 * with `object-cover`, so where the sign lands on screen depends on the window:
 * at a wide window the picture is cropped top and bottom, at a narrow one left
 * and right. A percentage of the section would put the banner on the sky.
 *
 * So the sign is measured. This layer reads the hero picture's box and its
 * natural size, repeats the `object-cover` arithmetic, and places the banner
 * against the result, in pixels. Measured off the plate: the lit panel in its
 * dark frame, bolted at the corners, is x 632-852, y 342-470 of 1920x1088.
 *
 * This file used to drive traffic, walkers and drones along the road as well.
 * That is gone.
 */
// The 632-852 x 342-470 box is the sign INCLUDING its dark frame and corner
// bolts. Painting the banner over all of it covered the frame, so the banner
// read as a rectangle laid on the picture. The board is inset to the lit panel
// inside the frame, which leaves the sign's own edge and bolts showing.
const BILLBOARD = { left: 640 / 1920, top: 350 / 1088, width: 204 / 1920, height: 112 / 1088 };

type Board = { left: number; top: number; width: number; height: number };

export function CampusScene() {
  const [board, setBoard] = useState<Board | null>(null);

  useEffect(() => {
    const picture = document.querySelector<HTMLImageElement>("[data-hero-bg]");
    if (!picture) return;

    const place = () => {
      const box = picture.getBoundingClientRect();
      const nw = picture.naturalWidth || 1920;
      const nh = picture.naturalHeight || 1088;
      if (!box.width || !box.height) return;
      // object-cover: the picture is scaled to cover the box, then centred.
      const scale = Math.max(box.width / nw, box.height / nh);
      const drawnW = nw * scale;
      const drawnH = nh * scale;
      setBoard({
        left: (box.width - drawnW) / 2 + drawnW * BILLBOARD.left,
        top: (box.height - drawnH) / 2 + drawnH * BILLBOARD.top,
        width: drawnW * BILLBOARD.width,
        height: drawnH * BILLBOARD.height,
      });
    };

    place();
    const observer = new ResizeObserver(place);
    observer.observe(picture);
    if (!picture.complete) picture.addEventListener("load", place, { once: true });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="campus-scene" aria-hidden="true">
      {board ? (
        <div
          className="campus-board"
          style={{
            left: `${board.left}px`,
            top: `${board.top}px`,
            width: `${board.width}px`,
            height: `${board.height}px`,
          }}
        >
          <img src={publicAsset("images/runink-banner.webp")} alt="" className="campus-banner" />
        </div>
      ) : null}
    </div>
  );
}

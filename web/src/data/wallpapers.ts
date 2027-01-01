import atelierFull from "@/assets/wallpaper-atelier.jpg.asset.json";
import atelierPreview from "@/assets/wallpaper-atelier-preview.webp.asset.json";
import controlRoomFull from "@/assets/wallpaper-control-room.jpg.asset.json";
import controlRoomPreview from "@/assets/wallpaper-control-room-preview.webp.asset.json";

/**
 * The wallpapers offered for download on the Lore page.
 *
 * Two files per wallpaper, on purpose. The download is the artwork at full size; the preview is a
 * 960px WebP that the card shows, about twenty times smaller. Putting the full picture in the card
 * would mean every visitor to Lore fetches five megabytes to look at two thumbnails.
 *
 * They are JPEG, and the download says so. They arrived as .png files that were really JPEG inside,
 * which is a thing browsers forgive and tools do not. Re-encoding a lossy JPEG into a real PNG would
 * have tripled the size and recovered none of the quality the JPEG had already discarded, so the
 * bytes are untouched and only the name was corrected.
 */
export type Wallpaper = {
  id: string;
  title: string;
  blurb: string;
  preview: { url: string };
  /** The download itself. `size` comes from the asset descriptor, never typed by hand. */
  file: { url: string; size: number };
  width: number;
  height: number;
};

export const WALLPAPERS: Wallpaper[] = [
  {
    id: "atelier",
    title: "The Atelier",
    blurb: "The glasshouse workshop at sunset: benches, boards and the long window over the yard.",
    preview: atelierPreview,
    file: atelierFull,
    width: 2711,
    height: 1536,
  },
  {
    id: "control-room",
    title: "The Control Room",
    blurb: "Screens up, a map of the world running, and the last of the light coming in.",
    preview: controlRoomPreview,
    file: controlRoomFull,
    width: 2710,
    height: 1536,
  },
];

/** A file size a person can read, rather than a number of bytes. */
export function readableSize(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

import plate from "@/assets/runink-sunset-plate.webp.asset.json";
import glass from "@/assets/runink-face-glass.webp.asset.json";

/** Resolve a file in `public/` against Vite's configured base path (`/` or `/site/`). */
export function publicAsset(relPath: string): string {
  const base = import.meta.env.BASE_URL ?? "/";
  const clean = relPath.replace(/^\/+/, "");
  return `${base.endsWith("/") ? base : `${base}/`}${clean}`;
}

export const BRAND_LOGO = () => publicAsset("images/Runink_Logo_v2.png");
/** The campus at sunset, with the board on the tower left blank for our banner. */
export const CAMPUS_IMAGE = () => plate.url;
/** The glass doors you walk through on the way in, one leaf per half.
 *  The same pair FACE opens on its own entry: there is one picture of them. */
export const LOBBY_DOORS = () => glass.url;
/** The tower lobby's two glass leaves, painted on the campus frame. */
export const CAMPUS_DOORS = () => publicAsset("images/campus-doors.webp");
export const TOWER_CUTAWAY_IMAGE = () => publicAsset("images/tower-cutaway.webp");

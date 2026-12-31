import type { ImgHTMLAttributes } from "react";

import runinkLogo from "@/assets/runink-logo.png.asset.json";
import { brand } from "@/lib/brand";

/**
 * The Runink mark in the chrome: the documentation header, the apps index and the chat pane.
 *
 * This used to be a 30 KB inline vector glyph of the previous logo, filled with `currentColor` so
 * it took the theme's foreground colour. The current logo is full-colour artwork, which no
 * single-colour path can carry, so the mark renders the canonical raster instead and no longer
 * follows the text colour. Callers keep passing a size through `className`; `object-contain` keeps
 * the square artwork undistorted inside a non-square box.
 */
export function RuninkMark({
  className = "h-7 w-7",
  alt = "Runink",
  ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <img
      src={brand(runinkLogo.url)}
      alt={alt}
      className={`${className} object-contain`}
      {...props}
    />
  );
}

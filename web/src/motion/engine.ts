/**
 * The one place Anime.js is imported.
 *
 * Subpath imports, so the bundler takes only the modules used here and not the
 * whole library. Version 4.5.0, MIT, pinned exactly in package.json. This file is
 * loaded with a dynamic import() from useHomeMotion, so none of it is in the
 * first JavaScript a visitor downloads, and a page without motion never fetches it.
 */
import { animate } from "animejs/animation";
import { createAnimatable } from "animejs/animatable";
import { engine } from "animejs/engine";
import { createDrawable, createMotionPath, morphTo } from "animejs/svg";
import { createTimeline } from "animejs/timeline";
import { cleanInlineStyles, set, stagger } from "animejs/utils";

/* Stop every running animation while the tab is in the background. This is the
   library's default; it is stated here so a change in a later version cannot
   quietly turn it off. */
engine.pauseOnDocumentHidden = true;

/* The svg helpers are named exports on the subpath, but the barrel groups them
   under `svg`. Rebuild that shape so callers read the same either way. */
const svg = { createDrawable, createMotionPath, morphTo };

export { animate, createAnimatable, createTimeline, cleanInlineStyles, set, stagger, svg };

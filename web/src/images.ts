// SPDX-License-Identifier: LicenseRef-Runink-Proprietary
// SPDX-FileCopyrightText: 2026 Runink
//
// Pictures the build did not find in public/images/ (vite.config.ts lists them at build time).
//
// Two screenshots are held out of git until the owner has reviewed them. A page that would show
// one leaves that figure out instead of rendering a broken-image icon.

declare const __MISSING_IMAGES__: string[] | undefined;

/** True when the picture a descriptor names is not a file in public/images/ for this build. */
export function imageMissing(descriptor: { original_filename: string }): boolean {
  const missing = typeof __MISSING_IMAGES__ === "undefined" ? [] : __MISSING_IMAGES__;
  return missing.includes(descriptor.original_filename);
}

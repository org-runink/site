// SPDX-License-Identifier: LicenseRef-Runink-Proprietary
// SPDX-FileCopyrightText: 2026 Runink
//
// How to install the packages a reader can run themselves.
//
// Every command and every number on this page is copied from the thing that
// ships it, never written from memory:
//
//   BARN  - barn-installer-public/install.sh, and the landing copy BARN wrote
//           for this purpose (barn-installer-out/landing-page-copy.md). The
//           one-liner is served from our own domain out of web/public/barn/,
//           so the page and the file it names ship together.
//   RIVER - river/docs/INSTALL.md (requirements, what the installer does) and
//           river/install.sh.
//
// If a command here stops working, the fix is in the installer, not in this
// file: change it there and copy it over.

import type { RoomId } from "@/data/rooms";

export type InstallStep = {
  label: string;
  /** A command the reader can paste. Omitted when the step is not typed. */
  command?: string;
  body: string;
};

export type ProductInstall = {
  title: string;
  intro: string;
  requirements: string[];
  steps: InstallStep[];
  notes: string[];
  action?: { label: string; href: string };
};

export const PRODUCT_INSTALL: Partial<Record<RoomId, ProductInstall>> = {
  barn: {
    title: "Run BARN on your own machine",
    intro:
      "A single-node BARN with a read-only SQL endpoint and a sample table, in one line. It installs under your home directory and needs no administrator rights.",
    requirements: [
      "Linux on x86_64",
      "`curl` or `wget`, plus `tar` and `sha256sum`",
      "No `sudo`: everything lands in your home directory",
    ],
    steps: [
      {
        label: "See what it would do",
        command: "curl -fsSL https://runink.org/barn/install.sh | sh -s -- --dry-run",
        body: "Prints the whole plan and changes nothing. Read it before you run the next line.",
      },
      {
        label: "Install and start it",
        command: "curl -fsSL https://runink.org/barn/install.sh | sh",
        body: "Downloads one archive, checks it against the published checksums before unpacking anything, then starts BARN.",
      },
      {
        label: "Get a login",
        command: "runink-barn-install token --user NAME",
        body: "Prints a short-lived read-only login. Connect with any PostgreSQL client: TLS is required, and the database is called `barn`.",
      },
    ],
    notes: [
      "It listens on this machine only, unless you pass `--listen`.",
      "Running it again is safe: a version already installed is left alone.",
      "`status`, `verify`, `stop` and `down` manage it afterwards. `down` removes only what the installer created.",
      "The sample table `sample.customers` holds 20 synthetic rows. The endpoint answers questions; it refuses writes.",
      "Pin a release with `--version`, or take the one the installer picks.",
    ],
    // The releases folder has no index page; this file is the one a reader
    // can actually open, and it is what the installer checks against.
    action: {
      label: "Checksums for the latest release",
      href: "https://runink.org/barn/releases/latest/SHA256SUMS",
    },
  },
  river: {
    title: "Install Runink River",
    intro:
      "River is a workstation that lives on a USB stick. Boot it, use it, and install it from there when you are ready. The image carries the whole system, so nothing is downloaded while it installs.",
    requirements: [
      "UEFI firmware",
      "An x86-64-v3 processor (AVX2, FMA, F16C) with at least two physical cores",
      "At least 8 GB of memory",
      "A whole disk of at least 64 GiB",
    ],
    steps: [
      {
        label: "Write the stick",
        body: "The installer verifies the release signature and the image's checksum before it writes anything, and stops if either fails.",
      },
      {
        label: "Boot it and try it",
        body: "River runs from the stick first. You can use the desktop, see your hardware recognised, and decide afterwards whether to keep it.",
      },
      {
        label: "Install from the desktop",
        body: "Nothing has to be typed. Every screen has one obvious button, and the technical detail sits behind a Details link for the people who want it.",
      },
    ],
    notes: [
      "The installer never escalates privileges: a step that needs root prints the exact command for you to run.",
      "It sends nothing anywhere. The only requests it makes are for the release files and the signing key.",
    ],
    action: { label: "Request the image", href: "/contact?product=river&intent=demo" },
  },
};

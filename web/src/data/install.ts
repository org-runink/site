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
    /*
     * What install.sh actually checks, not what it would be nice to need. `gpg` belongs on this
     * list: the script verifies SHA256SUMS against a pinned key fingerprint, and a signature IS
     * published, so a machine without gpg is refused rather than falling back to the plain sums.
     */
    requirements: [
      "Linux on x86_64 — aarch64 is not built yet",
      "`curl` or `wget`, plus `tar`, `sha256sum` and `gpg`",
      "No `sudo`: everything lands in `~/.local/bin`, and it refuses to run as root",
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
  runi: {
    title: "Use RUNI inside your own handler",
    intro:
      "RUNI is a set of Go packages you call in-process. There is nothing to deploy and nothing to run beside your service: add the module, import the one package you need, and call it.",
    requirements: [
      "Go 1.24 or newer",
      "Nothing else: no package in RUNI has a dependency, and none of them use cgo",
      "Nothing to run beside your service: no sidecar, no model, no network call",
    ],
    steps: [
      {
        label: "Add the module",
        command: "go get github.com/org-runink/runi",
        body: "One module, twenty packages. Take the one you need: a few build on a sibling inside the module, but nothing from outside the standard library comes with it.",
      },
      {
        label: "Rank documents in the request",
        command: `package main

import (
\t"fmt"

\t"github.com/org-runink/runi/bm25"
)

func main() {
\tix := bm25.New([]bm25.Document{
\t\t{ID: "kb-1", Text: "Payment failed with ERR-4021: card declined by issuer"},
\t\t{ID: "kb-2", Text: "ERR-4022 means the payment gateway timed out; retry later"},
\t\t{ID: "kb-3", Text: "How to update the card on file for a subscription"},
\t\t{ID: "kb-4", Text: "Shipping times for international orders"},
\t}, bm25.Options{})

\tfor _, r := range ix.Search("err-4021 card declined", 2) {
\t\tfmt.Printf("%s %.3f\\n", r.ID, r.Score)
\t}
}`,
        body: "Search without a model: the index is built in memory from the documents you pass it, and the search runs inside the request.",
      },
      {
        label: "Run it",
        command: "go run .",
        body: "Prints `kb-1 3.705` then `kb-2 0.646`. The exact code wins first place; the second document places only on the word it shares.",
      },
    ],
    notes: [
      "This is the example that ships with the package, so Go checks those two numbers on every run of its test suite.",
      "`Search` also returns `Terms`, the per-word contribution to a score, so a rank can be explained rather than asserted.",
      "Every package is Apache-2.0 and separate from the commercial products: read the source before you depend on it.",
      "Pick one package. `bm25` ranks text, `salvage` gets JSON out of a model reply, `memo` remembers an answer, `budget` keeps a deadline.",
    ],
    action: { label: "Read the source on GitHub", href: "https://github.com/org-runink/runi" },
  },
  river: {
    title: "Install Runink River",
    intro:
      "River is a workstation that lives on a USB stick. Boot it, use it, and install it from there when you are ready. The image carries the whole system, so nothing is downloaded while it installs.",
    /*
     * These are the installer's own minimums, from river's
     * crates/river-guide/bundles/river/10-before-you-begin.md. They are not advisory: the install
     * plan measures the machine and REFUSES one below them, so understating any of these here
     * sends somebody to a download that cannot install. This page previously said 8 GB and two
     * cores, which are both below the floor.
     */
    requirements: [
      "UEFI firmware — legacy BIOS boot is not supported",
      "An x86-64-v3 processor (AVX2, FMA, F16C, BMI1/2, MOVBE) with at least 4 physical cores",
      "At least 16 GB of memory — the models a node serves can raise that, and the install plan says by how much",
      "A whole disk of at least 64 GiB, and about 200 GiB usable in the pool",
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

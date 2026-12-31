// SPDX-License-Identifier: LicenseRef-Runink-Proprietary
// SPDX-FileCopyrightText: 2026 Runink

/**
 * What the open-source libraries measure about themselves.
 *
 * Every figure on this page is copied from org-runink/runi, which is public and
 * Apache-2.0, and nothing here is computed for the website:
 *
 *   speed     - benchmarks/README.md, the "Where runi wins" and "Where the
 *               margin is thin" tables. Those are medians of five runs for runi
 *               and three for Python, each itself a median over repetitions, so
 *               they differ slightly from the single-run results_*.json beside
 *               them. The README is the repository's own published comparison
 *               and it is what we quote.
 *   accuracy  - benchmarks/results_runi.json and results_statsmodels.json.
 *   memo      - benchmarks/results_memo.json and results_lru.json.
 *   quality   - .github/workflows/ci.yml: the per-package coverage floors, the
 *               dependency check, and the Go version matrix. go.mod has no
 *               require block at all.
 *
 * The losses are published with the wins. The repository prints every row it
 * measures, including the two it wins by a hair, and the website does the same:
 * a benchmark that shows only its wins tells a reader nothing, because they
 * cannot see what it left out.
 *
 * If a figure here stops matching the repository, the repository is right.
 * Re-run the benchmarks there and copy the new numbers over; never edit one here
 * to make a claim rounder.
 */

export type Benchmark = {
  operation: string;
  runi: string;
  other: string;
  otherLib: string;
  factor: string;
};

/** Where runi is faster, biggest margin first. From benchmarks/README.md. */
export const SPEED: Benchmark[] = [
  {
    operation: "BM25 query ×200, 5,000 documents",
    runi: "3.92 ms",
    other: "628.3 ms",
    otherLib: "rank-bm25",
    factor: "160×",
  },
  {
    operation: "Pearson correlation, n=200,000",
    runi: "0.123 ms",
    other: "5.15 ms",
    otherLib: "scipy.stats.pearsonr",
    factor: "41.9×",
  },
  {
    operation: "ARIMAX fit, n=10,000",
    runi: "12.52 ms",
    other: "244.9 ms",
    otherLib: "statsmodels",
    factor: "19.6×",
  },
  {
    operation: "ARIMAX fit, n=2,000",
    runi: "3.34 ms",
    other: "49.93 ms",
    otherLib: "statsmodels",
    factor: "15.0×",
  },
  {
    operation: "Avro OCF write, 20,000 rows",
    runi: "1.10 ms",
    other: "15.27 ms",
    otherLib: "fastavro",
    factor: "13.9×",
  },
  {
    operation: "Spearman correlation, n=200,000",
    runi: "3.51 ms",
    other: "41.58 ms",
    otherLib: "scipy",
    factor: "11.9×",
  },
  {
    operation: "Index 5,000 documents",
    runi: "19.3 ms",
    other: "171.3 ms",
    otherLib: "sklearn TfidfVectorizer",
    factor: "8.9×",
  },
  {
    operation: "Avro OCF read, 20,000 rows",
    runi: "1.96 ms",
    other: "17.17 ms",
    otherLib: "fastavro",
    factor: "8.8×",
  },
  {
    operation: "Seasonal decomposition, n=4,000",
    runi: "0.0213 ms",
    other: "0.1815 ms",
    otherLib: "statsmodels seasonal_decompose",
    factor: "8.5×",
  },
  {
    operation: "OLS trend + t-test, n=100,000",
    runi: "0.0465 ms",
    other: "0.300 ms",
    otherLib: "scipy.stats.linregress",
    factor: "6.4×",
  },
  {
    operation: "BM25 index build, 5,000 documents",
    runi: "19.3 ms",
    other: "93.5 ms",
    otherLib: "rank-bm25",
    factor: "4.8×",
  },
];

/**
 * The rows won by very little. These are published because they are the ones
 * most likely to flip on other hardware, other data, or the next release of the
 * library being measured against.
 */
export const THIN: Benchmark[] = [
  {
    operation: "Seasonal split by least squares, n=4,000",
    runi: "0.155 ms",
    other: "0.182 ms",
    otherLib: "statsmodels",
    factor: "1.17×",
  },
  {
    operation: "toon decode, 2,000 rows",
    runi: "1.746 ms",
    other: "1.806 ms",
    otherLib: "Go encoding/json",
    factor: "1.03×",
  },
];

export const METHOD =
  "Measured October 2026 on one machine, an ASUS Ascent GX10 (NVIDIA GB10) with 20 cores, aarch64, Linux 6.17, running Go 1.27.2 and Python 3.12.3, on the same generated data in the same session. Everything ran on CPU; medians of repeated runs, warm-up discarded. The data is generated, never captured. Absolute figures belong to that machine; the ratios are the portable part, and even those move with your data.";

/**
 * Speed means nothing if the answer is worse, so the ARIMAX benchmark checks
 * the answer too: 200 trials, both libraries on the same generated series.
 *
 * The two use different estimators -- runi/arimax alternates a prewhitened GLS
 * fit with an ARMA refit, statsmodels runs exact MLE through a Kalman filter --
 * so agreeing this closely is a result about the implementation, not a
 * tautology. From results_runi.json and results_statsmodels.json.
 */
export const ACCURACY = [
  { label: "Forecast RMSE", runi: "1.3160", other: "1.3160" },
  { label: "Interval coverage, 1,200 points", runi: "94.5%", other: "94.5%" },
  { label: "AR coefficient RMSE", runi: "0.0506", other: "0.0506" },
  { label: "Seconds per fit", runi: "0.0013", other: "0.0153" },
];

/**
 * What a cache does when the answer is not there yet and sixty-four callers
 * want it at once. From results_memo.json and results_lru.json: the same 5 ms
 * of work, the same 64 callers.
 *
 * This is the one comparison here that is not about speed. Both caches return
 * the right answer; one of them does the work once.
 */
export const STAMPEDE = {
  callers: 64,
  runiRuns: 1,
  otherRuns: 64,
  runiHit: "19.6 ns",
  otherHit: "36.6 ns",
};

/** Checked by CI on every push, not asserted here. From .github/workflows/ci.yml and go.mod. */
export const QUALITY = [
  {
    figure: "100%",
    label: "statement coverage",
    note: "Every package, with its own floor in CI. A per-package floor, never one module-wide number: a strong package cannot pay for a weak one.",
  },
  {
    figure: "0",
    label: "outside dependencies in the Go library",
    note: "go.mod has no require block and CI fails the build if one appears, so nothing outside the standard library comes in, and there is no cgo. The Rust crates are a separate workspace and do use third-party crates.",
  },
  {
    figure: "20 + 21",
    label: "Go packages and Rust crates",
    note: "Take only the one you need. A few build on a sibling inside the module (forecasting uses the statistics package) but nothing from outside comes with it.",
  },
  {
    figure: "1.24 – 1.26",
    label: "Go versions tested",
    note: "All three on every push, each on its own toolchain rather than the newest one available.",
  },
];

/**
 * The same measurements, for the landing page, where the reader is a buyer and
 * not an engineer.
 *
 * Three claims, no package names, no units a reader has to interpret. Each one
 * rests on the same JSON as the tables on the product page, and each was
 * checked for overclaiming before it was written down:
 *
 *   - "a common caching tool", not "the standard tool": the comparison is
 *     against Python's functools.lru_cache, which is one common tool and not a
 *     standard for everyone.
 *   - "just as accurate", not "the same answer": the forecast error and the
 *     94.5% interval coverage are identical, but the coefficient error differs
 *     in the fifth decimal and the two use different estimators. Just as
 *     accurate is what 200 trials support; identical is not.
 *   - "our core library", singular, and named as the Go library: go.mod has no
 *     require block and CI enforces it, but the Rust crates in the same
 *     repository do use third-party crates. "Our libraries depend on nothing"
 *     would be false.
 *
 * A claim that needs a caveat to be true does not belong here, because there is
 * no room for the caveat. It belongs on the product page, with its table.
 */
export const PLAIN = [
  {
    headline: "Sixty-four requests, one piece of work",
    short: "A common caching tool would do the same job sixty-four times over.",
  },
  {
    headline: "Just as accurate, about twelve times faster",
    short:
      "Our forecasting matches the statistics package people already trust, over two hundred trials.",
  },
  {
    headline: "Nothing else to audit",
    short: "Our core library depends on nothing but the language it is written in.",
  },
  {
    headline: "Our AI runs on servers we operate",
    short:
      "The models answering you are ours, running on our own machines, not a third-party AI service.",
  },
];

/*
 * A NOTE ON THE LAST CLAIM.
 *
 * "Our AI runs on servers we operate" is about where our own models run:
 * llama.cpp, whisper.cpp and stable-diffusion.cpp, on our hardware. That is
 * checkable, and it is the part buyers ask about.
 *
 * Stronger forms of this claim were proposed and are not used. A claim about
 * isolation or about where data can never go is a security claim, and a
 * security claim belongs on a public page only once the people who run the
 * systems have confirmed it end to end. Until then the weaker true sentence is
 * worth more than the stronger one, because a reviewer who breaks one claim
 * stops believing the rest of the page.
 *
 * This repository is public. Do not record here, or in a commit message, what
 * was checked and found wanting -- that is a map for somebody. The detail sits
 * with the team that owns those systems.
 */

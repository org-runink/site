/**
 * Every library Runink publishes: twenty Go packages and twenty-one Rust crates.
 *
 * GENERATED from the runi repository's own source — each Go summary is the first sentence of that
 * package's `// Package …` doc comment, and each Rust summary and version is the crate's
 * Cargo.toml, which is what crates.io shows. Transcribing forty-one descriptions by hand is how a
 * list like this ends up claiming seventeen of something, so none of it was typed.
 *
 * The links go to where the library actually lives — pkg.go.dev and crates.io — rather than to a
 * page of ours about it. Somebody reading this list wants the API, the versions and the source.
 *
 * To refresh: scripts/gen-libraries.sh in this repo, against runi's origin/main.
 */
export type Library = {
  name: string;
  summary: string;
  url: string;
  version?: string;
};

/** The Go packages, in the order runi's CI lists them. `go get github.com/org-runink/runi`. */
export const GO_PACKAGES: Library[] = [
  {
    name: "arimax",
    summary:
      "Fits and forecasts ARIMAX models — ARIMA with exogenous regressors — using only the Go standard library.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/arimax",
  },
  {
    name: "memo",
    summary:
      "Is an in-process memoization cache with single-flight coalescing, TTL expiry and LRU eviction, using only the standard library.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/memo",
  },
  {
    name: "lazy",
    summary: "Provides deferred values that can be started early.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/lazy",
  },
  {
    name: "stats",
    summary:
      "Is the first ten minutes of a data problem: look at the numbers, split them, scale them, and check whether two columns move together.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/stats",
  },
  {
    name: "bm25",
    summary: "Ranks documents against a query by the words they share.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/bm25",
  },
  {
    name: "avro",
    summary:
      "Is a dependency-free (standard-library-only) implementation of the Apache Avro binary encoding and the Avro Object Container File (OCF) format — enough of the spec to persist typed records to object storage in a self-describing, splittable, compressed container.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/avro",
  },
  {
    name: "barn",
    summary:
      "Is an append-only, versioned key/value table kept entirely on the object store — the Delta/Iceberg pattern, scaled down to application metadata.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/barn",
  },
  {
    name: "salvage",
    summary:
      "Gets JSON out of text that was supposed to be JSON and is not quite: a language model's reply.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/salvage",
  },
  {
    name: "budget",
    summary:
      "Splits one deadline between the phases of a piece of work, and keeps an honest record of how each phase spent its share.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/budget",
  },
  {
    name: "season",
    summary:
      "Finds the repeating pattern in a series and the points where its trend breaks, and splits the series into trend, season and residual.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/season",
  },
  {
    name: "chain",
    summary:
      "Makes a sequence of records tamper-evident: each record is sealed with a hash that covers the record before it, so changing, moving or swapping one breaks the chain at that point, and Verify says where and how.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/chain",
  },
  {
    name: "toml",
    summary: "Reads TOML v1.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/toml",
  },
  {
    name: "toon",
    summary:
      "Reads and writes TOON, a token-oriented object notation that models emit instead of JSON when the point is to spend fewer tokens.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/toon",
  },
  {
    name: "drift",
    summary: "Tells you when a stream of measurements has changed regime.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/drift",
  },
  {
    name: "rate",
    summary:
      "Turns cumulative counters into per-interval rates, and keeps bounded-memory summaries of those rates.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/rate",
  },
  {
    name: "tree",
    summary:
      "Attributes a quantity measured per node of a hierarchy to the subtrees that cause it, and keeps that attribution current as single nodes change.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/tree",
  },
  {
    name: "sustain",
    summary: "Keeps a decision made on a noisy series from flapping around its threshold.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/sustain",
  },
  {
    name: "throttle",
    summary: "Caps how often something may act: per interval, per target, and after failures.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/throttle",
  },
  {
    name: "ingress",
    summary:
      "Records defensible evidence about who connected, for a service that sits behind a TLS-terminating proxy such as HAProxy.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/ingress",
  },
  {
    name: "otlp",
    summary:
      "Encodes OpenTelemetry logs and metrics as OTLP protobuf and sends them over HTTP, using the standard library alone.",
    url: "https://pkg.go.dev/github.com/org-runink/runi/otlp",
  },
];

/** The Rust crates, alphabetical. `cargo add <name>`. Versions are those published on crates.io. */
export const RUST_CRATES: Library[] = [
  {
    name: "runi-avro",
    version: "0.1.1",
    summary:
      "Apache Avro binary encoding and Object Container Files (null and deflate codecs), std only.",
    url: "https://crates.io/crates/runi-avro",
  },
  {
    name: "runi-barn-opensearch",
    version: "0.1.1",
    summary:
      "Index a Barn table's change feed into OpenSearch through the _bulk API: idempotent replays, partial-failure reports, retry with backoff.",
    url: "https://crates.io/crates/runi-barn-opensearch",
  },
  {
    name: "runi-barn-otel",
    version: "0.1.1",
    summary:
      "OpenTelemetry traces and metrics for Barn: a Store wrapper counting and timing every object-store call and every lost commit race, plus table-operation spans.",
    url: "https://crates.io/crates/runi-barn-otel",
  },
  {
    name: "runi-barn",
    version: "0.2.1",
    summary:
      "Append-only versioned key/value tables on an object store: Avro data files, a JSON commit log, time travel, every object sealed at rest.",
    url: "https://crates.io/crates/runi-barn",
  },
  {
    name: "runi-bm25",
    version: "0.1.1",
    summary: "BM25 document ranking: Unicode tokeniser, flat postings, explained scores.",
    url: "https://crates.io/crates/runi-bm25",
  },
  {
    name: "runi-budget",
    version: "0.1.1",
    summary:
      "One deadline split between the phases of a piece of work, with an honest ledger of how each spent its share.",
    url: "https://crates.io/crates/runi-budget",
  },
  {
    name: "runi-chain",
    version: "0.1.1",
    summary: "Tamper-evident hash chains: seal records, verify where and how a chain broke.",
    url: "https://crates.io/crates/runi-chain",
  },
  {
    name: "runi-context",
    version: "0.1.1",
    summary:
      "Cancellation and deadlines for blocking waits, the std-only analogue of Go's context.Context.",
    url: "https://crates.io/crates/runi-context",
  },
  {
    name: "runi-delta",
    version: "0.1.1",
    summary:
      "Embedded Delta Lake tables (Parquet data + _delta_log JSON), every file sealed at rest.",
    url: "https://crates.io/crates/runi-delta",
  },
  {
    name: "runi-drift",
    version: "0.1.1",
    summary:
      "Streaming regime-change detection: Welford, EWMA, EWMA chart, CUSUM, Page-Hinkley and decayed counter rates.",
    url: "https://crates.io/crates/runi-drift",
  },
  {
    name: "runi-forecast",
    version: "0.1.1",
    summary:
      "ARIMAX fitting and forecasting, and seasonal decomposition (period detection, Fourier seasonality, trend changepoints), std only.",
    url: "https://crates.io/crates/runi-forecast",
  },
  {
    name: "runi-lazy",
    version: "0.1.1",
    summary: "Deferred values computed at most once, that can be started early and composed.",
    url: "https://crates.io/crates/runi-lazy",
  },
  {
    name: "runi-rate",
    version: "0.1.1",
    summary:
      "Per-interval rates from cumulative counters (wraps and resets), windowed min/max, peak and polling-interval summaries.",
    url: "https://crates.io/crates/runi-rate",
  },
  {
    name: "runi-salvage",
    version: "0.1.1",
    summary:
      "JSON out of a language model's reply: scan prose for balanced values and decode the first that fits a typed destination.",
    url: "https://crates.io/crates/runi-salvage",
  },
  {
    name: "runi-seal",
    version: "0.1.1",
    summary:
      "AES-256-GCM envelope encryption for data at rest: a random DEK per object, wrapped by a rotating KEK.",
    url: "https://crates.io/crates/runi-seal",
  },
  {
    name: "runi-stats",
    version: "0.1.1",
    summary: "Describe, split, scale and test a column: the first ten minutes of a data problem.",
    url: "https://crates.io/crates/runi-stats",
  },
  {
    name: "runi-sustain",
    version: "0.1.1",
    summary:
      "Anti-flap decisions on noisy series: hysteresis, debounce, N-of-M, banded levels with deadbands, slew limiting.",
    url: "https://crates.io/crates/runi-sustain",
  },
  {
    name: "runi-throttle",
    version: "0.1.1",
    summary:
      "Caps on how often something acts: GCRA bucket, fixed-window quota, per-key cooldown, jittered backoff, circuit breaker.",
    url: "https://crates.io/crates/runi-throttle",
  },
  {
    name: "runi-toml",
    version: "0.1.0",
    summary:
      "A strict TOML v1.0.0 reader: the document as values, with the line and column of every problem, std only.",
    url: "https://crates.io/crates/runi-toml",
  },
  {
    name: "runi-toon",
    version: "0.1.1",
    summary:
      "TOON, the token-frugal table format models write: reader, writer, typed encode/decode.",
    url: "https://crates.io/crates/runi-toon",
  },
  {
    name: "runi-tree",
    version: "0.1.0",
    summary:
      "Subtree sums, maxima and top-k over a hierarchy, kept current as single nodes change, std only.",
    url: "https://crates.io/crates/runi-tree",
  },
];

import { describe, expect, it } from "vitest";
import { libraries } from "@/data/site";

const river = libraries.find((library) => library.id === "river");
const runi = libraries.find((library) => library.id === "runi");

describe("Libraries product content", () => {
  it("describes RIVER's KDE Plasma Try or Install desktop", () => {
    expect(river?.about.join(" ")).toContain("KDE Plasma");
    expect(river?.about.join(" ")).toContain("pick Try or Install");
    expect(river?.about.join(" ")).toContain("Nothing is installed until you say so");
  });

  it("publishes the supplied RIVER Linux installer commands", () => {
    expect(river?.commands?.lines).toEqual([
      "curl -fsSL https://raw.githubusercontent.com/org-runink/river/main/install.sh | sh -s -- --dry-run",
      "curl -fsSL https://raw.githubusercontent.com/org-runink/river/main/install.sh | sh -s -- --write /dev/sdX",
    ]);
  });

  it("describes standalone RUNI packages using only the standard library, without a count", () => {
    const text = [runi?.role ?? "", ...(runi?.about ?? [])].join(" ");
    expect(text).toContain("small Go packages");
    expect(text).toContain("Rust crates named runi-<topic> on crates.io");
    expect(text).not.toMatch(/\b(eighteen|nineteen|\d+ (Go )?packages)\b/i);
    expect(runi?.about.join(" ")).toContain("Each package stands on its own");
    expect(runi?.principles?.[0]?.body).toContain("Standard library only");
  });

  it("links RUNI's package guide and published benchmarks", () => {
    expect(runi?.docs).toBe("https://docs.runink.org/runi/user-guide/choosing");
    expect(runi?.principles?.[1]?.href).toBe("https://pkg.go.dev/github.com/org-runink/runi#readme-benchmarks");
  });

  it("explains how RUNI fits Kubernetes and microservice environments, with no Spark or Python framing", () => {
    const enhances = runi?.enhances;
    const items = enhances?.items ?? [];
    expect(items).toHaveLength(4);
    const text = [
      enhances?.heading ?? "",
      enhances?.lead ?? "",
      ...items.map((item) => `${item.tag} ${item.title} ${item.body}`),
    ].join(" ");
    expect(text).not.toMatch(/spark|python/i);
    expect(text).toContain("Kubernetes pods and Linux edge nodes");
    expect(text).toContain("Ollama, vLLM, llama.cpp");
    expect(enhances?.href).toBe("https://pkg.go.dev/github.com/org-runink/runi#readme-benchmarks");
  });
});

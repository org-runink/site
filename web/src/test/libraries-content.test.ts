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

  it("describes eighteen standalone RUNI packages using only the standard library", () => {
    expect(runi?.role).toContain("Eighteen");
    expect(runi?.about.join(" ")).toContain("eighteen small Go packages");
    expect(runi?.about.join(" ")).toContain("Each package stands on its own");
    expect(runi?.principles?.[0]?.body).toContain("Standard library only");
  });

  it("links RUNI's package guide and published benchmarks", () => {
    expect(runi?.docs).toBe("https://docs.runink.org/runi/user-guide/choosing");
    expect(runi?.principles?.[1]?.href).toBe("https://pkg.go.dev/github.com/org-runink/runi#readme-benchmarks");
  });

  it("explains how RUNI fits Spark, Kubernetes and microservice environments", () => {
    const enhances = runi?.enhances;
    const items = enhances?.items ?? [];
    expect(items).toHaveLength(4);
    const text = [
      enhances?.heading ?? "",
      enhances?.lead ?? "",
      ...items.map((item) => `${item.tag} ${item.title} ${item.body}`),
    ].join(" ");
    expect(text).toContain("Spark");
    expect(text).toContain("Kubernetes pods and Linux edge nodes");
    expect(text).toContain("Ollama, vLLM, llama.cpp");
    expect(enhances?.href).toBe("https://pkg.go.dev/github.com/org-runink/runi#readme-benchmarks");
  });
});

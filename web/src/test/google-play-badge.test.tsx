import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { GooglePlayBadge } from "@/components/store/GooglePlayBadge";

// The badge must never point at a listing that does not exist: with no URL it
// says the app is coming to Google Play shortly and stays inert.
describe("Google Play badge", () => {
  it("links to the exact listing URL when one is supplied", () => {
    const url = "https://play.google.com/store/apps/details?id=org.runink.pulse";
    render(<GooglePlayBadge href={url} product="PULSE" />);

    const link = screen.getByRole("link", { name: "Get PULSE on Google Play" });
    expect(link.getAttribute("href")).toBe(url);
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
    expect(link).toHaveTextContent("Get it on");
    expect(link).toHaveTextContent("Google Play");
  });

  it("says coming soon and offers no link while a product has no listing", () => {
    render(<GooglePlayBadge href={null} product="TIDDE" />);

    expect(screen.queryByRole("link")).toBeNull();
    const badge = screen.getByText("Google Play").closest(".gp-badge");
    expect(badge?.getAttribute("aria-disabled")).toBe("true");
    expect(badge).toHaveTextContent("Coming soon on");
  });

  it("tells PULSE visitors the app is coming to Google Play shortly", () => {
    render(<GooglePlayBadge href={null} product="PULSE" />);

    const badge = screen.getByText("Google Play").closest(".gp-badge");
    expect(badge?.getAttribute("title")).toBe("PULSE is coming to Google Play shortly");
    expect(badge).toHaveTextContent("Coming soon on");
    expect(screen.queryByRole("link")).toBeNull();
  });
});

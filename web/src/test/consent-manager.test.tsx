import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ConsentManager } from "@/components/consent/ConsentManager";

function savedChoice(purpose: string) {
  return JSON.parse(localStorage.getItem(`cookie_consent_${purpose}`) ?? "null")?.choice;
}

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe("consent categories", () => {
  it("saves independent functional, analytics, performance and advertisement choices", () => {
    render(
      <>
        <div id="site-content" />
        <ConsentManager />
      </>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Cookie settings" }));
    fireEvent.click(screen.getByRole("switch", { name: "Allow functional" }));
    fireEvent.click(screen.getByRole("switch", { name: "Allow performance" }));
    fireEvent.click(screen.getByRole("switch", { name: "Allow advertisement" }));
    fireEvent.click(screen.getByRole("button", { name: "Save my preferences" }));

    expect(JSON.parse(localStorage.getItem("runink_consent_preferences") ?? "null")).toEqual({
      functional: "granted",
      performance: "granted",
    });
    expect(savedChoice("analytics")).toBe("denied");
    expect(savedChoice("advertising")).toBe("granted");
  });
});

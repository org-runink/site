import { useEffect, useRef, useState } from "react";
import { ChevronDown, Cookie } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Choice } from "@/lib/consent";

export const OPEN_COOKIE_SETTINGS = "runink:open-cookie-settings";
const PRIVACY_URL = "/privacy";
const PREFERENCES_KEY = "runink_consent_preferences";

type OptionalCategory = "functional" | "analytics" | "performance" | "advertisement";
type Preferences = Record<OptionalCategory, Choice>;

const DEFAULT_PREFERENCES: Preferences = {
  functional: "denied",
  analytics: "denied",
  performance: "denied",
  advertisement: "denied",
};

const CATEGORIES: Array<{
  id: "necessary" | OptionalCategory;
  label: string;
  summary: string;
  details: string;
}> = [
  {
    id: "necessary",
    label: "Necessary",
    summary:
      "Necessary features are required to enable the basic features of this site, such as keeping each page on the same site version and remembering your consent preferences.",
    details:
      "Our hosting provider sets one strictly necessary cookie to keep each page you load on the same site version. It holds no information about you and expires within 7 days.",
  },
  {
    id: "functional",
    label: "Functional",
    summary:
      "Functional features help perform certain functionalities like sharing the content of the website, collecting feedback, and other third-party features.",
    details: "None currently active on this site.",
  },
  {
    id: "analytics",
    label: "Analytics",
    summary:
      "Analytics helps us understand how visitors interact with the website, including visits, clicks, and other actions.",
    details:
      "We count visits without identifying you. If accepted, we also measure clicks and other actions.",
  },
  {
    id: "performance",
    label: "Performance",
    summary:
      "Performance features are used to understand and analyse the key performance indexes of the website to help deliver a better user experience.",
    details: "None currently active on this site.",
  },
  {
    id: "advertisement",
    label: "Advertisement",
    summary:
      "Advertisement features are used to provide visitors with customised advertisements based on previously visited pages and to measure campaign effectiveness.",
    details: "None currently active on this site.",
  },
];

function readLocalPreference(category: "functional" | "performance"): Choice {
  try {
    return JSON.parse(localStorage.getItem(PREFERENCES_KEY) ?? "null")?.[category] === "granted"
      ? "granted"
      : "denied";
  } catch {
    return "denied";
  }
}

function readPreferences(): Preferences {
  return {
    functional: readLocalPreference("functional"),
    analytics: readChoice("analytics") ?? "denied",
    performance: readLocalPreference("performance"),
    advertisement: readChoice("advertising") ?? "denied",
  };
}

function saveLocalPreferences(functional: Choice, performance: Choice) {
  try {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify({ functional, performance }));
  } catch {
    // Consent Mode still receives the analytics and advertising choices below.
  }
}

/** Site-wide consent dialog plus the permanent Cookie settings button, matching docs.runink.org. */
export function ConsentManager() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [preferences, setPreferences] = useState<Preferences>(DEFAULT_PREFERENCES);
  const [gpc, setGpc] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const dialog = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sync = () => {
      const signal =
        (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
      setGpc(signal);
      setPreferences(signal ? DEFAULT_PREFERENCES : readPreferences());
    };
    sync();
    void needsAnswer(["analytics"]).then((ask) => {
      if (ask) {
        setSettings(false);
        setOpen(true);
      }
    });
    const openSettings = () => {
      sync();
      setSettings(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS, openSettings);
    const off = onConsentChange(sync);
    return () => {
      window.removeEventListener(OPEN_COOKIE_SETTINGS, openSettings);
      off();
    };
  }, []);

  // Block the page while the visitor chooses: inert content, locked scroll, focus kept inside.
  useEffect(() => {
    const content = document.getElementById("site-content");
    if (!open) return;
    if (content) content.inert = true;
    document.body.style.overflow = "hidden";
    const first =
      dialog.current?.querySelector<HTMLElement>(".consent-actions button") ??
      dialog.current?.querySelector<HTMLElement>("button");
    first?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        return;
      }
      if (event.key !== "Tab" || !dialog.current) return;
      const items = [
        ...dialog.current.querySelectorAll<HTMLElement>(
          "button:not([disabled]), a[href], [role=switch]:not([disabled])",
        ),
      ];
      const start = items[0];
      const end = items[items.length - 1];
      if (!start || !end) return;
      if (event.shiftKey && document.activeElement === start) {
        event.preventDefault();
        end.focus();
      } else if (!event.shiftKey && document.activeElement === end) {
        event.preventDefault();
        start.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      if (content) content.inert = false;
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open, settings]);

  const close = () => {
    setOpen(false);
    launcher.current?.focus();
  };
  const finishAll = (choice: Choice) => {
    saveChoices({ analytics: choice, advertising: choice });
    saveLocalPreferences(choice, choice);
    setPreferences(gpc ? DEFAULT_PREFERENCES : readPreferences());
    close();
  };
  const finishPreferences = () => {
    saveChoices({ analytics: preferences.analytics, advertising: preferences.advertisement });
    saveLocalPreferences(preferences.functional, preferences.performance);
    setPreferences(readPreferences());
    close();
  };
  const privacy = <a href={PRIVACY_URL}>privacy policy</a>;

  return (
    <>
      {open && (
        <div className="consent-backdrop">
          <div
            ref={dialog}
            className="consent-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="consent-title"
            aria-describedby="consent-desc"
          >
            <h2 id="consent-title">
              {settings ? "Customise consent preferences" : "Your privacy choices"}
            </h2>
            <div className="consent-body" id="consent-desc">
              {settings ? (
                <>
                  <p>
                    We use essential and optional features to help you navigate efficiently and
                    understand how the site is used. Basic visit statistics are counted without
                    identifying you. Read our {privacy} for details.
                  </p>
                  <p>
                    Necessary features are always active because they keep the site working.
                    Optional categories are only enabled with your consent, and your choice is saved
                    in this browser for 6 months after you reject and 12 months after you accept.
                  </p>
                  {gpc && (
                    <p role="status" className="consent-note">
                      Your browser’s privacy signal applies, so optional choices are off and cannot
                      be changed here.
                    </p>
                  )}
                  <div className="consent-rows">
                    {CATEGORIES.map((category) => (
                      <div className="consent-row" key={category.id}>
                        <div className="consent-row-head">
                          <button
                            type="button"
                            aria-expanded={Boolean(expanded[category.id])}
                            onClick={() =>
                              setExpanded((current) => ({
                                ...current,
                                [category.id]: !current[category.id],
                              }))
                            }
                          >
                            <ChevronDown
                              size={16}
                              className={expanded[category.id] ? "" : "-rotate-90"}
                              aria-hidden="true"
                            />
                            {category.label}
                          </button>
                          {category.id === "necessary" ? (
                            <span className="consent-always">Always active</span>
                          ) : (
                            <Switch
                              aria-label={`Allow ${category.label.toLowerCase()}`}
                              checked={preferences[category.id] === "granted" && !gpc}
                              disabled={gpc}
                              onCheckedChange={(enabled) =>
                                setPreferences((current) => ({
                                  ...current,
                                  [category.id]: enabled ? "granted" : "denied",
                                }))
                              }
                            />
                          )}
                        </div>
                        <p className="consent-summary">{category.summary}</p>
                        {expanded[category.id] && (
                          <p className="consent-details">{category.details}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <p>We count visits without identifying you.</p>
                  <p>If you accept, we also measure clicks and other actions.</p>
                  <p>
                    This helps us improve the site and measure our advertising. Read our {privacy}.
                  </p>
                </>
              )}
            </div>
            {settings ? (
              <div className="consent-actions consent-actions-3">
                <button type="button" onClick={() => finishAll("denied")}>
                  Reject all
                </button>
                <button type="button" disabled={gpc} onClick={finishPreferences}>
                  Save my preferences
                </button>
                <button type="button" disabled={gpc} onClick={() => finishAll("granted")}>
                  Accept all
                </button>
              </div>
            ) : (
              <div className="consent-actions">
                <div className="consent-actions-2">
                  <button type="button" onClick={() => finishAll("denied")}>
                    Reject all
                  </button>
                  <button type="button" onClick={() => finishAll("granted")}>
                    Accept all
                  </button>
                </div>
                <button type="button" className="consent-quiet" onClick={() => setSettings(true)}>
                  Cookie settings
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      <div className="consent-launch">
        <button
          ref={launcher}
          type="button"
          aria-label="Cookie settings"
          onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
        >
          <Cookie size={20} aria-hidden="true" />
        </button>
        <span aria-hidden="true">Cookie settings</span>
      </div>
    </>
  );
}

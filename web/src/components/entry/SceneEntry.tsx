import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "@tanstack/react-router";
import { PulseControlRoom, pulseLogoUrl, pulseRoomUrl } from "@/components/pulse/PulseControlRoom";
import { PulseCampaign } from "@/components/pulse/PulseCampaign";
import {
  LibraryAtelier,
  WorkshopDoor,
  atelierUrl,
  librariesLogoUrl,
} from "@/components/libraries/LibraryAtelier";
import faceDock from "@/assets/runink-face-dock.webp.asset.json";
import tideTerminal from "@/assets/runink-tide-terminal.webp.asset.json";
import {
  channelsAt,
  DESTINATIONS,
  JOURNEYS,
  PLATE_SIZE,
  TYPED,
  targetOnScreen,
  type JourneyId,
} from "./journeys";

type Entry = { enter: (id: JourneyId) => void; prime: (id: string) => void };
const EntryContext = createContext<Entry>({ enter: () => {}, prime: () => {} });
export const useSceneEntry = () => useContext(EntryContext);

const ASSETS: Record<JourneyId, string[]> = {
  pulse: [pulseRoomUrl, pulseLogoUrl],
  river: [atelierUrl, librariesLogoUrl],
  runi: [atelierUrl, librariesLogoUrl],
};
/** Arrival images of FACE and TIDE, warmed on hover/focus only (their entries stay untouched). */
const OTHER_ARRIVALS: Record<string, string[]> = { face: [faceDock.url], tide: [tideTerminal.url] };
const loads = new Map<string, Promise<void>>();
function preloadUrls(urls: string[]) {
  return Promise.all(
    urls.map((src) => {
      let p = loads.get(src);
      if (!p) {
        const img = new Image();
        img.src = src;
        p = img.decode().catch((e: unknown) => {
          loads.delete(src);
          throw e;
        });
        loads.set(src, p);
      }
      return p;
    }),
  ).then(() => {});
}
const preload = (id: JourneyId) => preloadUrls(ASSETS[id]);
const focusEl = (id: string) => document.getElementById(id)?.focus({ preventScroll: true });
/** Final decor selector on the destination page: same component as the last frame. */
const READY: Record<JourneyId, string> = {
  pulse: ".pulse-stage .pulse-room img",
  river: "#river .atelier img",
  runi: "#runi .atelier img",
};

/**
 * Root-mounted entry for PULSE and the RIVER/RUNI workshop, independent of
 * FACE's and TIDE's entries. Snapshots the scene as displayed, flies the camera
 * toward the plate target, opens on the shared final decor, navigates while the
 * settled frame stays on top, and releases once the destination decor is decoded.
 */
export function SceneEntryProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const layer = useRef<HTMLDivElement>(null);
  const snapshot = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const token = useRef(0);
  const frame = useRef(0);
  const [active, setActive] = useState<JourneyId | null>(null);

  const release = useCallback(() => {
    token.current += 1;
    cancelAnimationFrame(frame.current);
    snapshot.current?.replaceChildren();
    document.documentElement.classList.remove("scene-entering");
    busy.current = false;
    setActive(null);
  }, []);

  useEffect(() => {
    const back = () => release();
    const resize = () => {
      if (busy.current) release();
    };
    const key = (e: KeyboardEvent) => {
      if (!busy.current) return;
      if (e.key === "Escape") {
        e.preventDefault();
        release();
        return;
      }
      if (["Enter", " ", "Tab"].includes(e.key)) e.preventDefault();
    };
    window.addEventListener("popstate", back);
    window.addEventListener("resize", resize);
    window.addEventListener("keydown", key, true);
    return () => {
      token.current += 1;
      cancelAnimationFrame(frame.current);
      document.documentElement.classList.remove("scene-entering");
      window.removeEventListener("popstate", back);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", key, true);
    };
  }, [release]);

  const enter = useCallback(
    (id: JourneyId) => {
      if (busy.current) return;
      const dest = DESTINATIONS[id];
      const arrive = () => {
        if (dest.section)
          document
            .getElementById(dest.section)
            ?.scrollIntoView({ block: "start", behavior: "instant" });
        focusEl(dest.focus);
      };
      const navigate = () =>
        dest.section
          ? router.navigate({
              to: "/libraries",
              hash: dest.section,
              hashScrollIntoView: { block: "start", behavior: "instant" },
            })
          : router.navigate({
              to: "/products/$slug",
              params: { slug: "pulse" },
              resetScroll: true,
            });
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        void navigate().then(() => requestAnimationFrame(arrive));
        return;
      }
      busy.current = true;
      const current = ++token.current;
      void (
        dest.section
          ? router.preloadRoute({ to: "/libraries" })
          : router.preloadRoute({ to: "/products/$slug", params: { slug: "pulse" } })
      ).catch(() => {});
      void preload(id)
        .then(() => {
          if (current !== token.current) return;
          const scene = document.querySelector<HTMLElement>(".scene-backdrop");
          const plate = scene?.querySelector<HTMLImageElement>(".scene-plate");
          if (!scene || !plate || !snapshot.current || !layer.current) {
            release();
            void navigate().then(arrive);
            return;
          }
          const rect = plate.getBoundingClientRect();
          const point = targetOnScreen(id, rect);
          const copy = scene.cloneNode(true) as HTMLElement;
          copy.querySelectorAll("button,a").forEach((el) => el.setAttribute("tabindex", "-1"));
          copy.setAttribute("aria-hidden", "true");
          copy.classList.add("entry-scene-copy");
          const vr = scene.getBoundingClientRect();
          copy.style.width = `${vr.width}px`;
          copy.style.height = `${vr.height}px`;
          const originals = scene.querySelectorAll<HTMLElement>(".scene-stage,.scene-hud");
          const clones = copy.querySelectorAll<HTMLElement>(".scene-stage,.scene-hud");
          originals.forEach((el, i) => {
            const clone = clones[i];
            if (!clone) return;
            const r = el.getBoundingClientRect();
            Object.assign(clone.style, {
              left: `${r.left}px`,
              top: `${r.top}px`,
              width: `${r.width}px`,
              height: `${r.height}px`,
              translate: "none",
              transform: "none",
            });
          });
          snapshot.current.replaceChildren(copy);
          const width = window.innerWidth,
            height = window.innerHeight;
          const mobile = width < 768;
          const j = JOURNEYS[id];
          const total = mobile ? j.mobileMs : j.ms;
          const zoomTo = mobile ? j.mobileZoom : j.zoom;
          const plateScale = rect.width / PLATE_SIZE.width;
          const radius = Math.hypot(width, height);
          const start = performance.now();
          const el = layer.current;
          const tick = (now: number) => {
            if (current !== token.current) return;
            const t = Math.min(total, now - start);
            const c = channelsAt(id, t, total, mobile);
            const lib = id !== "pulse";
            // Camera travels toward the target point (not the screen centre), drifting slightly inward.
            const zoom = 1 + c.camera * (zoomTo - 1);
            const cx = point.x + (width / 2 - point.x) * c.camera * 0.35;
            const cy = point.y + (height / 2 - point.y) * c.camera * 0.35;
            el.style.setProperty(
              "--entry-camera",
              `translate(${cx - point.x * zoom}px, ${cy - point.y * zoom}px) scale(${zoom})`,
            );
            el.style.setProperty("--entry-labels", String(c.labels));
            el.style.setProperty("--iris", `${c.iris * radius}px`);
            el.style.setProperty("--iris-x", `${cx}px`);
            el.style.setProperty("--iris-y", `${cy}px`);
            el.style.setProperty("--close-zoom", lib ? "1" : String(1.15 - 0.15 * c.settle));
            el.style.setProperty("--pc-x", `${cx}px`);
            el.style.setProperty("--pc-y", `${cy}px`);
            el.style.setProperty("--pc-unit", `${plateScale * zoom}px`);
            el.style.setProperty("--campaign", String(c.campaign * (1 - c.iris)));
            el.style.setProperty("--format", String(c.format));
            el.style.setProperty("--signal", String(c.signal));
            el.style.setProperty("--signal-out", String(c.signalOut));
            el.style.setProperty("--glass", String(4 * c.iris * (1 - c.iris)));
            el.style.setProperty("--fade", String(c.iris));
            el.style.setProperty("--power", String(c.power));
            el.style.setProperty("--veil", String(c.settle));
            if (lib) {
              const n = TYPED[id].length;
              el.style.setProperty("--door", String(c.door));
              el.style.setProperty("--shutter", String(c.shutter));
              el.style.setProperty("--through", String(c.through));
              el.style.setProperty("--push", String(c.push));
              el.style.setProperty("--type", String(Math.floor(c.type * n) / n));
              el.style.setProperty("--status", String(c.status));
            }
            if (t < total) {
              frame.current = requestAnimationFrame(tick);
              return;
            }
            // The settled frame stays on top until the identical destination decor is mounted and decoded.
            const deadline = performance.now() + 4000;
            window.setTimeout(() => {
              if (current === token.current) {
                release();
                arrive();
              }
            }, 5000);
            void navigate()
              .then(() => {
                const settle = () => {
                  if (current !== token.current) return;
                  const imgs = [...document.querySelectorAll<HTMLImageElement>(READY[id])];
                  if (!imgs.length) {
                    if (performance.now() > deadline) {
                      release();
                      arrive();
                      return;
                    }
                    frame.current = requestAnimationFrame(settle);
                    return;
                  }
                  if (dest.section)
                    document
                      .getElementById(dest.section)
                      ?.scrollIntoView({ block: "start", behavior: "instant" });
                  void Promise.all(imgs.map((i) => i.decode().catch(() => {}))).then(() => {
                    if (current === token.current)
                      frame.current = requestAnimationFrame(() =>
                        requestAnimationFrame(() => {
                          release();
                          arrive();
                        }),
                      );
                  });
                };
                frame.current = requestAnimationFrame(settle);
              })
              .catch(release);
          };
          tick(start);
          el.dataset["mobile"] = String(mobile);
          setActive(id);
          document.documentElement.classList.add("scene-entering");
        })
        .catch(() => {
          if (current === token.current) {
            release();
            void navigate().then(arrive);
          }
        });
    },
    [router, release],
  );

  const prime = useCallback(
    (id: string) => {
      if (id === "pulse" || id === "river" || id === "runi") {
        void preload(id).catch(() => {});
        void (
          id === "pulse"
            ? router.preloadRoute({ to: "/products/$slug", params: { slug: "pulse" } })
            : router.preloadRoute({ to: "/libraries" })
        ).catch(() => {});
      } else if (OTHER_ARRIVALS[id]) void preloadUrls(OTHER_ARRIVALS[id]).catch(() => {});
    },
    [router],
  );

  return (
    <EntryContext.Provider value={{ enter, prime }}>
      {children}
      <div
        ref={layer}
        className={`scene-entry scene-entry-${active ?? "idle"}`}
        hidden={!active}
        aria-hidden="true"
        data-testid="scene-entry"
      >
        <div ref={snapshot} className="scene-entry-snapshot" />
        {active === "pulse" ? (
          <div className="scene-entry-campaign">
            <PulseCampaign />
          </div>
        ) : null}
        {active === "pulse" ? <span className="scene-entry-signal" /> : null}
        {active === "pulse" ? <span className="scene-entry-glass" /> : null}
        <div className="scene-entry-close">
          {active === "pulse" ? (
            <div className="pulse-stage-box">
              <PulseControlRoom />
            </div>
          ) : null}
          {active === "river" || active === "runi" ? (
            <div className="atelier-box">
              <LibraryAtelier focus={active} />
            </div>
          ) : null}
          {active === "river" || active === "runi" ? <WorkshopDoor /> : null}
        </div>
      </div>
    </EntryContext.Provider>
  );
}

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
import { TideTerminal, tideLogoUrl, tideTerminalUrl } from "./TideTerminal";
import {
  shipOnScreen,
  terminalAt,
  TIDE_ENTRY_MOBILE_MS,
  TIDE_ENTRY_MS,
} from "./tide-entry-geometry";

type Entry = { enter: () => void };
const EntryContext = createContext<Entry>({ enter: () => {} });
export const useTideEntry = () => useContext(EntryContext);
let preload: Promise<void> | undefined;
function loadTerminal() {
  preload ??= Promise.all(
    [tideTerminalUrl, tideLogoUrl].map((src) => {
      const img = new Image();
      img.src = src;
      return img.decode();
    }),
  )
    .then(() => {})
    .catch((error: unknown) => {
      preload = undefined;
      throw error;
    });
  return preload;
}
const ease = (n: number) => n * n * (3 - 2 * n);
const part = (t: number, a: number, b: number) => ease(Math.min(1, Math.max(0, (t - a) / (b - a))));
const focusTitle = () => document.getElementById("tide-h1")?.focus({ preventScroll: true });

/** Root-mounted like FACE's entry so the terminal survives leaf navigation; independent of it. */
export function TideEntryProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const layer = useRef<HTMLDivElement>(null);
  const snapshot = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const token = useRef(0);
  const frame = useRef(0);
  const [active, setActive] = useState(false);
  const release = useCallback(() => {
    token.current += 1;
    cancelAnimationFrame(frame.current);
    snapshot.current?.replaceChildren();
    document.documentElement.classList.remove("tide-entering");
    busy.current = false;
    setActive(false);
  }, []);
  useEffect(() => {
    void loadTerminal().catch(() => {});
    const back = () => release();
    const resize = () => {
      if (busy.current) release();
    };
    const key = (e: KeyboardEvent) => {
      if (!busy.current) return;
      if (e.key === "Escape") release();
      if (["Enter", " ", "Tab"].includes(e.key)) e.preventDefault();
    };
    window.addEventListener("popstate", back);
    window.addEventListener("resize", resize);
    window.addEventListener("keydown", key, true);
    return () => {
      token.current += 1;
      cancelAnimationFrame(frame.current);
      document.documentElement.classList.remove("tide-entering");
      window.removeEventListener("popstate", back);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", key, true);
    };
  }, [release]);

  const enter = useCallback(() => {
    if (busy.current) return;
    const to = { to: "/products/$slug", params: { slug: "tide" } } as const;
    const navigate = () => router.navigate({ ...to, resetScroll: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      void navigate().then(() => requestAnimationFrame(focusTitle));
      return;
    }
    busy.current = true;
    const current = ++token.current;
    void router.preloadRoute(to).catch(() => {});
    void loadTerminal()
      .then(() => {
        if (current !== token.current) return;
        const scene = document.querySelector<HTMLElement>(".scene-backdrop");
        const plate = scene?.querySelector<HTMLImageElement>(".scene-plate");
        if (!scene || !plate || !snapshot.current || !layer.current) {
          release();
          void navigate();
          return;
        }
        const rect = plate.getBoundingClientRect();
        const ship = shipOnScreen(rect);
        // Snapshot the scene as displayed, with measured positions (mobile panorama offset included).
        const copy = scene.cloneNode(true) as HTMLElement;
        copy.querySelectorAll("button,a").forEach((el) => el.setAttribute("tabindex", "-1"));
        copy.setAttribute("aria-hidden", "true");
        copy.classList.add("tide-scene-copy");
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
        const total = mobile ? TIDE_ENTRY_MOBILE_MS : TIDE_ENTRY_MS;
        const zoomTo = mobile ? 1.6 : 3.2;
        layer.current.style.setProperty("--tide-pan", "0px");
        const radius = Math.hypot(width, height);
        const start = performance.now();
        const tick = (now: number) => {
          if (current !== token.current || !layer.current) return;
          const t = Math.min(total, now - start);
          // Camera: travel toward the ship (not the screen centre), then open on the terminal from that point.
          const camera = part(t, 0, mobile ? 650 : 850);
          const zoom = 1 + camera * (zoomTo - 1);
          const cx = ship.x + (width / 2 - ship.x) * camera * 0.35;
          const cy = ship.y + (height / 2 - ship.y) * camera * 0.35;
          const iris = part(t, mobile ? 450 : 600, mobile ? 950 : 1100);
          const el = layer.current;
          el.style.setProperty(
            "--entry-camera",
            `translate(${cx - ship.x * zoom}px, ${cy - ship.y * zoom}px) scale(${zoom})`,
          );
          el.style.setProperty("--entry-labels", String(1 - part(t, 0, 220)));
          el.style.setProperty("--iris", `${iris * radius}px`);
          el.style.setProperty("--iris-x", `${cx}px`);
          el.style.setProperty("--iris-y", `${cy}px`);
          el.style.setProperty(
            "--close-zoom",
            String(1.18 - 0.18 * part(t, mobile ? 450 : 600, mobile ? 1150 : 1300)),
          );
          el.style.setProperty("--veil", String(part(t, total - 500, total)));
          const ch = terminalAt(t, total);
          for (const [k, v] of Object.entries(ch)) el.style.setProperty(`--${k}`, String(v));
          // Mobile only: keep the whole container (and its logo) centred while it hangs and lowers,
          // easing back to zero pan while the landing is confirmed so the last frame is exactly the mobile hero.
          if (mobile) {
            const box = el.querySelector<SVGGraphicsElement>(".tide-entry-close .tide-box");
            if (box) {
              const pan = parseFloat(el.style.getPropertyValue("--tide-pan")) || 0;
              const r = box.getBoundingClientRect();
              const free = r.left + r.width / 2 - pan;
              el.style.setProperty("--tide-pan", `${(width / 2 - free) * (1 - ch.confirm)}px`);
            }
          }
          if (t < total) {
            frame.current = requestAnimationFrame(tick);
            return;
          }
          // The settled terminal stays over the page until the identical hero is mounted and decoded.
          void navigate()
            .then(() => {
              const deadline = performance.now() + 4000;
              const settle = () => {
                if (current !== token.current) return;
                const imgs = [
                  ...document.querySelectorAll<HTMLImageElement>(".tide-stage .tide-terminal img"),
                ];
                if (imgs.length < 2) {
                  if (performance.now() > deadline) {
                    release();
                    return;
                  }
                  frame.current = requestAnimationFrame(settle);
                  return;
                }
                // Keep the identical settled frame on top until the hero's painting is decoded: no blank frame.
                void Promise.all(imgs.map((i) => i.decode().catch(() => {}))).then(() => {
                  if (current === token.current)
                    frame.current = requestAnimationFrame(() =>
                      requestAnimationFrame(() => {
                        release();
                        focusTitle();
                      }),
                    );
                });
              };
              frame.current = requestAnimationFrame(settle);
            })
            .catch(release);
        };
        tick(start);
        setActive(true);
        document.documentElement.classList.add("tide-entering");
      })
      .catch(() => {
        if (current === token.current) {
          release();
          void navigate();
        }
      });
  }, [router, release]);

  return (
    <EntryContext.Provider value={{ enter }}>
      {children}
      <div
        ref={layer}
        className="tide-entry"
        hidden={!active}
        aria-hidden="true"
        data-testid="tide-entry"
      >
        <div ref={snapshot} className="tide-entry-snapshot" />
        <div className="tide-entry-close">
          <TideTerminal />
        </div>
      </div>
    </EntryContext.Provider>
  );
}

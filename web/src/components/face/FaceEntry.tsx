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
import { FaceDock, faceDockUrl } from "./FaceDock";
import { doorOnScreen, FACE_ENTRY_MS } from "./face-entry-geometry";
import glass from "@/assets/runink-face-glass.webp.asset.json";

type Entry = { enter: () => void };
const EntryContext = createContext<Entry>({ enter: () => {} });
export const useFaceEntry = () => useContext(EntryContext);
let preload: Promise<void> | undefined;
function loadDock() {
  preload ??= new Promise<void>((resolve, reject) => {
    Promise.all(
      [faceDockUrl, glass.url].map((src) => {
        const img = new Image();
        img.src = src;
        return img.decode();
      }),
    ).then(() => resolve(), reject);
  }).catch((error: unknown) => {
    preload = undefined;
    throw error;
  });
  return preload;
}
const ease = (n: number) => n * n * (3 - 2 * n);
const part = (t: number, start: number, end: number) =>
  ease(Math.min(1, Math.max(0, (t - start) / (end - start))));

/** Root-mounted so the doorway survives leaf navigation, never the other way around. */
export function FaceEntryProvider({ children }: { children: ReactNode }) {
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
    document.documentElement.classList.remove("face-entering");
    busy.current = false;
    setActive(false);
  }, []);
  useEffect(() => {
    void loadDock().catch(() => {});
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
      document.documentElement.classList.remove("face-entering");
      window.removeEventListener("popstate", back);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", key, true);
    };
  }, [release]);

  const enter = useCallback(() => {
    if (busy.current) return;
    const navigate = () =>
      router.navigate({ to: "/products/$slug", params: { slug: "face" }, resetScroll: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      void navigate().then(() =>
        requestAnimationFrame(() =>
          document.getElementById("fx-h1")?.focus({ preventScroll: true }),
        ),
      );
      return;
    }
    busy.current = true;
    const current = ++token.current;
    // Warm the destination before the first moving frame; no artificial delay after opening.
    void router.preloadRoute({ to: "/products/$slug", params: { slug: "face" } }).catch(() => {});
    void loadDock()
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
        const door = doorOnScreen(rect);
        // Snapshot rendered layers with their measured transforms, including the mobile panorama offset.
        const copy = scene.cloneNode(true) as HTMLElement;
        copy.querySelectorAll("button,a").forEach((el) => el.setAttribute("tabindex", "-1"));
        copy.setAttribute("aria-hidden", "true");
        copy.classList.add("face-scene-copy");
        const viewportRect = scene.getBoundingClientRect();
        copy.style.width = `${viewportRect.width}px`;
        copy.style.height = `${viewportRect.height}px`;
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
        copy.scrollLeft = 0;
        snapshot.current.replaceChildren(copy);
        layer.current.style.setProperty("--entry-glass", `url("${glass.url}")`);
        const width = window.innerWidth,
          height = window.innerHeight;
        const mobile = width < 768;
        const initialW = (rect.width * 66) / 1920,
          initialH = (rect.height * 90) / 1088;
        const start = performance.now();
        const tick = (now: number) => {
          if (current !== token.current || !layer.current) return;
          const t = Math.min(FACE_ENTRY_MS, now - start);
          const camera = part(t, 0, 520),
            portal = part(t, 280, 850);
          const zoom = 1 + camera * (mobile ? 0.28 : 1.35);
          const cx = door.x + (width / 2 - door.x) * camera;
          const cy = door.y + (height / 2 - door.y) * camera;
          const tx = cx - door.x * zoom,
            ty = cy - door.y * zoom;
          const w = initialW * zoom + (width * 1.12 - initialW * zoom) * portal;
          const h = initialH * zoom + (height * 1.12 - initialH * zoom) * portal;
          const el = layer.current;
          el.style.setProperty("--entry-camera", `translate(${tx}px, ${ty}px) scale(${zoom})`);
          el.style.setProperty("--entry-labels", String(1 - part(t, 0, 180)));
          el.style.setProperty("--door-x", `${cx - w / 2}px`);
          el.style.setProperty("--door-y", `${cy - h / 2}px`);
          el.style.setProperty("--door-width", `${w}px`);
          el.style.setProperty("--door-height", `${h}px`);
          el.style.setProperty("--door-open", `${part(t, 640, 1330) * 110}%`);
          // Open at 1330: the doorway fades off over the next frames and is gone
          // for the rest of the entry, rather than riding along at its edges.
          el.style.setProperty("--door-vanish", String(part(t, 1180, 1400)));
          el.style.setProperty("--door-depth", String(1 + part(t, 1020, 1540) * 0.55));
          el.style.setProperty("--dock-depth", String(0.94 + part(t, 800, 1540) * 0.06));
          el.style.setProperty("--door-skew", `${-5 * (1 - portal)}deg`);
          if (t < FACE_ENTRY_MS) {
            frame.current = requestAnimationFrame(tick);
            return;
          }
          // The opaque, identical dock image stays over the page until it is mounted and decoded.
          void navigate()
            .then(() => {
              const deadline = performance.now() + 4000;
              const settle = () => {
                if (current !== token.current) return;
                const hero = document.querySelector<HTMLImageElement>(".fx-hero .face-dock-image");
                if (!hero) {
                  if (performance.now() > deadline) {
                    release();
                    return;
                  }
                  frame.current = requestAnimationFrame(settle);
                  return;
                }
                void hero
                  .decode()
                  .catch(() => {})
                  .then(() => {
                    if (current === token.current)
                      frame.current = requestAnimationFrame(() => {
                        release();
                        document.getElementById("fx-h1")?.focus({ preventScroll: true });
                      });
                  });
              };
              frame.current = requestAnimationFrame(settle);
            })
            .catch(release);
        };
        // Initialize every variable before exposing the layer, including subsequent visits.
        tick(start);
        setActive(true);
        document.documentElement.classList.add("face-entering");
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
        className="face-entry"
        hidden={!active}
        aria-hidden="true"
        data-testid="face-entry"
      >
        <div ref={snapshot} className="face-entry-snapshot" />
        <div className="face-entry-portal">
          <div className="face-entry-dock">
            <FaceDock />
          </div>
          <div className="face-door-frame">
            <div className="face-door-rail face-door-rail-top" />
            <div className="face-door-leaf face-door-left" />
            <div className="face-door-leaf face-door-right" />
            <div className="face-door-rail face-door-rail-bottom" />
          </div>
        </div>
      </div>
    </EntryContext.Provider>
  );
}

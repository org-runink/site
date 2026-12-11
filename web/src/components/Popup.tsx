import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { products, type Product } from "./runink-products";

type Anchor = { x: number; y: number; below: boolean; align: "left" | "center" | "right" };

/**
 * The card that opens over a building. It is pinned to the building's marker on
 * screen, so it survives scroll and resize, and it flips side to stay inside
 * the viewport. Escape, the close button or a click outside dismisses it.
 */
export function Popup({
  product,
  onClose,
  onSelect,
  onCta,
}: {
  product: Product;
  onClose: () => void;
  onSelect: (p: Product) => void;
  onCta: (p: Product) => void;
}) {
  const card = useRef<HTMLDivElement>(null);
  const [anchor, setAnchor] = useState<Anchor | null>(null);

  useEffect(() => {
    const marker = document.querySelector<HTMLElement>(`.building-${product.id}`);
    if (!marker) return;
    const place = () => {
      const r = marker.getBoundingClientRect();
      setAnchor({
        x: r.left + r.width / 2,
        y: r.top + r.height / 2,
        below: r.top < window.innerHeight * 0.42,
        align:
          r.left < window.innerWidth * 0.28
            ? "left"
            : r.left > window.innerWidth * 0.72
              ? "right"
              : "center",
      });
    };
    place();
    window.addEventListener("scroll", place, { passive: true });
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place);
      window.removeEventListener("resize", place);
    };
  }, [product.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const onDown = (e: PointerEvent) => {
      if (!card.current?.contains(e.target as Node)) onClose();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [onClose]);

  const suggested = product.suggest
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  // Flip the card below the marker when it would not fit above it.
  useLayoutEffect(() => {
    const el = card.current;
    if (!el || !anchor) return;
    const fitsAbove = anchor.y - el.offsetHeight - 26 > 8;
    if (fitsAbove !== anchor.below) {
      setAnchor((a) => (a ? { ...a, below: !a.below } : a));
    }
  }, [anchor]);

  if (!anchor) return null;

  return (
    <div
      className="popup"
      style={{ left: anchor.x, top: anchor.y }}
      data-below={anchor.below}
      data-align={anchor.align}
      role="dialog"
      aria-label={`${product.name} details`}
      ref={card}
    >
      <button type="button" className="popup-close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <p className="popup-status">
        <span
          className={`status-dot status-${product.status.toLowerCase().replace(/\s+/g, "-")}`}
        />
        {product.status}
      </p>
      <h3 className="popup-name">{product.name}</h3>
      {product.expansion ? <p className="popup-expansion">{product.expansion}</p> : null}
      <p className="popup-role">{product.role}</p>
      <p className="popup-desc">{product.description}</p>
      {product.cta ? (
        <button type="button" className="popup-cta" onClick={() => onCta(product)}>
          {product.cta}
        </button>
      ) : null}
      {suggested.length ? (
        <div className="popup-suggest">
          <span className="popup-suggest-label">Pairs with</span>
          <div className="popup-suggest-list">
            {suggested.map((s) => (
              <button key={s.id} type="button" className="suggest-chip" onClick={() => onSelect(s)}>
                {s.name}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

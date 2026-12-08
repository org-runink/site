import type { Product, ProductId } from "./runink-products";
import face from "@/assets/runink-logo-face.png.asset.json";
import pulse from "@/assets/runink-logo-pulse.png.asset.json";
import tide from "@/assets/runink-logo-tide.png.asset.json";

// River and Runi share one logo: both are the open-source libraries, so their
// mark is drawn once, midway between the two labels (see Scene's LibraryMark).
const logos: Partial<Record<ProductId, string>> = {
  face: face.url,
  pulse: pulse.url,
  tide: tide.url,
};

/**
 * One building of the city: a real button parked on top of it in the plate.
 * The marker pulses, the name stays readable, focus rings are never hidden,
 * and the whole status is read out in the accessible name.
 */
export function Building({
  product,
  active,
  onOpen,
  onPreview,
}: {
  product: Product;
  active: boolean;
  onOpen: (p: Product) => void;
  onPreview?: (p: Product) => void;
}) {
  return (
    <button
      type="button"
      className={`building building-${product.id} ${active ? "is-active" : ""}`}
      style={{ left: `${product.x}%`, top: `${product.y}%` }}
      aria-label={`${product.name} — ${product.role}. ${product.status}. Open the product page`}
      onClick={() => onOpen(product)}
      onPointerEnter={() => onPreview?.(product)}
      onFocus={() => onPreview?.(product)}
    >
      {logos[product.id] ? (
        <span className="building-marker" aria-hidden="true">
          <span className="building-ring" />
          <img
            className="building-logo"
            src={logos[product.id]}
            alt=""
            width={56}
            height={56}
          />
        </span>
      ) : null}
      <span className="building-name">{product.name}</span>
    </button>
  );
}

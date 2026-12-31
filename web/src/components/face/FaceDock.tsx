import dock from "@/assets/runink-face-dock.webp.asset.json";

/** One image and one viewport-relative crop, shared by the entry and permanent hero. */
export const faceDockUrl = dock.url;
export function FaceDock() {
  return (
    <img
      className="face-dock-image"
      src={faceDockUrl}
      alt=""
      aria-hidden="true"
      fetchPriority="high"
    />
  );
}

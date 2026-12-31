import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProductRoomView } from "@/components/ProductRoomView";
import { getRoomBySlug, roomLogoUrl } from "@/data/rooms";

export const Route = createFileRoute("/products/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const room = getRoomBySlug(params.slug);
    if (!room) throw notFound();
    return { room };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Room not found — RUNINK" }, { name: "robots", content: "noindex" }],
      };
    }
    const { room } = loaderData;
    const title = `${room.name} — ${room.heroHeadlineTop}`;
    const description = room.heroBody;
    const canonicalSlug = room.routeSlug === "tidde" ? "tide" : room.routeSlug;
    const url = `https://runink.org/products/${canonicalSlug}`;
    const logo = roomLogoUrl(room);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        ...(logo.startsWith("https://")
          ? [
              { property: "og:image", content: logo },
              { name: "twitter:image", content: logo },
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ProductRoomRoute,
});

function ProductRoomRoute() {
  const { room } = Route.useLoaderData();
  return <ProductRoomView key={room.id} room={room} />;
}

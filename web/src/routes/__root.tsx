import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import { FaceEntryProvider } from "@/components/face/FaceEntry";
import { TideEntryProvider } from "@/components/tide/TideEntry";
import { SceneEntryProvider } from "@/components/entry/SceneEntry";
import { ConsentManager } from "@/components/consent/ConsentManager";
import { consentDefaults } from "@/lib/consent-defaults";
import { useSiteMotion } from "@/motion/useSiteMotion";
import { RuninkLauncher } from "@/components/assistant/RuninkChatbot";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href={import.meta.env.BASE_URL}
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Runink — Sovereign intelligence, in motion" },
      {
        name: "description",
        content: "Runink is a sovereign AI ecosystem that connects data, decisions and people.",
      },
      { name: "author", content: "Runink" },
      { property: "og:title", content: "Runink — Sovereign intelligence, in motion" },
      {
        property: "og:description",
        content: "Seven dedicated tool rooms that connect data, decisions and people.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Runink" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      // The two faces every page paints above the fold (headline and body), from our own files.
      // crossOrigin is required for a font preload even when it is same-origin.
      ...["space-grotesk-latin", "manrope-latin"].map((face) => ({
        rel: "preload",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous" as const,
        href: `${import.meta.env.BASE_URL}fonts/${face}.woff2`,
      })),
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: `${import.meta.env.BASE_URL}favicon.png`, type: "image/png" },
    ],
    // Google Consent Mode defaults must run before any analytics or advertising tag.
    scripts: [{ children: consentDefaults }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <noscript>
        {/* The entrance never runs here, so the room must simply be there. */}
        <style>{"[data-room-reveal],[data-room-arrival]{opacity:1!important}"}</style>
      </noscript>
      <body>
        <div id="site-content">{children}</div>
        <ConsentManager />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  // Re-armed per route, so each room's own markup gets the reveals and the depth.
  useSiteMotion(useRouterState({ select: (s) => s.location.pathname }));

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <FaceEntryProvider>
        <TideEntryProvider>
          <SceneEntryProvider>
            <Outlet />
            {/* Our logo, hovering, with the assistant behind it: every page. */}
            <RuninkLauncher />
          </SceneEntryProvider>
        </TideEntryProvider>
      </FaceEntryProvider>
    </QueryClientProvider>
  );
}

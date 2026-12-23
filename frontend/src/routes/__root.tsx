import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { Toaster } from "@/components/ui/sonner";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

// Set both in the hosting environment (see .env.example).
const SITE_URL = (
  import.meta.env["VITE_SITE_URL"] || "https://syntrixa360.com"
).replace(/\/$/, "");
const BING_VERIFICATION: string | undefined = import.meta.env[
  "VITE_BING_SITE_VERIFICATION"
];

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          Page not found
        </h2>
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
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back
          home.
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
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    head: ({ matches }) => {
      const path = matches[matches.length - 1]?.pathname ?? "/";
      const url = `${SITE_URL}${path === "/" ? "/" : path.replace(/\/$/, "")}`;
      return {
        meta: [
          { charSet: "utf-8" },
          { name: "viewport", content: "width=device-width, initial-scale=1" },
          { title: "Syntrixa360 — AI Sales Operating System" },
          {
            name: "description",
            content:
              "Syntrixa360 is an AI-powered sales operating system: leads, pipeline, quotations, orders, follow-ups and payments in one workspace.",
          },
          { name: "author", content: "Syntrixa360" },
          { name: "theme-color", content: "#2563eb" },
          {
            property: "og:title",
            content: "Syntrixa360 — AI Sales Operating System",
          },
          {
            property: "og:description",
            content:
              "Run your sales smarter and faster with leads, pipeline, orders and AI follow-ups.",
          },
          { property: "og:type", content: "website" },
          { property: "og:site_name", content: "Syntrixa360" },
          { property: "og:locale", content: "en_IN" },
          { property: "og:url", content: url },
          { property: "og:image", content: `${SITE_URL}/og-image.png` },
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
          {
            property: "og:image:alt",
            content: "Syntrixa360, AI-Powered Sales Operating System",
          },
          { name: "twitter:card", content: "summary_large_image" },
          { name: "twitter:image", content: `${SITE_URL}/og-image.png` },
          ...(BING_VERIFICATION
            ? [{ name: "msvalidate.01", content: BING_VERIFICATION }]
            : []),
        ],
        links: [
          { rel: "canonical", href: url },
          // Plus Jakarta Sans is the app's design font (styles.css) but was never loaded before.
          { rel: "preconnect", href: "https://fonts.googleapis.com" },
          {
            rel: "preconnect",
            href: "https://fonts.gstatic.com",
            crossOrigin: "anonymous",
          },
          {
            rel: "stylesheet",
            href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
          },
          {
            rel: "stylesheet",
            href: appCss,
          },
          { rel: "icon", href: "/favicon.png", type: "image/png" },
          { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        ],
      };
    },
    shellComponent: RootShell,
    component: RootComponent,
    notFoundComponent: NotFoundComponent,
    errorComponent: ErrorComponent,
  },
);

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  // NOTE: This package ships the public marketing site only (/, /pricing, /book-demo).
  // The Auth / CurrentUser / Organization / Access / TeamManagement providers belong to the
  // dashboard (/app/*), whose source (src/hooks/*, src/types/*, src/routes/app/*) is NOT in this
  // repository. When the dashboard is added back, wrap <Outlet /> in those providers again
  // (ideally inside the /app route layout so the marketing pages stay lightweight).
  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <Toaster position="top-right" richColors />
    </QueryClientProvider>
  );
}

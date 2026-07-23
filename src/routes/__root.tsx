import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteNav } from "../components/site-nav";
import { SiteFooter } from "../components/site-footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-6 md:px-12">
      <div className="max-w-md text-center">
        <div className="font-display text-[88px] leading-none text-[color:var(--charcoal)]">404</div>
        <h2 className="font-display mt-6 text-[28px] text-[color:var(--charcoal)]">Page not found</h2>
        <p className="mt-4 text-[15px] leading-[1.7] text-[color:var(--text-muted)]">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-[color:var(--gold)] px-7 py-[14px] text-[15px] font-semibold text-[color:var(--charcoal)] transition-colors duration-200 hover:bg-[color:var(--charcoal)] hover:text-[color:var(--gold)]"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-6 md:px-12">
      <div className="max-w-md text-center">
        <h1 className="font-display text-[28px] text-[color:var(--charcoal)]">
          This page didn't load
        </h1>
        <p className="mt-4 text-[15px] leading-[1.7] text-[color:var(--text-muted)]">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center bg-[color:var(--gold)] px-7 py-[14px] text-[15px] font-semibold text-[color:var(--charcoal)] transition-colors duration-200 hover:bg-[color:var(--charcoal)] hover:text-[color:var(--gold)]"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center border border-[color:var(--charcoal)] px-7 py-[14px] text-[15px] font-semibold text-[color:var(--charcoal)] transition-colors duration-200 hover:bg-[color:var(--charcoal)] hover:text-white"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Visionnaire Leadership Academy" },
      { name: "description", content: "A leadership advisory and formation firm that builds leadership capacity by working on the system before the individual." },
      { name: "author", content: "Visionnaire Leadership Academy" },
      { property: "og:title", content: "Visionnaire Leadership Academy" },
      { property: "og:description", content: "A leadership advisory and formation firm that builds leadership capacity by working on the system before the individual." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Gloock&family=Montserrat:wght@400;500;600&display=swap" },
    ],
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
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col bg-white text-[color:var(--charcoal)]">
        <SiteNav />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}

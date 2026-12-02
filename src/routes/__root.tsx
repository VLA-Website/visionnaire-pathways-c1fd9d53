import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ErrorComponentProps } from "@tanstack/react-router";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteNav } from "../components/site-nav";
import { SiteFooter } from "../components/site-footer";
import { SiteLoader } from "../components/site-loader";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[color:var(--vla-black)] px-6 md:px-12 text-white">
      <div className="max-w-md text-center">
        <div className="font-display text-[88px] leading-none">404</div>
        <h2 className="font-display mt-6 text-[28px]">Page not found</h2>
        <p className="mt-4 text-[15px] leading-[1.7] text-[color:var(--text-dim)]">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-white px-7 py-[14px] text-[15px] font-semibold text-[color:var(--charcoal)] transition-colors duration-200 hover:bg-[color:var(--gold)]"
          >
            Go home <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden />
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
    <div className="flex min-h-screen items-center justify-center bg-[color:var(--vla-black)] px-6 md:px-12 text-white">
      <div className="max-w-md text-center">
        <h1 className="font-display text-[28px]">
          This page didn't load
        </h1>
        <p className="mt-4 text-[15px] leading-[1.7] text-[color:var(--text-dim)]">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center bg-white px-7 py-[14px] text-[15px] font-semibold text-[color:var(--charcoal)] transition-colors duration-200 hover:bg-[color:var(--gold)]"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center border border-[color:var(--line-dark)] px-7 py-[14px] text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-[color:var(--charcoal)]"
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
      { name: "description", content: "A leadership advisory and formation firm that builds leadership capacity by working on the system before the training." },
      { name: "author", content: "Visionnaire Leadership Academy" },
      { property: "og:title", content: "Visionnaire Leadership Academy" },
      { property: "og:description", content: "A leadership advisory and formation firm that builds leadership capacity by working on the system before the training." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap" },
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
      <SiteLoader />
      <div className="flex min-h-screen flex-col bg-[color:var(--vla-black)] text-white">
        <SiteNav />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}

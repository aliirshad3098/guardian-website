import type { ErrorComponentProps } from "@tanstack/react-router";
import { Analytics } from "@vercel/analytics/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ThemeToggle } from "../components/ThemeToggle";

/** `tagline` adds "Take control back"; it needs the larger size to be readable. */
function Wordmark({ tagline = false }: { tagline?: boolean }) {
  return (
    <Link to="/" aria-label="Parhez home" className="group flex shrink-0 items-center">
      {(["light", "dark"] as const).map((theme) => (
        <img
          key={theme}
          src={`/parhez-logo-${tagline ? "tagline-" : ""}${theme}.svg`}
          alt=""
          width={tagline ? 292 : 146}
          height={tagline ? 72 : 36}
          className={`wordmark-${theme} ${tagline ? "h-[72px] max-[339px]:h-14" : "h-9 max-[319px]:h-6"} w-auto max-w-none transition-transform duration-300 group-hover:-translate-y-px`}
        />
      ))}
    </Link>
  );
}

const navLinks = [
  { label: "How it works", to: "/", hash: "how" },
  { label: "Features", to: "/", hash: "features" },
  { label: "Privacy", to: "/", hash: "privacy" },
  { label: "FAQ", to: "/", hash: "faq" },
] as const;

function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-50 border-b border-line backdrop-blur-xl"
      style={{ background: "var(--nav-bg)" }}
    >
      <div className="mx-auto grid max-w-[1180px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 py-3.5 md:px-8">
        <div className="flex min-w-0 items-center">
          <Wordmark />
        </div>
        <div className="flex items-center justify-center">
            <div className="hidden items-center gap-7 text-[14.5px] text-ink-muted lg:flex">
              {navLinks.map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  {...("hash" in l ? { hash: l.hash } : {})}
                  className="group relative py-1 transition-colors hover:text-ink"
                >
                  {l.label}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                </Link>
              ))}
            </div>
        </div>
        <div className="flex shrink-0 items-center justify-self-end gap-3">
          <ThemeToggle />
          <Link to="/download" className="btn-primary hidden sm:inline-flex">
            Get Parhez
          </Link>
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="grid size-9 place-items-center rounded-full border border-line-strong lg:hidden"
          >
            <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="size-4">
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="border-t border-line px-5 py-4 lg:hidden" style={{ background: "var(--panel)" }}>
          <div className="flex flex-col gap-4 text-[15px] text-ink-muted">
            {navLinks.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                {...("hash" in l ? { hash: l.hash } : {})}
                onClick={() => setOpen(false)}
                className="hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
            <Link to="/download" onClick={() => setOpen(false)} className="btn-primary mt-1 self-start">
              Get Parhez
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

function SiteFooter() {
  const links = [
    { label: "Features", to: "/", hash: "features" },
    { label: "Privacy", to: "/", hash: "privacy" },
    { label: "FAQ", to: "/", hash: "faq" },
    { label: "Download", to: "/download", hash: undefined },
    { label: "Privacy policy", to: "/privacy", hash: undefined },
    { label: "Terms", to: "/terms", hash: undefined },
  ];

  return (
    <footer className="border-t border-line py-12">
      <div className="mx-auto max-w-[1180px] px-5 md:px-8">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <Wordmark tagline />

          <nav
            aria-label="Footer"
            className="flex flex-wrap justify-center gap-x-7 gap-y-3 text-[14px] text-ink-muted"
          >
            {links.map((l) =>
              l.hash ? (
                <Link key={l.label} to={l.to} hash={l.hash} className="transition-colors hover:text-ink">
                  {l.label}
                </Link>
              ) : (
                <Link key={l.label} to={l.to} className="transition-colors hover:text-ink">
                  {l.label}
                </Link>
              ),
            )}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 border-t border-line pt-6 text-center text-[13.5px] text-ink-muted md:flex-row md:justify-between md:text-left">
          <p>
            Support:{" "}
            <a href="mailto:support@guardian.pk" className="text-ink transition-colors hover:text-accent">
              support@guardian.pk
            </a>
          </p>
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-ink-faint">
            Made in Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
}

/**
 * PageTransition: cross-fades between routes. Keying the wrapper div on
 * pathname forces React to remount it on navigation, which restarts the
 * `page-enter` CSS animation (defined in styles.css), a fade+small-lift,
 * same easing family as Reveal so route changes feel like part of the same
 * motion language rather than a separate effect. No exit animation (that
 * needs a transition library to hold the old page during unmount); the
 * entrance alone is what reads as an intentional transition rather than a
 * hard cut, and it's free: no extra dependency.
 */
function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div key={pathname} id="main-content" tabIndex={-1} className="page-enter scroll-mt-24 outline-none">
      {children}
    </div>
  );
}

function NotFoundComponent() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-5">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl text-ink">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-ink">Page not found</h2>
        <p className="mt-2 text-sm text-ink-muted">
          This page doesn't exist or has moved.
        </p>
        <Link to="/" className="btn-primary mt-6">
          Go home
        </Link>
        <nav aria-label="Helpful links" className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ink-muted">
          <Link to="/download" className="hover:text-ink">Download</Link>
          <Link to="/" hash="faq" className="hover:text-ink">FAQ</Link>
          <Link to="/privacy" className="hover:text-ink">Privacy policy</Link>
        </nav>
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
    <div className="flex min-h-[60vh] items-center justify-center px-5">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-ink">This page didn't load</h1>
        <p className="mt-2 text-sm text-ink-muted">
          Something went wrong. Try refreshing, or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-primary"
          >
            Try again
          </button>
          <a href="/" className="btn-ghost">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const themeScript = `(function(){try{var s=localStorage.getItem('guardian-theme');var t=s==='dark'?'dark':'light';document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Parhez" },
      { property: "og:image", content: "https://guardian.pk/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://guardian.pk/og-image.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preload", href: "/fonts/inter-400.woff", as: "font", type: "font/woff", crossOrigin: "anonymous" },
      { rel: "preload", href: "/fonts/inter-700.woff", as: "font", type: "font/woff", crossOrigin: "anonymous" },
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
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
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
      <div className="min-h-screen bg-bg text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] btn-primary"
        >
          Skip to content
        </a>
        <SiteNav />
        <PageTransition>
          <Outlet />
        </PageTransition>
        <SiteFooter />
      </div>

      <Analytics />
    </QueryClientProvider>
  );
}
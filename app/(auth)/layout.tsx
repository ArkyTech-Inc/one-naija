import type { ReactNode } from "react";
import Link from "next/link";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only fixed left-4 top-4 z-50 rounded-sm bg-canvas px-4 py-3 text-primary focus:not-sr-only"
      >
        Skip to main content
      </a>
      <header className="border-b border-border bg-canvas">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="text-lg font-bold text-primary" aria-label="One Naija home">
            One Naija
          </Link>
          <Link href="/" className="text-sm font-semibold text-primary">
            Back to home
          </Link>
        </div>
      </header>
      <main id="main" className="flex-1">
        <div className="mx-auto max-w-[720px] px-4 py-12 sm:px-6 sm:py-16 lg:py-24">
          {children}
        </div>
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto max-w-[1200px] px-4 py-6 text-sm text-text-muted sm:px-6 lg:px-8">
          One Naija is in development. Sign-in does not grant feed or reporting
          access while identity and geographic verification are unavailable.
        </div>
      </footer>
    </>
  );
}

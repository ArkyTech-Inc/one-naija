import type { ReactNode } from "react";
import Link from "next/link";

const navigation = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#public-offices", label: "Public offices" },
  { href: "#privacy-and-trust", label: "Privacy and trust" },
  { href: "#faq", label: "FAQ" },
];

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only fixed left-4 top-4 z-50 rounded-sm bg-canvas px-4 py-3 text-primary focus:not-sr-only"
      >
        Skip to main content
      </a>
      <header className="border-b border-border bg-canvas">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
        >
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-primary"
            aria-label="One Naija home"
          >
            One Naija
          </Link>
          <div className="hidden items-center gap-5 md:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-text-muted hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/auth/sign-in"
              className="rounded-sm px-3 py-2 text-sm font-semibold text-primary hover:bg-surface-muted"
            >
              Sign in
            </Link>
            <Link
              href="/auth/sign-up"
              className="rounded-sm bg-primary px-3 py-2 text-sm font-semibold text-white hover:bg-primary-hover"
            >
              Create an account
            </Link>
          </div>
        </nav>
      </header>
      <main id="main" className="flex-1">{children}</main>
      <footer className="border-t border-border bg-canvas">
        <div className="mx-auto max-w-[1200px] px-4 py-8 text-sm text-text-muted sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/" className="font-bold text-primary">
              One Naija
            </Link>
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
              {navigation.map((item) => (
                <Link key={item.href} href={item.href} className="hover:text-primary">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}

import type { ReactNode } from "react";
import Link from "next/link";
import { PublicNavigation } from "@/components/layout/public-navigation";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only fixed left-4 top-4 z-50 rounded-sm bg-canvas px-4 py-3 text-primary focus:not-sr-only"
      >
        Skip to main content
      </a>
      <PublicNavigation />
      <main id="main" className="flex-1">{children}</main>
      <footer className="border-t border-border bg-canvas">
        <div className="mx-auto max-w-[1200px] px-4 py-8 text-sm text-text-muted sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/" className="font-bold text-primary">
              One Naija
            </Link>
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
              <Link href="#how-it-works" className="hover:text-primary">How it works</Link>
              <Link href="#public-offices" className="hover:text-primary">Public offices</Link>
              <Link href="#privacy-and-trust" className="hover:text-primary">Privacy and trust</Link>
              <Link href="#faq" className="hover:text-primary">FAQ</Link>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}

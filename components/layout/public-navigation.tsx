"use client";

import Link from "next/link";
import { useRef, useState } from "react";

const navigation = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#public-offices", label: "Public offices" },
  { href: "#privacy-and-trust", label: "Privacy and trust" },
  { href: "#faq", label: "FAQ" },
];

export function PublicNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="border-b border-border bg-canvas"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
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
        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/auth/sign-in"
            className="inline-flex min-h-11 items-center rounded-sm px-3 py-2 text-sm font-semibold text-primary hover:bg-surface-muted"
          >
            Sign in
          </Link>
          <Link
            href="/auth/sign-up"
            className="inline-flex min-h-11 items-center rounded-sm bg-primary px-3 py-2 text-sm font-semibold text-white hover:bg-primary-hover"
          >
            Create an account
          </Link>
        </div>
        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-border-strong px-3 text-sm font-semibold text-primary md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-public-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>
      <nav
        id="mobile-public-navigation"
        aria-label="Mobile primary navigation"
        className="border-t border-border px-4 py-3 md:hidden"
        hidden={!menuOpen}
      >
        <div className="mx-auto grid max-w-[1200px] gap-1">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex min-h-11 items-center rounded-sm px-3 font-medium text-text-muted hover:bg-surface-muted hover:text-primary"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/auth/sign-in"
            className="flex min-h-11 items-center rounded-sm px-3 font-semibold text-primary hover:bg-surface-muted"
            onClick={() => setMenuOpen(false)}
          >
            Sign in
          </Link>
          <Link
            href="/auth/sign-up"
            className="flex min-h-11 items-center justify-center rounded-sm bg-primary px-3 text-center font-semibold text-white hover:bg-primary-hover"
            onClick={() => setMenuOpen(false)}
          >
            Create an account
          </Link>
        </div>
      </nav>
    </header>
  );
}

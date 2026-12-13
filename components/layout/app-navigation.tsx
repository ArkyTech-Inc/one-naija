"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { href: "/app/dashboard", label: "Dashboard" },
  { href: "/app/feed", label: "Local feed" },
  { href: "/app/my-reports", label: "My reports" },
  { href: "/app/representatives", label: "Public offices" },
  { href: "/app/profile", label: "Profile" },
];

export function AppNavigation({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();

  if (mobile) {
    return (
      <nav
        aria-label="Mobile application navigation"
        className="grid grid-cols-5 border-t border-border bg-canvas"
      >
        {navigation.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-14 items-center justify-center px-1 text-center text-xs font-semibold ${
                active ? "text-primary" : "text-text-muted"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav aria-label="Application navigation" className="space-y-1">
      {navigation.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`block rounded-sm px-3 py-3 text-sm font-semibold ${
              active
                ? "border-l-4 border-primary bg-surface-muted text-primary"
                : "text-text-muted hover:bg-surface-muted hover:text-primary"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

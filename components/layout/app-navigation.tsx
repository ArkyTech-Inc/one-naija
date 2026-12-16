"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { href: "/app/dashboard", label: "Dashboard", mobileLabel: "Dashboard" },
  { href: "/app/feed", label: "Local feed", mobileLabel: "Feed" },
  { href: "/app/my-reports", label: "My reports", mobileLabel: "Reports" },
  { href: "/app/representatives", label: "Public offices", mobileLabel: "Offices" },
  { href: "/app/profile", label: "Profile", mobileLabel: "Profile" },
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
          const active =
            pathname === item.href ||
            (item.href === "/app/my-reports" &&
              pathname.startsWith("/app/reports/"));
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-14 min-w-0 flex-1 items-center justify-center px-0.5 text-center text-[11px] font-semibold leading-tight ${
                active ? "text-primary" : "text-text-muted"
              }`}
            >
              {item.mobileLabel}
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

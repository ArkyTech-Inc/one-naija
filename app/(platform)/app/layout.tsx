import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { AppNavigation } from "@/components/layout/app-navigation";
import { DemoModeNotice } from "@/components/demo/demo-mode-notice";
import { signOutAction } from "@/lib/auth/actions";
import { requireAuthenticatedUser } from "@/lib/auth/dal";
import { isDemoModeEnabled } from "@/lib/demo/config";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <p className="px-4 py-8 text-sm text-text-muted" role="status">
          Loading your account...
        </p>
      }
    >
      <AuthenticatedAppLayout>{children}</AuthenticatedAppLayout>
    </Suspense>
  );
}

async function AuthenticatedAppLayout({
  children,
}: {
  children: ReactNode;
}) {
  await connection();
  const user = await requireAuthenticatedUser();
  const demoMode = isDemoModeEnabled();

  return (
    <>
      <a
        href="#main"
        className="sr-only fixed left-4 top-4 z-50 rounded-sm bg-canvas px-4 py-3 text-primary focus:not-sr-only"
      >
        Skip to main content
      </a>
      {demoMode ? <DemoModeNotice /> : null}
      <div className="md:flex md:min-h-dvh">
        <aside className="hidden w-[240px] shrink-0 border-r border-border bg-canvas md:flex md:flex-col">
          <div className="border-b border-border px-5 py-4">
            <Link href="/app/feed" className="text-lg font-bold text-primary">
              One Naija
            </Link>
          </div>
          <div className="flex-1 px-3 py-5">
            <AppNavigation />
          </div>
          <div className="border-t border-border px-5 py-4 text-sm text-text-muted">
            {demoMode ? "Local demo only" : "Civic access is unavailable"}
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0">
          <header className="border-b border-border bg-canvas">
            <div className="flex min-h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
              <Link href="/app/feed" className="font-bold text-primary md:hidden">
                One Naija
              </Link>
              <p className="min-w-0 truncate text-sm text-text-muted">
                {user.email ?? "Signed in"} · {demoMode ? "demo account" : "verification unavailable"}
              </p>
              <form action={signOutAction}>
                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center justify-center rounded-sm border border-border-strong px-3 py-2 text-sm font-semibold text-primary hover:bg-surface-muted"
                >
                  Sign out
                </button>
              </form>
            </div>
          </header>
          <main id="main" className="flex-1">
            <div className="mx-auto max-w-[1120px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
              {children}
            </div>
          </main>
        </div>

        <div className="fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom)] md:hidden">
          <AppNavigation mobile />
        </div>
      </div>
    </>
  );
}

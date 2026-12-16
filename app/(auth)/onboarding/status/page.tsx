import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { PageHeader } from "@/components/ui/page-header";
import { StatusLabel } from "@/components/ui/status-label";
import { getOwnProfileOverview } from "@/lib/auth/dal";
import { isDemoModeEnabled } from "@/lib/demo/config";

export const metadata: Metadata = {
  title: "Account status",
  robots: { index: false, follow: false },
};

export default function OnboardingStatusPage() {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-text-muted" role="status">
          Loading account status...
        </p>
      }
    >
      <AccountStatusContent />
    </Suspense>
  );
}

async function AccountStatusContent() {
  await connection();
  const profile = await getOwnProfileOverview();
  const demoMode = isDemoModeEnabled();

  return (
    <section className="space-y-6">
      <PageHeader
        title="Account status"
        eyebrow={profile.user.email ?? "Authenticated account"}
        description={demoMode
          ? "This local demo account is signed in. Identity and geographic verification are not available."
          : "Your account is signed in, but identity and geographic verification are not available."}
      />
      <dl className="divide-y divide-border border border-border">
        <div className="grid gap-2 px-5 py-4 sm:grid-cols-[220px_1fr]">
          <dt className="font-semibold">Identity verification</dt>
          <dd><StatusLabel tone="warning">Unavailable</StatusLabel></dd>
        </div>
        <div className="grid gap-2 px-5 py-4 sm:grid-cols-[220px_1fr]">
          <dt className="font-semibold">Geographic verification</dt>
          <dd><StatusLabel tone="warning">Unavailable</StatusLabel></dd>
        </div>
        <div className="grid gap-2 px-5 py-4 sm:grid-cols-[220px_1fr]">
          <dt className="font-semibold">{demoMode ? "Local demo" : "Civic feed and reporting"}</dt>
          <dd><StatusLabel tone="warning">{demoMode ? "Simulation only" : "Unavailable"}</StatusLabel></dd>
        </div>
      </dl>
      <p className="border-l-4 border-info pl-4 text-sm text-text-muted">
        Your declared location is only an unverified claim. It does not determine
        real eligibility. One Naija does not collect or hash NIN.
      </p>
      <Link
        href="/app/profile"
        className="inline-flex min-h-11 items-center rounded-sm border border-border-strong px-4 py-2 font-semibold text-primary hover:bg-surface-muted"
      >
        View profile
      </Link>
    </section>
  );
}

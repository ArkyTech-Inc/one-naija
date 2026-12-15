import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { requireCitizenEligibility } from "@/lib/auth/dal";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-text-muted" role="status">
          Checking account eligibility...
        </p>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}

async function DashboardContent() {
  await connection();
  await requireCitizenEligibility();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        eyebrow="Application preview"
        description="Personal activity and location data are not connected."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <EmptyState
          title="No activity yet"
          description="No reports or recent updates can be shown until permitted profile and report data are available."
          action={
            <Link href="/app/reports/new" className="font-semibold text-primary">
              Go to report form
            </Link>
          }
        />
        <EmptyState
          title="Public offices"
          description="The compact directory is unavailable until source-reviewed records and an authoritative location mapping exist."
          action={
            <Link href="/app/representatives" className="font-semibold text-primary">
              View public offices
            </Link>
          }
        />
      </div>
    </div>
  );
}

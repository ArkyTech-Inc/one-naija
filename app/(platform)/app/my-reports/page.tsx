import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { requireCitizenEligibility } from "@/lib/auth/dal";

export const metadata: Metadata = {
  title: "My reports",
  robots: { index: false, follow: false },
};

export default function MyReportsPage() {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-text-muted" role="status">
          Checking account eligibility...
        </p>
      }
    >
      <MyReportsContent />
    </Suspense>
  );
}

async function MyReportsContent() {
  await connection();
  await requireCitizenEligibility();

  return (
    <div className="space-y-8">
      <PageHeader
        title="My reports"
        description="Your submitted reports and case status history will appear here."
      />
      <EmptyState
        title="No reports available"
        description="No report data is connected, and no sample submissions are shown."
        action={
          <Link
            href="/app/reports/new"
            className="inline-flex min-h-11 items-center rounded-sm border border-border px-4 py-2 font-semibold text-primary"
          >
            Open report form
          </Link>
        }
      />
    </div>
  );
}

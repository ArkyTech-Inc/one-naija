import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { requireCitizenEligibility } from "@/lib/auth/dal";

export const metadata: Metadata = {
  title: "Local feed",
  robots: { index: false, follow: false },
};

export default function FeedPage() {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-text-muted" role="status">
          Checking account eligibility...
        </p>
      }
    >
      <FeedContent />
    </Suspense>
  );
}

async function FeedContent() {
  await connection();
  await requireCitizenEligibility();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Local feed"
        eyebrow="Verified location: not connected"
        description="This preview has no local report data. No activity or representative information is fabricated."
        actions={
          <Link
            href="/app/reports/new"
            className="inline-flex min-h-11 items-center justify-center rounded-sm bg-primary px-5 py-3 font-semibold text-white"
          >
            Report an issue
          </Link>
        }
      />
      <EmptyState
        title="No feed available"
        description="The local feed will be shown here after authentication and LGA eligibility are implemented."
      />
    </div>
  );
}

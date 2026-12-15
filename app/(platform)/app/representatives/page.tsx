import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { requireCitizenEligibility } from "@/lib/auth/dal";

export const metadata: Metadata = {
  title: "Public offices",
  robots: { index: false, follow: false },
};

export default function RepresentativesPage() {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-text-muted" role="status">
          Checking account eligibility...
        </p>
      }
    >
      <RepresentativesContent />
    </Suspense>
  );
}

async function RepresentativesContent() {
  await connection();
  await requireCitizenEligibility();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Public offices serving your area"
        description="A source-reviewed directory will appear only after an authoritative LGA mapping and current officeholder records are available."
      />
      <EmptyState
        title="Directory not available"
        description="No officeholder names or incumbent status are shown because no verified records are connected. Coverage will remain limited and clearly sourced when implemented."
      />
    </div>
  );
}

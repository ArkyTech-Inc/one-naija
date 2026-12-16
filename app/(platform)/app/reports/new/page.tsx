import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { DemoReportForm } from "@/components/demo/demo-report-form";
import { PageHeader } from "@/components/ui/page-header";
import { requireDemoAccess } from "@/lib/auth/dal";

export const metadata: Metadata = {
  title: "Report an issue",
  robots: { index: false, follow: false },
};

export default function NewReportPage() {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-text-muted" role="status">
          Checking account eligibility...
        </p>
      }
    >
      <NewReportContent />
    </Suspense>
  );
}

async function NewReportContent() {
  await connection();
  const profile = await requireDemoAccess();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Create a demo report"
        description="Use this local simulation to explore the report form and status flow."
      />
      <DemoReportForm
        userId={profile.user.id}
        stateName={profile.declaredArea?.jurisdiction.name ?? null}
        areaName={profile.declaredArea?.name ?? null}
      />
    </div>
  );
}

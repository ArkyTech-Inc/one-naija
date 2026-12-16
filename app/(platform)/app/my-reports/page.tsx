import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { DemoMyReports } from "@/components/demo/demo-my-reports";
import { PageHeader } from "@/components/ui/page-header";
import { requireDemoAccess } from "@/lib/auth/dal";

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
  const profile = await requireDemoAccess();

  return (
    <div className="space-y-8">
      <PageHeader
        title="My demo reports"
        description="Reports created in this browser, with fictional status changes."
      />
      <DemoMyReports userId={profile.user.id} />
    </div>
  );
}

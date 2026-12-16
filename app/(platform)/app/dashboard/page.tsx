import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { DemoDashboard } from "@/components/demo/demo-dashboard";
import { requireDemoAccess } from "@/lib/auth/dal";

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
  const profile = await requireDemoAccess();
  return (
    <DemoDashboard
      userId={profile.user.id}
      stateName={profile.declaredArea?.jurisdiction.name ?? null}
    />
  );
}

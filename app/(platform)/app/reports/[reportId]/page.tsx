import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { DemoReportDetail } from "@/components/demo/demo-report-detail";
import { requireDemoAccess } from "@/lib/auth/dal";

export const metadata: Metadata = {
  title: "Demo report",
  robots: { index: false, follow: false },
};

export default function DemoReportPage({
  params,
}: {
  params: Promise<{ reportId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-text-muted" role="status">
          Loading demo report...
        </p>
      }
    >
      <DemoReportContent params={params} />
    </Suspense>
  );
}

async function DemoReportContent({
  params,
}: {
  params: Promise<{ reportId: string }>;
}) {
  await connection();
  const [{ reportId }, profile] = await Promise.all([
    params,
    requireDemoAccess(),
  ]);

  return (
    <DemoReportDetail userId={profile.user.id} reportId={reportId} />
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default function DashboardPage() {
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

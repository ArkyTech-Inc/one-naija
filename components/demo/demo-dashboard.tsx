"use client";

import Link from "next/link";
import { useDemoReports } from "@/components/demo/use-demo-reports";
import { DemoReportList } from "@/components/demo/demo-report-list";

type DemoDashboardProps = {
  userId: string;
  stateName: string | null;
};

export function DemoDashboard({ userId, stateName }: DemoDashboardProps) {
  const { reports, ready, error } = useDemoReports(userId);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-primary">Demo overview</p>
        <h1 className="text-h1 font-bold text-text">Your civic demo</h1>
        <p className="text-text-muted">
          {stateName
            ? `Your declared State is ${stateName}; it has not been verified.`
            : "Add a declared location in your profile to personalize the demo."}
        </p>
      </header>

      <section className="border border-border p-5 sm:p-6" aria-labelledby="demo-summary-heading">
        <h2 id="demo-summary-heading" className="text-lg font-bold text-primary">
          Your activity
        </h2>
        {!ready ? (
          <p className="mt-3 text-sm text-text-muted" role="status">
            Loading browser-local demo activity...
          </p>
        ) : error ? (
          <p className="mt-3 text-sm text-danger" role="alert">{error}</p>
        ) : (
          <p className="mt-3 text-sm text-text-muted">
            {reports.length} demo {reports.length === 1 ? "report" : "reports"} in this browser.
          </p>
        )}
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/app/feed"
            className="inline-flex min-h-11 items-center rounded-sm border border-border-strong px-4 py-2 font-semibold text-primary hover:bg-surface-muted"
          >
            Open local feed
          </Link>
          <Link
            href="/app/reports/new"
            className="inline-flex min-h-11 items-center rounded-sm border border-primary bg-primary px-4 py-2 font-semibold text-white hover:bg-primary-hover"
          >
            Create demo report
          </Link>
          <Link
            href="/app/representatives"
            className="inline-flex min-h-11 items-center rounded-sm border border-border-strong px-4 py-2 font-semibold text-primary hover:bg-surface-muted"
          >
            Know Your Reps
          </Link>
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="recent-demo-reports-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="recent-demo-reports-heading" className="text-lg font-bold text-primary">
            Recent demo reports
          </h2>
          <Link href="/app/my-reports" className="font-semibold text-primary underline-offset-4 hover:underline">
            View all
          </Link>
        </div>
        {ready && !error ? <DemoReportList reports={reports.slice(0, 3)} /> : null}
      </section>
    </div>
  );
}

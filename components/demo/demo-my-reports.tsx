"use client";

import Link from "next/link";
import { DemoReportList } from "@/components/demo/demo-report-list";
import { useDemoReports } from "@/components/demo/use-demo-reports";

export function DemoMyReports({ userId }: { userId: string }) {
  const { reports, ready, error, reset } = useDemoReports(userId);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <Link
          href="/app/reports/new"
          className="inline-flex min-h-11 items-center rounded-sm border border-primary bg-primary px-4 py-2 font-semibold text-white hover:bg-primary-hover"
        >
          Create demo report
        </Link>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center rounded-sm border border-border-strong px-4 py-2 font-semibold text-primary hover:bg-surface-muted"
        >
          Clear my demo reports
        </button>
      </div>
      {!ready ? (
        <p role="status" className="text-sm text-text-muted">
          Loading browser-local demo reports...
        </p>
      ) : error ? (
        <p role="alert" className="border-l-4 border-danger pl-4 text-sm text-danger">
          {error}
        </p>
      ) : (
        <DemoReportList reports={reports} />
      )}
    </div>
  );
}

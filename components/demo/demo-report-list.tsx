"use client";

import Link from "next/link";
import type { DemoReport } from "@/lib/demo/report-store.mjs";

type DemoReportListProps = {
  reports: readonly DemoReport[];
  emptyMessage?: string;
};

const statusLabels: Record<DemoReport["status"], string> = {
  submitted: "Simulated: submitted",
  acknowledged: "Simulated: acknowledged",
  under_review: "Simulated: under review",
  action_in_progress: "Simulated: action in progress",
  resolved: "Simulated: resolved",
};

export function DemoReportList({
  reports,
  emptyMessage = "You have not created any demo reports in this browser.",
}: DemoReportListProps) {
  if (reports.length === 0) {
    return (
      <p className="border border-border p-5 text-sm text-text-muted">
        {emptyMessage}
      </p>
    );
  }

  return (
    <ul className="divide-y divide-border border-y border-border">
      {reports.map((report) => (
        <li key={report.id} className="py-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <Link
                href={`/app/reports/${report.id}`}
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                {report.title}
              </Link>
              <p className="mt-1 text-sm text-text-muted">
                Demo report · {report.category} · {report.areaName}, {report.stateName}
              </p>
            </div>
            <span className="inline-flex min-h-8 items-center border border-border px-2 text-xs font-semibold text-text">
              {statusLabels[report.status]}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

"use client";

import Link from "next/link";
import { useDemoReports } from "@/components/demo/use-demo-reports";
import { DEMO_FEED_FIXTURES } from "@/lib/demo/feed-fixtures";
import type { DemoReport } from "@/lib/demo/report-store.mjs";

const statusLabels: Record<DemoReport["status"], string> = {
  submitted: "Simulated: submitted",
  acknowledged: "Simulated: acknowledged",
  under_review: "Simulated: under review",
  action_in_progress: "Simulated: action in progress",
  resolved: "Simulated: resolved",
};

const nextStatuses: Partial<Record<DemoReport["status"], DemoReport["status"]>> = {
  submitted: "acknowledged",
  acknowledged: "under_review",
  under_review: "action_in_progress",
  action_in_progress: "resolved",
};

type DemoReportDetailProps = {
  userId: string;
  reportId: string;
};

export function DemoReportDetail({ userId, reportId }: DemoReportDetailProps) {
  const { reports, ready, error, advance } = useDemoReports(userId);
  const report = reports.find((item) => item.id === reportId);
  const fixture = DEMO_FEED_FIXTURES.find((item) => item.id === reportId);

  if (!ready) {
    return <p role="status" className="text-sm text-text-muted">Loading demo report...</p>;
  }
  if (error) {
    return <p role="alert" className="text-sm text-danger">{error}</p>;
  }
  if (fixture) {
    return (
      <section className="space-y-6">
        <Link href="/app/feed" className="font-semibold text-primary underline-offset-4 hover:underline">
          Back to demo feed
        </Link>
        <div className="border border-border p-5 sm:p-6">
          <p className="text-sm font-semibold text-primary">Fictional feed example</p>
          <h1 className="mt-2 text-h2 font-bold text-text">{fixture.title}</h1>
          <p className="mt-4 text-sm text-text-muted">{fixture.category}</p>
          <p className="mt-4 text-text">{fixture.description}</p>
          <p className="mt-5 border-l-4 border-warning pl-4 text-sm text-text-muted">
            {fixture.status}. No real authority action has occurred.
          </p>
        </div>
      </section>
    );
  }

  if (!report) {
    return (
      <section className="space-y-4">
        <h1 className="text-h2 font-bold text-text">Demo report not found</h1>
        <p className="text-text-muted">
          This item may have been cleared from this browser or belongs to another
          demo account.
        </p>
        <Link href="/app/feed" className="font-semibold text-primary underline-offset-4 hover:underline">
          Return to demo feed
        </Link>
      </section>
    );
  }

  const nextStatus = nextStatuses[report.status];
  return (
    <section className="space-y-6">
      <Link href="/app/my-reports" className="font-semibold text-primary underline-offset-4 hover:underline">
        Back to my demo reports
      </Link>
      <article className="space-y-4 border border-border p-5 sm:p-6">
        <p className="text-sm font-semibold text-primary">Demo report · {report.category}</p>
        <h1 className="text-h2 font-bold text-text">{report.title}</h1>
        <p className="text-sm text-text-muted">
          Declared location: {report.areaName}, {report.stateName} (not verified)
        </p>
        <p className="whitespace-pre-wrap text-text">{report.description}</p>
        <p className="inline-flex min-h-9 items-center border border-border px-3 text-sm font-semibold text-text">
          {statusLabels[report.status]}
        </p>
      </article>

      <section className="space-y-4" aria-labelledby="demo-history-heading">
        <h2 id="demo-history-heading" className="text-lg font-bold text-primary">
          Simulated status history
        </h2>
        <ol className="space-y-3 border-l-2 border-border pl-4">
          {report.history.map((event, index) => (
            <li key={`${event.createdAt}-${index}`} className="space-y-1">
              <p className="font-semibold text-text">{statusLabels[event.status]}</p>
              <p className="text-sm text-text-muted">{event.description}</p>
              <time className="text-xs text-text-muted" dateTime={event.createdAt}>
                {new Date(event.createdAt).toLocaleString()}
              </time>
            </li>
          ))}
        </ol>
        {nextStatus ? (
          <button
            type="button"
            onClick={() => advance(report.id)}
            className="inline-flex min-h-11 items-center rounded-sm border border-border-strong px-4 py-2 font-semibold text-primary hover:bg-surface-muted"
          >
            Simulate next status
          </button>
        ) : (
          <p className="text-sm text-text-muted">This demo report is at its final simulated status.</p>
        )}
        <p className="text-sm text-text-muted">
          Every status change here is fictional and local to this browser.
        </p>
      </section>
    </section>
  );
}

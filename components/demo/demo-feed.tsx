"use client";

import Link from "next/link";
import { useDemoReports } from "@/components/demo/use-demo-reports";
import { DEMO_FEED_FIXTURES } from "@/lib/demo/feed-fixtures";

type DemoFeedProps = {
  userId: string;
  stateName: string | null;
  areaName: string | null;
};

export function DemoFeed({ userId, stateName, areaName }: DemoFeedProps) {
  const { reports, ready, error, reset } = useDemoReports(userId);

  return (
    <div className="space-y-8">
      <header className="space-y-4">
        <p className="text-sm font-semibold text-primary">Local demo feed</p>
        <h1 className="text-h1 font-bold text-text">Community issues</h1>
        <p className="max-w-[720px] text-text-muted">
          {stateName && areaName
            ? `Demo view for your declared location: ${areaName}, ${stateName}. This selection is not verified.`
            : "Set a declared location in your profile to personalize this demo."}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/app/reports/new"
            className="inline-flex min-h-11 items-center justify-center rounded-sm border border-primary bg-primary px-4 py-2 font-semibold text-white hover:bg-primary-hover"
          >
            Create demo report
          </Link>
          <Link
            href="/app/representatives"
            className="inline-flex min-h-11 items-center justify-center rounded-sm border border-border-strong px-4 py-2 font-semibold text-primary hover:bg-surface-muted"
          >
            Know Your Reps
          </Link>
        </div>
      </header>

      <section aria-labelledby="sample-feed-heading" className="space-y-4">
        <h2 id="sample-feed-heading" className="text-lg font-bold text-primary">
          Sample community reports
        </h2>
        <p className="text-sm text-text-muted">
          These fictional examples demonstrate the feed only. They are not real
          reports or current claims about your community.
        </p>
        <ul className="divide-y divide-border border-y border-border">
          {DEMO_FEED_FIXTURES.map((item) => (
            <li key={item.id} className="space-y-2 py-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-semibold text-text">
                  <Link
                    href={`/app/reports/${item.id}`}
                    className="underline-offset-4 hover:text-primary hover:underline"
                  >
                    {item.title}
                  </Link>
                </h3>
                <span className="inline-flex min-h-8 items-center border border-border px-2 text-xs font-semibold text-text">
                  {item.status}
                </span>
              </div>
              <p className="text-sm text-text-muted">
                {item.category} · Fictional sample
              </p>
              <p className="text-sm text-text">{item.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="your-demo-reports-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="your-demo-reports-heading" className="text-lg font-bold text-primary">
            Your demo reports
          </h2>
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center justify-center rounded-sm border border-border-strong px-3 py-2 text-sm font-semibold text-primary hover:bg-surface-muted"
          >
            Clear my demo reports
          </button>
        </div>
        {!ready ? (
          <p role="status" className="text-sm text-text-muted">
            Loading your browser-local demo reports...
          </p>
        ) : error ? (
          <p role="alert" className="border-l-4 border-danger pl-4 text-sm text-danger">
            {error}
          </p>
        ) : reports.length === 0 ? (
          <p className="border border-border p-5 text-sm text-text-muted">
            You have not created any demo reports in this browser.
          </p>
        ) : (
          <ul className="divide-y divide-border border-y border-border">
            {reports.map((report) => (
              <li key={report.id} className="py-5">
                <Link
                  href={`/app/reports/${report.id}`}
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {report.title}
                </Link>
                <p className="mt-1 text-sm text-text-muted">
                  Demo report · {report.category} · {report.areaName}, {report.stateName}
                </p>
                <p className="mt-2 text-sm font-semibold text-text">
                  Simulated status: {report.status.replaceAll("_", " ")}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

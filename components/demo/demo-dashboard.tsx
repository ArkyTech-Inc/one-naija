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
    <div className="space-y-8 sm:space-y-10">
      <header className="on-primary overflow-hidden rounded-panel bg-primary p-6 sm:p-9 lg:p-10">
        <p className="text-sm font-bold uppercase tracking-[0.12em] text-focus">
          Local demo · Overview
        </p>
        <h1 className="mt-3 text-h1 font-bold text-white">Your civic demo</h1>
        <p className="mt-3 max-w-[720px] text-on-primary-muted">
          {stateName
            ? `Your declared State is ${stateName}; it has not been verified.`
            : "Add a declared location in your profile to personalize the demo."}
        </p>
        <Link
          href="/app/reports/new"
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-pill bg-focus px-6 py-3 font-bold text-navy hover:bg-yellow-300"
        >
          Create demo report
        </Link>
      </header>

      <section aria-labelledby="demo-summary-heading">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-primary">
              Your activity
            </p>
            <h2 id="demo-summary-heading" className="mt-2 text-h2 font-bold text-navy">
              A simple overview
            </h2>
          </div>
          <p className="max-w-[460px] text-sm text-text-muted">
            These items exist only in this browser. They are fictional and are
            not sent to public authorities.
          </p>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <article className="rounded-card bg-surface-teal p-6 sm:p-7">
            <h3 className="text-sm font-bold text-navy">Demo reports in this browser</h3>
            {!ready ? (
              <p className="mt-4 text-sm text-text-muted" role="status">
                Loading browser-local demo activity...
              </p>
            ) : error ? (
              <p className="mt-4 text-sm text-danger" role="alert">{error}</p>
            ) : (
              <>
                <p className="mt-3 text-4xl font-bold leading-none text-primary">
                  {reports.length}
                </p>
                <p className="mt-2 text-sm text-text-muted">
                  {reports.length === 1 ? "demo report" : "demo reports"} saved locally
                </p>
              </>
            )}
          </article>
          <article className="rounded-card bg-surface-lime p-6 sm:p-7">
            <h3 className="text-sm font-bold text-navy">Declared area</h3>
            <p className="mt-4 text-xl font-bold text-primary">
              {stateName ?? "Not selected"}
            </p>
            <p className="mt-2 text-sm text-text-muted">
              Unverified account context only. It does not establish residency.
            </p>
            <Link
              href="/app/profile"
              className="mt-4 inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4"
            >
              Review profile
            </Link>
          </article>
        </div>
      </section>

      <section className="rounded-panel bg-surface-muted p-5 sm:p-8" aria-labelledby="demo-actions-heading">
        <div className="max-w-[720px]">
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-primary">
            Get started
          </p>
          <h2 id="demo-actions-heading" className="mt-2 text-h2 font-bold text-navy">
            Explore the demo experience
          </h2>
          <p className="mt-2 text-text-muted">
            Create a fictional report, browse the local feed or view the
            directory availability for your declared location.
          </p>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href="/app/feed"
            className="inline-flex min-h-12 items-center justify-center rounded-pill border border-border-strong bg-canvas px-5 py-3 font-semibold text-navy hover:bg-white"
          >
            Explore local feed
          </Link>
          <Link
            href="/app/representatives"
            className="inline-flex min-h-12 items-center justify-center rounded-pill border border-border-strong bg-canvas px-5 py-3 font-semibold text-navy hover:bg-white"
          >
            Know Your Reps
          </Link>
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="recent-demo-reports-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-primary">
              Recent activity
            </p>
            <h2 id="recent-demo-reports-heading" className="mt-2 text-h2 font-bold text-navy">
              Your recent demo reports
            </h2>
          </div>
          <Link
            href="/app/my-reports"
            className="inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4"
          >
            View all
          </Link>
        </div>
        {ready && !error ? (
          <div className="mt-4">
            <DemoReportList reports={reports.slice(0, 3)} />
          </div>
        ) : null}
      </section>
    </div>
  );
}

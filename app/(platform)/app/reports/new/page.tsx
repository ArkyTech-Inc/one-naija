import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { PageHeader } from "@/components/ui/page-header";
import { requireCitizenEligibility } from "@/lib/auth/dal";

export const metadata: Metadata = {
  title: "Report an issue",
  robots: { index: false, follow: false },
};

export default function NewReportPage() {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-text-muted" role="status">
          Checking account eligibility...
        </p>
      }
    >
      <NewReportContent />
    </Suspense>
  );
}

async function NewReportContent() {
  await connection();
  await requireCitizenEligibility();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Report an issue"
        description="This is a frontend preview. Submission and server-derived LGA scope are not connected."
      />
      <form className="max-w-[720px] space-y-5" aria-describedby="report-preview-status">
        <fieldset disabled className="space-y-5">
          <legend className="sr-only">Report preview fields</legend>
          <FormField
            id="report-title"
            name="title"
            label="Report title"
            hint="Use a clear, specific description of the issue."
          />
          <div className="space-y-2">
            <label htmlFor="report-description" className="block text-sm font-semibold">
              Description
            </label>
            <textarea
              id="report-description"
              name="description"
              rows={6}
              className="w-full rounded-sm border border-border bg-canvas px-3 py-2 disabled:bg-surface-muted"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="report-category" className="block text-sm font-semibold">
              Category
            </label>
            <select
              id="report-category"
              name="category"
              className="min-h-11 w-full rounded-sm border border-border bg-canvas px-3 py-2 disabled:bg-surface-muted"
            >
              <option value="">Select a category</option>
            </select>
          </div>
          <Button type="button" className="w-full sm:w-auto">
            Submission unavailable
          </Button>
        </fieldset>
      </form>
      <p id="report-preview-status" className="max-w-[720px] border-l-4 border-warning pl-4 text-sm text-text-muted">
        Reports will be scoped by the authenticated server-side profile. This preview
        does not collect or choose an LGA and does not create a report.
      </p>
    </div>
  );
}

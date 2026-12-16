"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { FormField } from "@/components/ui/form-field";
import { useDemoReports } from "@/components/demo/use-demo-reports";
import type { DemoReport } from "@/lib/demo/report-store.mjs";

type DemoReportFormProps = {
  userId: string;
  stateName: string | null;
  areaName: string | null;
};

const categories: Array<{ value: DemoReport["category"]; label: string }> = [
  { value: "roads", label: "Roads and transport" },
  { value: "water", label: "Water" },
  { value: "waste", label: "Waste and sanitation" },
  { value: "electricity", label: "Electricity" },
  { value: "public-safety", label: "Public safety" },
  { value: "other", label: "Other" },
];

export function DemoReportForm({
  userId,
  stateName,
  areaName,
}: DemoReportFormProps) {
  const declaredLocation =
    stateName && areaName ? { stateName, areaName } : null;
  const router = useRouter();
  const { add, error: storageError } = useDemoReports(userId);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  if (!declaredLocation) {
    return (
      <div className="space-y-4 border border-border p-5">
        <p className="text-sm text-text-muted">
          Select a declared State and local area in your profile before creating
          a demo report. This location will not be verified.
        </p>
        <a
          href="/app/profile"
          className="inline-flex min-h-11 items-center rounded-sm border border-border-strong px-4 py-2 font-semibold text-primary hover:bg-surface-muted"
        >
          Update declared location
        </a>
      </div>
    );
  }

  const { stateName: reportStateName, areaName: reportAreaName } =
    declaredLocation;

  function submitReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);

    try {
      const formData = new FormData(event.currentTarget);
      const title = String(formData.get("title") ?? "").trim();
      const description = String(formData.get("description") ?? "").trim();
      const category = String(formData.get("category") ?? "");
      const selectedCategory = categories.find((item) => item.value === category);
      if (!title || !description || !selectedCategory) {
        setError("Enter a title, description and category.");
        return;
      }

      const createdAt = new Date().toISOString();
      const report: DemoReport = {
        id: crypto.randomUUID(),
        title,
        description,
        category: selectedCategory.value,
        stateName: reportStateName,
        areaName: reportAreaName,
        createdAt,
        status: "submitted",
        history: [
          {
            status: "submitted",
            createdAt,
            description: "Created in this browser's demo data only.",
          },
        ],
      };

      if (add(report)) {
        router.push(`/app/reports/${report.id}`);
      }
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "The demo report could not be saved.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submitReport} className="max-w-[720px] space-y-5">
      <p className="border-l-4 border-warning pl-4 text-sm text-text-muted">
        This creates a fictional demo record in this browser only. It is not
        submitted to One Naija&apos;s backend or to any public authority.
      </p>
      <p className="text-sm text-text-muted">
        Demo location: {reportAreaName}, {reportStateName} (declared, not verified)
      </p>
      <FormField
        id="demo-report-title"
        name="title"
        label="Report title"
        hint="Use a clear title for this fictional example."
        minLength={5}
        maxLength={100}
        required
      />
      <div className="space-y-2">
        <label htmlFor="demo-report-description" className="block text-sm font-semibold">
          Description
        </label>
        <textarea
          id="demo-report-description"
          name="description"
          rows={6}
          minLength={10}
          maxLength={1200}
          required
          className="w-full rounded-sm border border-border-strong bg-canvas px-3 py-2 text-text"
        />
        <p className="text-sm text-text-muted">
          Do not enter real personal information or sensitive details.
        </p>
      </div>
      <div className="space-y-2">
        <label htmlFor="demo-report-category" className="block text-sm font-semibold">
          Category
        </label>
        <select
          id="demo-report-category"
          name="category"
          required
          defaultValue=""
          className="min-h-11 w-full rounded-sm border border-border-strong bg-canvas px-3 py-2 text-text"
        >
          <option value="" disabled>Select a category</option>
          {categories.map((categoryOption) => (
            <option key={categoryOption.value} value={categoryOption.value}>
              {categoryOption.label}
            </option>
          ))}
        </select>
      </div>
      {error || storageError ? (
        <p className="border-l-4 border-danger pl-4 text-sm text-danger" role="alert">
          {error ?? storageError}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-11 items-center justify-center rounded-sm border border-primary bg-primary px-5 py-3 font-semibold text-white hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending ? "Saving demo report..." : "Save demo report"}
      </button>
    </form>
  );
}

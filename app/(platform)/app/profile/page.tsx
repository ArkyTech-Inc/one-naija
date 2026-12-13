import type { Metadata } from "next";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { StatusLabel } from "@/components/ui/status-label";

export const metadata: Metadata = {
  title: "Profile",
  robots: { index: false, follow: false },
};

export default function ProfilePage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Profile"
        description="Account, verification and location controls are not connected."
      />
      <section className="border border-border">
        <dl className="divide-y divide-border">
          <div className="grid gap-2 px-5 py-4 sm:grid-cols-[180px_1fr]">
            <dt className="font-semibold">Verification status</dt>
            <dd><StatusLabel tone="warning">Not connected</StatusLabel></dd>
          </div>
          <div className="grid gap-2 px-5 py-4 sm:grid-cols-[180px_1fr]">
            <dt className="font-semibold">Verified LGA</dt>
            <dd className="text-text-muted">Not available</dd>
          </div>
          <div className="grid gap-2 px-5 py-4 sm:grid-cols-[180px_1fr]">
            <dt className="font-semibold">Email</dt>
            <dd className="text-text-muted">Not connected</dd>
          </div>
        </dl>
      </section>
      <EmptyState
        title="Profile controls unavailable"
        description="Editing, support for a mistaken location assignment and account deletion will be implemented only with backend and privacy safeguards."
      />
    </div>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { DeclaredAreaForm } from "@/components/auth/declared-area-form";
import { PageHeader } from "@/components/ui/page-header";
import { StatusLabel } from "@/components/ui/status-label";
import { getOwnProfileOverview } from "@/lib/auth/dal";
import { isDemoModeEnabled } from "@/lib/demo/config";

export const metadata: Metadata = {
  title: "Profile",
  robots: { index: false, follow: false },
};

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-text-muted" role="status">
          Loading your profile...
        </p>
      }
    >
      <ProfileContent />
    </Suspense>
  );
}

async function ProfileContent() {
  await connection();
  const profile = await getOwnProfileOverview();
  const demoMode = isDemoModeEnabled();
  const verifiedArea = profile.verifiedAreaId
    ? "Assigned through an approved process"
    : "Not verified";

  return (
    <div className="space-y-8">
      <PageHeader
        title="Profile"
        description="Review your account and manage your unverified location claim."
      />
      <section className="border border-border">
        <dl className="divide-y divide-border">
          <div className="grid gap-2 px-5 py-4 sm:grid-cols-[180px_1fr]">
            <dt className="font-semibold">Name</dt>
            <dd className="text-text-muted">{profile.fullName ?? "Not provided"}</dd>
          </div>
          <div className="grid gap-2 px-5 py-4 sm:grid-cols-[180px_1fr]">
            <dt className="font-semibold">Email</dt>
            <dd className="break-all text-text-muted">{profile.user.email ?? "Unavailable"}</dd>
          </div>
          <div className="grid gap-2 px-5 py-4 sm:grid-cols-[180px_1fr]">
            <dt className="font-semibold">Identity verification</dt>
            <dd><StatusLabel tone="warning">Unavailable</StatusLabel></dd>
          </div>
          <div className="grid gap-2 px-5 py-4 sm:grid-cols-[180px_1fr]">
            <dt className="font-semibold">Verified area</dt>
            <dd className="text-text-muted">{verifiedArea}</dd>
          </div>
          <div className="grid gap-2 px-5 py-4 sm:grid-cols-[180px_1fr]">
            <dt className="font-semibold">Declared area</dt>
            <dd className="text-text-muted">
              {profile.declaredArea
                ? `${profile.declaredArea.name} (${profile.declaredArea.type === "area_council" ? "Area Council" : "LGA"})`
                : "Not declared"}
            </dd>
          </div>
        </dl>
      </section>
      <section className="space-y-4 border border-border p-5 sm:p-6">
        <h2 className="text-lg font-bold text-primary">Update declared area</h2>
        <p className="text-sm text-text-muted">
          {demoMode
            ? "This location remains unverified. It cannot change your verified area or grant real civic access; it only tailors the local simulation."
            : "This location remains an unverified claim. It cannot change your verified area or unlock feed and reporting access."}
        </p>
        <DeclaredAreaForm />
      </section>
    </div>
  );
}

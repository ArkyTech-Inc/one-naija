import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { DemoFeed } from "@/components/demo/demo-feed";
import { requireDemoAccess } from "@/lib/auth/dal";

export const metadata: Metadata = {
  title: "Local feed",
  robots: { index: false, follow: false },
};

export default function FeedPage() {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-text-muted" role="status">
          Checking account eligibility...
        </p>
      }
    >
      <FeedContent />
    </Suspense>
  );
}

async function FeedContent() {
  await connection();
  const profile = await requireDemoAccess();
  return (
    <DemoFeed
      userId={profile.user.id}
      stateName={profile.declaredArea?.jurisdiction.name ?? null}
      areaName={profile.declaredArea?.name ?? null}
    />
  );
}

import type { Metadata } from "next";
import { SignUpForm } from "@/components/auth/sign-up-form";
import { TextLink } from "@/components/ui/text-link";
import { isDemoModeEnabled } from "@/lib/demo/config";

export const metadata: Metadata = {
  title: "Create an account",
  robots: { index: false, follow: false },
};

export default function SignUpPage() {
  const demoMode = isDemoModeEnabled();
  return (
    <section className="border border-border bg-canvas p-6 sm:p-8" aria-labelledby="sign-up-heading">
      <p className="text-sm font-semibold text-primary">Account access</p>
      <h1 id="sign-up-heading" className="mt-2 text-h2 font-bold">
        Create an account
      </h1>
      <p className="mt-3 max-w-[620px] text-text-muted">
        Create an account with an email address you can confirm. Account creation
        does not establish identity or residency.
      </p>
      <SignUpForm demoMode={demoMode} />
      <p id="sign-up-status" className="mt-5 border-l-4 border-warning pl-4 text-sm text-text-muted">
        {demoMode
          ? "Local demo access is a simulation only. It does not verify identity or residency, and all report activity stays in this browser."
          : "No NIN or identity documents are collected. Identity and geographic verification are not available, so civic reporting remains closed."}
      </p>
      <div className="mt-6 border-t border-border pt-5">
        <TextLink href="/auth/sign-in">Already have an account? Sign in</TextLink>
      </div>
    </section>
  );
}

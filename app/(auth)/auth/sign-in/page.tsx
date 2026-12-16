import type { Metadata } from "next";
import { SignInForm } from "@/components/auth/sign-in-form";
import { TextLink } from "@/components/ui/text-link";
import { isDemoModeEnabled } from "@/lib/demo/config";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  const demoMode = isDemoModeEnabled();
  return (
    <section className="border border-border p-6 sm:p-8" aria-labelledby="sign-in-heading">
      <p className="text-sm font-semibold text-primary">Account access</p>
      <h1 id="sign-in-heading" className="mt-2 text-h2 font-bold">
        Sign in
      </h1>
      <p className="mt-3 max-w-[620px] text-text-muted">
        Sign in with the email address you confirmed. Account access alone does
        not verify identity or geographic eligibility.
      </p>
      <SignInForm />
      <p id="sign-in-status" className="mt-5 border-l-4 border-warning pl-4 text-sm text-text-muted">
        {demoMode
          ? "After sign-in, you will enter the local demo. Identity and residency remain unverified; reports are fictional and browser-local."
          : "Email confirmation is required. Feed and reporting access remain closed until approved identity and geographic verification are available."}
      </p>
      <div className="mt-6 flex flex-col gap-1 border-t border-border pt-5 sm:flex-row sm:gap-5">
        <TextLink href="/auth/forgot-password">Forgot password</TextLink>
        <TextLink href="/auth/sign-up">Create an account</TextLink>
      </div>
    </section>
  );
}

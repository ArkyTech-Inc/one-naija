import type { Metadata } from "next";
import { SignUpForm } from "@/components/auth/sign-up-form";
import { TextLink } from "@/components/ui/text-link";

export const metadata: Metadata = {
  title: "Create an account",
  robots: { index: false, follow: false },
};

export default function SignUpPage() {
  return (
    <section className="border border-border bg-canvas p-6 sm:p-8" aria-labelledby="sign-up-heading">
      <p className="text-sm font-semibold text-primary">Account access</p>
      <h1 id="sign-up-heading" className="mt-2 text-h2 font-bold">
        Create an account
      </h1>
      <p className="mt-3 max-w-[620px] text-text-muted">
        Account creation is not connected yet. An account is separate from identity
        verification and does not grant civic feed access.
      </p>
      <SignUpForm />
      <p id="sign-up-status" className="mt-5 border-l-4 border-warning pl-4 text-sm text-text-muted">
        No identity data is collected here. LGA eligibility will require a separate,
        approved verification process later.
      </p>
      <div className="mt-6 border-t border-border pt-5">
        <TextLink href="/auth/sign-in">Already have an account? Sign in</TextLink>
      </div>
    </section>
  );
}

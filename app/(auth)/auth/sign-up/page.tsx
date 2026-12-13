import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { TextLink } from "@/components/ui/text-link";

export const metadata: Metadata = {
  title: "Create an account",
  robots: { index: false, follow: false },
};

export default function SignUpPage() {
  return (
    <section className="border border-border p-6 sm:p-8" aria-labelledby="sign-up-heading">
      <p className="text-sm font-semibold text-primary">Account access</p>
      <h1 id="sign-up-heading" className="mt-2 text-h2 font-bold">
        Create an account
      </h1>
      <p className="mt-3 max-w-[620px] text-text-muted">
        Account creation is not connected yet. An account is separate from identity
        verification and does not grant civic feed access.
      </p>
      <form className="mt-6 space-y-5" aria-describedby="sign-up-status">
        <fieldset disabled className="space-y-5">
          <legend className="sr-only">Account creation preview</legend>
          <FormField
            id="sign-up-email"
            name="email"
            label="Email address"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
          />
          <FormField
            id="sign-up-password"
            name="password"
            label="Password"
            type="password"
            autoComplete="new-password"
            hint="Password requirements will be shown when authentication is implemented."
          />
          <Button type="button" className="w-full">
            Account creation unavailable
          </Button>
        </fieldset>
      </form>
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

import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { TextLink } from "@/components/ui/text-link";

export const metadata: Metadata = {
  title: "Forgot password",
  robots: { index: false, follow: false },
};

export default function ForgotPasswordPage() {
  return (
    <section className="border border-border p-6 sm:p-8" aria-labelledby="forgot-heading">
      <p className="text-sm font-semibold text-primary">Account recovery</p>
      <h1 id="forgot-heading" className="mt-2 text-h2 font-bold">
        Forgot password
      </h1>
      <p className="mt-3 text-text-muted">
        Password recovery is not connected yet. This preview cannot send an email or
        confirm whether an account exists.
      </p>
      <form className="mt-6 space-y-5" aria-describedby="forgot-status">
        <fieldset disabled className="space-y-5">
          <legend className="sr-only">Password recovery preview</legend>
          <FormField
            id="forgot-email"
            name="email"
            label="Email address"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
          />
          <Button type="button" className="w-full">
            Password recovery unavailable
          </Button>
        </fieldset>
      </form>
      <p id="forgot-status" className="mt-5 border-l-4 border-warning pl-4 text-sm text-text-muted">
        No recovery email will be sent from this interface.
      </p>
      <div className="mt-6 border-t border-border pt-5">
        <TextLink href="/auth/sign-in">Return to sign in</TextLink>
      </div>
    </section>
  );
}

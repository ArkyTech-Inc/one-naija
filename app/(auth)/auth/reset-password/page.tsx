import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { TextLink } from "@/components/ui/text-link";

export const metadata: Metadata = {
  title: "Reset password",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <section className="border border-border p-6 sm:p-8" aria-labelledby="reset-heading">
      <p className="text-sm font-semibold text-primary">Account recovery</p>
      <h1 id="reset-heading" className="mt-2 text-h2 font-bold">
        Reset password
      </h1>
      <p className="mt-3 text-text-muted">
        Password reset is not connected yet. A valid account recovery link is required
        before this interface can be used.
      </p>
      <form className="mt-6 space-y-5" aria-describedby="reset-status">
        <fieldset disabled className="space-y-5">
          <legend className="sr-only">Password reset preview</legend>
          <FormField
            id="reset-password"
            name="password"
            label="New password"
            type="password"
            autoComplete="new-password"
          />
          <FormField
            id="reset-password-confirm"
            name="passwordConfirmation"
            label="Confirm new password"
            type="password"
            autoComplete="new-password"
          />
          <Button type="button" className="w-full">
            Password reset unavailable
          </Button>
        </fieldset>
      </form>
      <p id="reset-status" className="mt-5 border-l-4 border-warning pl-4 text-sm text-text-muted">
        No password change will occur from this preview.
      </p>
      <div className="mt-6 border-t border-border pt-5">
        <TextLink href="/auth/sign-in">Return to sign in</TextLink>
      </div>
    </section>
  );
}

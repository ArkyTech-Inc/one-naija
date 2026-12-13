import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { TextLink } from "@/components/ui/text-link";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  return (
    <section className="border border-border p-6 sm:p-8" aria-labelledby="sign-in-heading">
      <p className="text-sm font-semibold text-primary">Account access</p>
      <h1 id="sign-in-heading" className="mt-2 text-h2 font-bold">
        Sign in
      </h1>
      <p className="mt-3 max-w-[620px] text-text-muted">
        Sign-in is not connected yet. The fields below are a preview and cannot create
        a session or submit credentials.
      </p>
      <form className="mt-6 space-y-5" aria-describedby="sign-in-status">
        <fieldset disabled className="space-y-5">
          <legend className="sr-only">Sign-in preview</legend>
          <FormField
            id="sign-in-email"
            name="email"
            label="Email address"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
          />
          <FormField
            id="sign-in-password"
            name="password"
            label="Password"
            type="password"
            autoComplete="current-password"
          />
          <Button type="button" className="w-full">
            Sign in unavailable
          </Button>
        </fieldset>
      </form>
      <p id="sign-in-status" className="mt-5 border-l-4 border-warning pl-4 text-sm text-text-muted">
        Authentication and password recovery have not been implemented.
      </p>
      <div className="mt-6 flex flex-col gap-1 border-t border-border pt-5 sm:flex-row sm:gap-5">
        <TextLink href="/auth/forgot-password">Forgot password</TextLink>
        <TextLink href="/auth/sign-up">Create an account</TextLink>
      </div>
    </section>
  );
}

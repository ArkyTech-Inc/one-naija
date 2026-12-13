import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Create an account",
  robots: { index: false, follow: false },
};

export default function SignUpPage() {
  return (
    <section className="border border-border p-6" aria-labelledby="sign-up-heading">
      <p className="text-sm font-semibold text-primary">Account status</p>
      <h1 id="sign-up-heading" className="mt-2 text-h2 font-bold">
        Accounts are not open yet
      </h1>
      <div className="mt-5 space-y-4 text-text-muted">
        <p>
        One Naija is in development, and account creation has not been built.
        There is no sign-up form on this page.
        </p>
        <p>
        Identity and constituency verification are not operational. Onboarding
        will open only after the verification route and the legal and privacy
        requirements have been resolved.
        </p>
      </div>
      <Link href="/auth/sign-in" className="mt-6 inline-block text-sm font-semibold text-primary">
        Already have an account? See sign-in status
      </Link>
    </section>
  );
}

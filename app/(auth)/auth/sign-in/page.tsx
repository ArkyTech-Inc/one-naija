import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  return (
    <section className="border border-border p-6" aria-labelledby="sign-in-heading">
      <p className="text-sm font-semibold text-primary">Account status</p>
      <h1 id="sign-in-heading" className="mt-2 text-h2 font-bold">
        Sign in is not available yet
      </h1>
      <div className="mt-5 space-y-4 text-text-muted">
        <p>
        One Naija is in development, and sign-in has not been built. There is
        no sign-in form on this page and no account you can use.
        </p>
        <p>
        Accounts will open only after the identity verification route and the
        legal and privacy requirements have been resolved.
        </p>
      </div>
      <Link href="/auth/sign-up" className="mt-6 inline-block text-sm font-semibold text-primary">
        See account status
      </Link>
    </section>
  );
}

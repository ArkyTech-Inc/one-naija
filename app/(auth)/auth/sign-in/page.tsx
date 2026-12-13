import type { Metadata } from "next";
import { AvailabilityNotice } from "@/components/auth/availability-notice";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  return (
    <AvailabilityNotice
      title="Sign in is not available yet"
      alternate={{ href: routes.signUp, label: "See account status" }}
    >
      <p>
        One Naija is in development, and sign-in has not been built. There is
        no sign-in form on this page and no account you can use.
      </p>
      <p>
        Accounts will open only after the identity verification route and the
        legal and privacy requirements have been resolved.
      </p>
    </AvailabilityNotice>
  );
}

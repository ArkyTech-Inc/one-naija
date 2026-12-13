import type { Metadata } from "next";
import { AvailabilityNotice } from "@/components/auth/availability-notice";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Create an account",
  robots: { index: false, follow: false },
};

export default function SignUpPage() {
  return (
    <AvailabilityNotice
      title="Accounts are not open yet"
      alternate={{ href: routes.signIn, label: "Already have an account? See sign-in status" }}
    >
      <p>
        One Naija is in development, and account creation has not been built.
        There is no sign-up form on this page.
      </p>
      <p>
        Identity and constituency verification are not operational. Onboarding
        will open only after the verification route and the legal and privacy
        requirements have been resolved.
      </p>
    </AvailabilityNotice>
  );
}

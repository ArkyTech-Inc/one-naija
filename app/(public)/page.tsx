import { ClosingCta } from "@/components/landing/closing-cta";
import { Faq } from "@/components/landing/faq";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Location } from "@/components/landing/location";
import { PrivacyTrust } from "@/components/landing/privacy-trust";
import { PublicOffices } from "@/components/landing/public-offices";
import { Purpose } from "@/components/landing/purpose";
import { ReportLifecycle } from "@/components/landing/report-lifecycle";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Purpose />
      <Features />
      <HowItWorks />
      <Location />
      <PublicOffices />
      <PrivacyTrust />
      <ReportLifecycle />
      <Faq />
      <ClosingCta />
    </>
  );
}

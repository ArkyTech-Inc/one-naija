import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "One Naija",
  description:
    "One Naija is a civic reporting platform in development for raising and following local issues in a verified Local Government Area.",
};

const sectionClass = "mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8";

const features = [
  {
    title: "A local feed",
    copy: "Planned LGA-focused participation so residents can find issues affecting the same area.",
  },
  {
    title: "Structured reports",
    copy: "Record a clear title, description and category instead of losing local concerns in a general timeline.",
  },
  {
    title: "Status updates",
    copy: "Follow submitted, acknowledged, under-review and resolved status changes through an evidence trail.",
  },
  {
    title: "Privacy controls",
    copy: "Separate account authentication from identity eligibility and keep location participation LGA-scoped.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="border-b border-border bg-surface-muted">
        <div className={sectionClass}>
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,.65fr)]">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">
                Civic participation for Nigerian communities
              </p>
              <h1 className="max-w-[700px] text-h1 font-bold text-text">
                A clearer way to raise and follow the issues affecting your community.
              </h1>
              <p className="mt-5 max-w-[680px] text-lg text-text-muted">
                One Naija is in development as a place for residents to report local concerns,
                follow updates and take part in a civic space organised around their Local Government Area.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/auth/sign-up"
                  className="inline-flex min-h-11 items-center justify-center rounded-sm bg-primary px-5 py-3 text-center font-semibold text-white hover:bg-primary-hover"
                >
                  Create an account
                </Link>
                <Link
                  href="#how-it-works"
                  className="inline-flex min-h-11 items-center justify-center rounded-sm border border-border bg-canvas px-5 py-3 text-center font-semibold text-primary"
                >
                  How it works
                </Link>
              </div>
            </div>
            <aside aria-label="Community context and project status" className="overflow-hidden border border-border bg-canvas">
              <Image
                src="/images/lagos-community.jpg"
                alt="A Lagos street scene showing daily community life"
                width={1600}
                height={1200}
                sizes="(max-width: 1024px) 100vw, 390px"
                className="h-auto w-full"
                priority
              />
              <p className="px-5 pt-4 text-xs text-text-muted">
                Photo by oneVillage Initiative (2008), used without modification under{" "}
                <a
                  href="https://creativecommons.org/licenses/by-sa/2.0/"
                  className="font-medium text-primary underline"
                  rel="license"
                >
                  CC BY-SA 2.0
                </a>
                .{" "}
                <a
                  href="https://commons.wikimedia.org/wiki/File:2008_street_Lagos_Nigeria_3057721743.jpg"
                  className="font-medium text-primary underline"
                >
                  View on Wikimedia Commons
                </a>
                .
              </p>
              <div className="p-5">
                <p className="text-sm font-semibold text-accent-strong">Development status</p>
                <p className="mt-2 text-sm text-text-muted">
                  Accounts, identity verification and constituency feeds are not open yet.
                  Public officeholder names are not published on this page.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className={sectionClass} aria-labelledby="purpose-heading">
        <div className="max-w-[760px]">
          <h2 id="purpose-heading" className="text-h2 font-bold">Built around one useful question</h2>
          <p className="mt-4 text-lg text-text-muted">
            What local issue needs a clear record and who is responsible for helping it move forward?
            One Naija is intended to make that record understandable, reviewable and relevant to the
            citizen&apos;s own LGA.
          </p>
        </div>
      </section>

      <section className="border-y border-border bg-surface-muted" aria-labelledby="features-heading">
        <div className={sectionClass}>
          <h2 id="features-heading" className="text-h2 font-bold">Planned MVP features</h2>
          <div className="mt-8 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
            {features.map((feature) => (
              <article key={feature.title} className="bg-canvas p-5 sm:p-6">
                <h3 className="text-h3 font-semibold">{feature.title}</h3>
                <p className="mt-2 text-text-muted">{feature.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className={sectionClass} aria-labelledby="how-heading">
        <h2 id="how-heading" className="text-h2 font-bold">How it will work</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            ["Create an account", "Authentication will create an account, but will not by itself verify your residence or unlock local participation."],
            ["Complete eligibility", "A later onboarding flow will explain the approved verification process and location evidence before granting access."],
            ["Participate locally", "Eligible residents will be able to submit reports and follow updates in their server-verified LGA feed."],
          ].map(([title, copy], index) => (
            <li key={title} className="border-t-2 border-primary pt-4">
              <p className="text-sm font-semibold text-primary">Step {index + 1}</p>
              <h3 className="mt-2 text-h3 font-semibold">{title}</h3>
              <p className="mt-2 text-text-muted">{copy}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 border-l-4 border-warning pl-4 text-sm text-text-muted">
          Not open yet: the production verification provider and account flows are still blocked by
          legal, privacy and implementation decisions.
        </p>
      </section>

      <section className="border-y border-border bg-surface-teal" aria-labelledby="location-heading">
        <div className={sectionClass}>
          <h2 id="location-heading" className="text-h2 font-bold">Why the LGA is the boundary</h2>
          <p className="mt-4 max-w-[760px] text-text-muted">
            The Local Government Area gives the pilot a clear community scope. It is separate from
            physical polling units and representation jurisdictions. Selecting or typing an LGA will
            not prove eligibility; the authoritative LGA will come from an approved, server-checked profile.
          </p>
        </div>
      </section>

      <section id="public-offices" className={sectionClass} aria-labelledby="offices-heading">
        <h2 id="offices-heading" className="text-h2 font-bold">Public offices serving your area</h2>
        <p className="mt-4 max-w-[760px] text-text-muted">
          The future verified app may show a compact, sourced directory for the user&apos;s area:
          LGA executive, State Assembly, House of Representatives, Senator, and Governor and
          Deputy Governor where records are confirmed.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {["LGA executive", "State Assembly", "House of Representatives", "Senator", "Governor / Deputy Governor"].map((office) => (
            <li key={office} className="border-l-2 border-border pl-4 text-sm font-semibold">
              {office}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-text-muted">
          Coverage will be partial at first. No officeholder name or incumbent status is published
          here until it is human-reviewed and has a source and effective date.
        </p>
      </section>

      <section id="privacy-and-trust" className="border-y border-border bg-surface-muted" aria-labelledby="privacy-heading">
        <div className={sectionClass}>
          <h2 id="privacy-heading" className="text-h2 font-bold">Privacy and trust principles</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <p className="text-text-muted">
              The platform is designed to collect only information needed for account access and
              participation. Identity data, location membership and civic activity will be treated
              separately, and no real NIN collection or fake verification is planned.
            </p>
            <p className="text-text-muted">
              One Naija is not presented as an official government service. Official responses should
              remain distinguishable from citizen comments and moderator notices. A privacy notice
              will be published before personal-data collection begins.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface-warm" aria-labelledby="lifecycle-heading">
        <div className={sectionClass}>
        <h2 id="lifecycle-heading" className="text-h2 font-bold">What a report lifecycle looks like</h2>
        <p className="mt-3 text-sm text-text-muted">
          Illustrative example only. A report can remain unacknowledged and One Naija cannot guarantee a government response.
        </p>
        <ol className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Submitted", "A structured report is recorded."],
            ["Acknowledged", "The report or its status has been reviewed."],
            ["Under review", "A named update or evidence trail explains the next stage."],
            ["Resolved", "Evidence supports a completed outcome; not every report reaches this state."],
          ].map(([title, copy]) => (
            <li key={title} className="bg-canvas p-5">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-text-muted">{copy}</p>
            </li>
          ))}
        </ol>
        </div>
      </section>

      <section id="faq" className="border-y border-border bg-surface-muted" aria-labelledby="faq-heading">
        <div className={sectionClass}>
          <h2 id="faq-heading" className="text-h2 font-bold">Frequently asked questions</h2>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {[
              ["Who can join?", "Account creation and eligibility are not open yet. They will require a supported identity and LGA eligibility process."],
              ["Why does location matter?", "A verified LGA keeps civic participation locally relevant and must be established by the server, not by a form selection alone."],
              ["Who can see reports?", "Only the citizen community scope and moderation rules approved for each report will apply. The exact privacy rules must be documented before launch."],
              ["Will officials respond?", "No response is guaranteed. The platform may track acknowledgements and case updates without misrepresenting the outcome."],
            ].map(([question, answer]) => (
              <details key={question} className="group bg-canvas px-5 py-4">
                <summary className="cursor-pointer font-semibold">{question}</summary>
                <p className="mt-3 max-w-[760px] text-text-muted">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={sectionClass} aria-labelledby="closing-heading">
        <div className="border border-primary p-6 sm:p-8">
          <h2 id="closing-heading" className="text-h2 font-bold">Follow local issues with a clearer record</h2>
          <p className="mt-3 max-w-[680px] text-text-muted">
            Account access is still under development. You can review the platform plan here in the meantime.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/auth/sign-up"
              className="inline-flex min-h-11 items-center justify-center rounded-sm bg-primary px-5 py-3 font-semibold text-white hover:bg-primary-hover"
            >
              Create an account
            </Link>
            <Link
              href="/auth/sign-in"
              className="inline-flex min-h-11 items-center justify-center rounded-sm border border-border px-5 py-3 font-semibold text-primary"
            >
              Sign in
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "One Naija",
  description:
    "A civic reporting platform in development for raising and following local issues in Nigerian communities.",
};

const features = [
  {
    title: "A local civic feed",
    copy: "A planned space to find issues in the same community, rather than losing local concerns in a general timeline.",
    surface: "bg-surface-teal",
  },
  {
    title: "Structured issue reports",
    copy: "Record a clear title, description and category so a concern has a useful, readable format.",
    surface: "bg-surface-lime",
  },
  {
    title: "Updates you can follow",
    copy: "Track a report through clearly named statuses without implying that an authority has responded.",
    surface: "bg-surface-peach",
  },
  {
    title: "Privacy by design",
    copy: "Keep account access, identity checks and location membership separate. No real NIN collection is planned.",
    surface: "bg-surface-warm",
  },
];

const steps = [
  {
    number: "01",
    title: "Create an account",
    copy: "Confirm your email address. This proves inbox access only; it does not verify identity or residency.",
  },
  {
    number: "02",
    title: "Complete eligibility",
    copy: "An approved identity and geographic verification process is still a prerequisite for real civic participation.",
  },
  {
    number: "03",
    title: "Participate locally",
    copy: "When eligibility is available, residents can raise local concerns and follow sourced updates in their area.",
  },
];

const offices = [
  "LGA executive",
  "State Assembly",
  "House of Representatives",
  "Senator",
  "Governor / Deputy Governor",
];

const lifecycle = [
  ["Submitted", "A structured issue is recorded."],
  ["Acknowledged", "A review or update is recorded."],
  ["Under review", "The next stage is explained."],
  ["Resolved", "Evidence supports a completed outcome."],
];

const faqs = [
  [
    "Who can join?",
    "Account access is available for testing, but real civic participation requires approved identity and geographic eligibility.",
  ],
  [
    "Does choosing an LGA verify where I live?",
    "No. A selected area is an unverified claim. It cannot grant real feed or reporting access.",
  ],
  [
    "Who can see reports?",
    "Visibility rules for formal reports must be settled and enforced before real report data is accepted.",
  ],
  [
    "Will an official respond?",
    "No response is guaranteed. One Naija should distinguish citizen reports from verified institutional updates.",
  ],
];

const sectionClass = "mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8";
const ctaClass =
  "inline-flex min-h-12 items-center justify-center rounded-pill bg-focus px-6 py-3 text-center font-bold text-navy transition-colors hover:bg-yellow-300";
const secondaryClass =
  "inline-flex min-h-12 items-center justify-center rounded-pill border border-current px-6 py-3 text-center font-semibold transition-colors";

export default function HomePage() {
  return (
    <div className="overflow-hidden bg-canvas">
      <section className="mx-auto max-w-[1440px] px-3 pt-3 sm:px-5 sm:pt-5">
        <div className="on-primary overflow-hidden rounded-panel bg-primary">
          <div className="mx-auto max-w-[1200px] px-5 pb-10 pt-5 sm:px-8 sm:pb-14 sm:pt-8 lg:px-12 lg:pb-16">
            <div className="grid items-center gap-9 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,.95fr)] lg:gap-12">
              <div className="order-1">
                <p className="text-sm font-bold uppercase tracking-[0.12em] text-focus">
                  Civic participation, rooted locally
                </p>
                <h1 className="mt-5 max-w-[720px] text-[clamp(2.6rem,8vw,5.25rem)] font-bold leading-[0.99] tracking-[-0.045em] text-white">
                  Local issues deserve a clearer voice.
                </h1>
                <p className="mt-5 max-w-[620px] text-base text-on-primary-muted sm:text-lg">
                  One Naija is being built to help people raise local concerns,
                  follow updates and take part in civic life around their
                  community.
                </p>
                <div className="mt-8 flex flex-col gap-3 min-[480px]:flex-row">
                  <Link href="/auth/sign-up" className={ctaClass}>
                    Create an account
                  </Link>
                  <Link
                    href="#how-it-works"
                    className={`${secondaryClass} border-white/50 text-white hover:bg-white/10`}
                  >
                    See how it works
                  </Link>
                </div>
                <p className="mt-5 max-w-[580px] text-sm text-on-primary-muted">
                  Development preview. Email confirmation does not verify
                  identity or residency; real civic access is not available.
                </p>
              </div>

              <figure className="order-2 min-w-0">
                <div className="overflow-hidden rounded-card bg-surface-muted">
                  <Image
                    src="/images/flagboi.jpg"
                    alt="Flagboi walking with the Nigerian flag on his shoulder"
                    width={1600}
                    height={1200}
                    sizes="(max-width: 1023px) calc(100vw - 40px), 520px"
                    className="aspect-[4/3] w-full object-cover"
                    priority
                  />
                </div>

              </figure>
            </div>

            <div className="mt-10 grid gap-3 border-t border-white/20 pt-6 sm:grid-cols-3 sm:gap-6">
              <div>
                <p className="text-sm font-semibold text-on-primary-muted">Built for local relevance</p>
                <p className="mt-1 font-bold text-white">Community-first</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-on-primary-muted">Accountability without promises</p>
                <p className="mt-1 font-bold text-white">Updates with context</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-on-primary-muted">Trust is part of the product</p>
                <p className="mt-1 font-bold text-white">Privacy-conscious by design</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass} aria-labelledby="purpose-heading">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(260px,.7fr)] md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-primary">
              Why One Naija
            </p>
            <h2 id="purpose-heading" className="mt-3 max-w-[780px] text-h1 font-bold leading-tight text-navy">
              Make local concerns easier to raise, understand and follow.
            </h2>
          </div>
          <p className="max-w-[540px] text-text-muted">
            Important neighbourhood issues can be hard to track in a broad
            public conversation. One Naija is designed around clear reports,
            relevant local context and updates that do not overstate what has
            happened.
          </p>
        </div>
      </section>

      <section
        className="bg-surface-muted"
        aria-labelledby="features-heading"
      >
        <div className={sectionClass}>
          <div className="max-w-[700px]">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-primary">
              The experience
            </p>
            <h2 id="features-heading" className="mt-3 text-h2 font-bold text-navy">
              Useful tools for community participation
            </h2>
            <p className="mt-3 text-text-muted">
              These are planned capabilities. Real identity verification and
              backend reporting are not open yet.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:gap-5">
            {features.map((feature) => (
              <article
                key={feature.title}
                className={`${feature.surface} min-h-[210px] rounded-card p-6 sm:p-8`}
              >
                <h3 className="text-h3 font-bold text-navy">{feature.title}</h3>
                <p className="mt-3 max-w-[480px] text-text-muted">{feature.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className={sectionClass} aria-labelledby="how-heading">
        <div className="rounded-panel bg-surface-warm p-6 sm:p-10 lg:p-12">
          <div className="max-w-[700px]">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-primary">
              A clear path
            </p>
            <h2 id="how-heading" className="mt-3 text-h2 font-bold text-navy">
              How participation is intended to work
            </h2>
          </div>
          <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
            {steps.map((step) => (
              <li key={step.number} className="border-t-2 border-primary pt-4">
                <p className="text-sm font-bold text-primary">{step.number}</p>
                <h3 className="mt-2 text-h3 font-bold text-navy">{step.title}</h3>
                <p className="mt-2 text-text-muted">{step.copy}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 rounded-control border border-warning/40 bg-white/70 p-4 text-sm text-warning">
            Identity and geographic verification are not available. The local
            demo is a separate simulation and does not establish eligibility.
          </p>
        </div>
      </section>

      <section
        className="on-primary bg-primary"
        aria-labelledby="location-heading"
      >
        <div className={sectionClass}>
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(280px,.65fr)] md:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-focus">
                Local by design
              </p>
              <h2 id="location-heading" className="mt-3 text-h2 font-bold text-white">
                A community scope should mean something.
              </h2>
              <p className="mt-4 max-w-[720px] text-on-primary-muted">
                The planned participation model is organised around a verified
                Local Government Area. Physical geography stays distinct from
                electoral constituencies and other representation boundaries.
                Selecting an area does not prove residency.
              </p>
            </div>
            <div className="rounded-card bg-white/10 p-6 text-white">
              <p className="font-bold">What the location selection is</p>
              <p className="mt-2 text-sm text-on-primary-muted">
                An unverified account claim that can help explain the intended
                local experience.
              </p>
              <p className="mt-5 font-bold">What it is not</p>
              <p className="mt-2 text-sm text-on-primary-muted">
                Proof of identity, residency or permission to access real
                reports.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="public-offices" className={sectionClass} aria-labelledby="offices-heading">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1fr)]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-primary">
              Know Your Reps
            </p>
            <h2 id="offices-heading" className="mt-3 text-h2 font-bold text-navy">
              Public offices, connected to the right jurisdiction.
            </h2>
            <p className="mt-4 text-text-muted">
              The planned directory will show relevant officeholders only when
              a jurisdiction mapping and source-reviewed record are available.
              No names or incumbent claims are published here.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {offices.map((office, index) => (
              <li
                key={office}
                className={`rounded-card p-5 font-semibold text-navy ${index % 2 === 0 ? "bg-surface-teal" : "bg-surface-lime"
                  }`}
              >
                {office}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-6 max-w-[760px] text-sm text-text-muted">
          Full representation mappings, sources and verification dates belong
          with each published record. State-level information alone cannot
          determine every elected representative.
        </p>
      </section>

      <section id="privacy-and-trust" className="bg-surface-teal" aria-labelledby="privacy-heading">
        <div className={sectionClass}>
          <div className="rounded-panel bg-canvas p-6 sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-primary">
              Trust and privacy
            </p>
            <h2 id="privacy-heading" className="mt-3 text-h2 font-bold text-navy">
              Clear boundaries are part of good civic design.
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <p className="text-text-muted">
                Account authentication, identity eligibility and geographic
                membership are separate. One Naija does not collect or hash
                real NINs, and email confirmation is not identity verification.
              </p>
              <p className="text-text-muted">
                One Naija is not an official government service. Official
                responses must remain distinguishable from reports and
                moderation notices. Privacy and legal review are required
                before production onboarding.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass} aria-labelledby="lifecycle-heading">
        <div className="max-w-[700px]">
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-primary">
            Follow the record
          </p>
          <h2 id="lifecycle-heading" className="mt-3 text-h2 font-bold text-navy">
            A report lifecycle with honest status labels
          </h2>
          <p className="mt-3 text-text-muted">
            Illustrative only. A report may remain unacknowledged, and One
            Naija cannot guarantee a government response.
          </p>
        </div>
        <ol className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {lifecycle.map(([title, copy], index) => (
            <li
              key={title}
              className={`rounded-card p-5 ${index % 2 === 0 ? "bg-surface-lime" : "bg-surface-peach"
                }`}
            >
              <p className="text-sm font-bold text-primary">0{index + 1}</p>
              <h3 className="mt-2 font-bold text-navy">{title}</h3>
              <p className="mt-2 text-sm text-text-muted">{copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="faq" className="bg-surface-muted" aria-labelledby="faq-heading">
        <div className={sectionClass}>
          <div className="max-w-[720px]">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-primary">
              Answers, plainly
            </p>
            <h2 id="faq-heading" className="mt-3 text-h2 font-bold text-navy">
              Frequently asked questions
            </h2>
          </div>
          <div className="mt-6 divide-y divide-border border-y border-border">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group px-2 py-5 sm:px-4">
                <summary className="cursor-pointer rounded-control font-semibold text-navy">
                  {question}
                </summary>
                <p className="mt-3 max-w-[760px] text-text-muted">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={sectionClass} aria-labelledby="closing-heading">
        <div className="on-primary rounded-panel bg-primary p-6 sm:p-10 lg:p-12">
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-focus">
            One Naija
          </p>
          <h2 id="closing-heading" className="mt-3 max-w-[760px] text-h2 font-bold text-white">
            Help make local issues easier to see and follow.
          </h2>
          <p className="mt-3 max-w-[680px] text-on-primary-muted">
            Create an account to explore the local demo. It does not verify
            identity or submit real reports.
          </p>
          <div className="mt-7 flex flex-col gap-3 min-[480px]:flex-row">
            <Link href="/auth/sign-up" className={ctaClass}>
              Create an account
            </Link>
            <Link
              href="/auth/sign-in"
              className={`${secondaryClass} border-white/50 text-white hover:bg-white/10`}
            >
              Sign in
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

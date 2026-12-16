# One Naija — Compact Project Context

## What it is

**One Naija** is a civic reporting and engagement platform intended to connect citizens with community issues and, later, responsible representatives and public institutions. The MVP creates a trusted, LGA-scoped space where verified residents can report local issues, follow their status and participate in constructive local discussion.

It is not a political party product, campaign tool, electioneering platform or unrestricted social network.

## Core proposition

Participation is geographically bounded. A verified citizen belongs to one verified LGA for the MVP. The application resolves that LGA from the authenticated user's protected profile; the browser cannot choose or override the authoritative LGA. The citizen feed and permitted interactions are restricted to that LGA.

Identity verification, geographical membership and representative jurisdiction are separate concepts:

- **Identity verification:** Is the person sufficiently verified through an authorised and lawful method?
- **Geographical membership:** Which LGA is the person verified to belong to?
- **Representative jurisdiction:** Which elected office or institution is responsible for the area or issue?

Do not collapse these into one `lga_id` field or assume that an LGA is the jurisdiction of every elected representative.

## Intended stack

- Next.js App Router and React Server Components.
- TypeScript in strict mode.
- Tailwind CSS, with a small project-owned design-token layer.
- Supabase PostgreSQL, Supabase Auth and Supabase Storage only when file uploads are needed.
- Supabase's supported SSR integration for cookie-based auth.
- SQL migrations and PostgreSQL RLS as the database security boundary.
- Small validation and testing dependencies only when needed.

Supabase Auth is the sole auth provider in the current architecture. Do not add Clerk or another provider without approval.

## MVP user experience

One Naija has two distinct interfaces:

**1. Public website (before login)**

- A complete landing page that explains what One Naija aims to do, the problem it addresses, its MVP features, how it works, the LGA participation model and privacy/trust principles.
- Clear **Create an account** and **Sign in** actions in the header and at useful points on the page.
- Public About, How it works, Privacy, Terms, Help and Contact pages.
- No feed or private citizen data is exposed to visitors.

**2. Authenticated application (after login and eligibility approval)**

- Supabase Auth sign-up/sign-in and account recovery.
- Sign-up creates a Supabase Auth account and requires email confirmation before sign-in. The current `/onboarding/status` page explains that identity/geographic verification and civic access remain unavailable. Account creation alone does not grant verified feed access.
- DEC-024 permits a separate, clearly labelled local-development simulation behind an explicit localhost-only server flag. It may show fictional feed items and browser-local demo reports after confirmed-email sign-in; it does not verify users, change verified profile fields, or enable real reporting.
- Onboarding explains geographical eligibility and uses only an approved verification route. Pending/failed/support-needed users see a clear status page.
- Eligible users enter `/app/feed` by default after sign-in; `/app/dashboard` is a separate overview screen.
- App navigation includes Dashboard, Local feed, My reports and Profile, plus a prominent Report an issue action.
- LGA feed with category filtering and cursor pagination.
- Report submission with title, description and category.
- Report detail page with current status and chronological status history.
- Basic comments/discussion only when moderation and RLS rules are implemented.
- Profile and account controls.
- Minimal moderation workflow for abuse reports and content review.

See `FRONTEND_UX.md` for the route map, page-by-page content, navigation and responsive behaviour.

No client-side map is required for the MVP. No representative portal is required for the first citizen pilot.

## Important blockers and guardrails

1. **NIN is not verified by formatting or hashing.** An 11-digit regex checks shape only. SHA-256 is not proof of identity, and client-side hashing exposes a deterministic identifier. Do not collect, transmit, hash or store a real NIN until the lawful purpose, authorised verification route, provider terms, retention policy and privacy assessment have been approved. Build an adapter boundary and a development-only mock if needed; production must fail closed when verification is unavailable.
2. **Nigeria privacy law:** Design against the Nigeria Data Protection Act 2023 and current NDPC guidance. Obtain qualified Nigerian privacy/legal review, especially because civic content may reveal political opinions and identity/geolocation processing is high impact. Complete a DPIA before production onboarding that triggers one.
3. **Geography:** Physical geography is State → LGA → Ward → Polling Unit. Political representation jurisdictions (federal constituency, senatorial district, state constituency and other institutional boundaries) overlap that hierarchy and must be modelled separately.
4. **LGA-wide report:** `polling_unit_id` is nullable for LGA-wide reports. Do not seed fictional “General LGA” polling units.
5. **Security:** All private data access is checked on the server and by RLS. A user may not update their own verified LGA or verification state.
6. **Scale:** Start with a secure pilot. Do not promise millions of concurrent users, 99.99% availability or sub-100ms global latency without measurement, load testing, operations capacity and an appropriate budget.
7. **Cost:** Free-tier quotas and service availability can change. No paid API, queue, Redis, map service, analytics or verification provider is introduced without approval.

## UX direction

Use OpenStad as a reference for clear civic-participation information architecture, navigation, modular sections, project/issue presentation and accessible interaction patterns. Do not copy its logo, brand assets, exact colours or layouts.

One Naija's interface must be welcoming, trustworthy, mobile-first and easy to navigate. DEC-025 establishes the forest-green and navy palette, yellow CTA/focus treatment, pastel cards, larger rounded sections and a deliberately stacked mobile landing layout:

- Clear page titles and plain language.
- Deep forest-green brand panels, yellow primary CTAs, navy text and focus on light surfaces, readable natural/pastel backgrounds and strong control borders.
- Rounded content surfaces and pill CTAs as documented in `DESIGN.md`; this supersedes the earlier small-radius-only rule.
- No decorative gradients, glass effects, drop shadows, emoji, fake metrics, generic AI copy or unnecessary animation.
- Responsive layouts that work at 360px and up, including a separately composed mobile landing hero and desktop split hero.
- WCAG 2.2 AA as the target; visible keyboard focus, semantic HTML, form labels, good contrast and meaningful status text.
- No maps on the client by default; present location as clear text.

See `DESIGN.md` and `FRONTEND_UX.md` for the precise contract.

## How agents should work

Read root `AGENTS.md` and the relevant `docs/` before coding. Inspect the real repository and versions. Work one vertical slice at a time. Validate every mutation server-side, keep RLS strict, add negative security tests, run actual checks and report exactly what ran. Do not invent implementation status or silently change architecture. Record approved changes in `DECISION_LOG.md`.


## Public officeholders and civic history

The authenticated feed/dashboard must include a compact, sourced directory for the user's verified area: LGA executive, State Assembly member, House of Representatives member, Senator, Governor and Deputy Governor where records are verified. Full officeholder profiles, former officeholders, historical terms, jurisdiction changes and civic education appear on demand in a dedicated detail/history view.

The directory covers relevant public officeholders, not every career civil servant. Every claim needs a source, effective dates/date precision, review status and last-verified date. Data is curated and human-reviewed for the MVP; AI or scraping can prepare drafts only and must not publish unverified names. Distinguish `office did not yet exist`, `institution was suspended`, and `archive record not found`. Never invent a continuous historical list from 1960 where current boundaries/offices did not exist. See `docs/CIVIC_DIRECTORY.md`.

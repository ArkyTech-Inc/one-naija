# Implementation Plan — One Naija

## Delivery approach

Build one secure vertical slice at a time. The order below deliberately puts privacy, geographic integrity and RLS before feature breadth. Do not begin nationwide onboarding until the pilot and identity/legal dependencies are resolved.

## Phase 0 — Decisions and launch prerequisites

**Outcome:** No unresolved foundational assumption is hidden in code.

- Confirm the pilot LGA and the source/version of geographic reference data.
- Confirm who owns and operates One Naija and who is responsible for data protection/security.
- Obtain legal/privacy review of the proposed identity verification and civic-content processing.
- Establish an authorised identity verification route or formally keep production verification disabled.
- Define moderation policy, appeals, support and report visibility.
- Define deletion/retention, breach response, backup and restore expectations.
- Decide whether comments are in the first pilot or a later slice.

**Exit gate:** A documented decision exists for each item. Raw NIN collection is not used as a temporary workaround.

## Phase 1 — Repository foundation and design shell

**Outcome:** A reliable, accessible application skeleton.

- Scaffold the supported stable Next.js App Router, TypeScript and Tailwind setup.
- Configure lint, type-check, test and build scripts.
- Create semantic design tokens and typography/layout primitives.
- Implement the complete public landing page: purpose, feature overview, how it works, trust/privacy explanation, FAQ, footer and clear sign-up/sign-in actions.
- Implement public information pages and the separate sign-up/sign-in/password-recovery screens.
- Create the protected authenticated app shell and route placeholders for Dashboard, Local feed, My reports, Profile and Report an issue. Keep protected data unavailable until auth and eligibility checks are complete.
- Define route transitions: sign-up → email confirmation where enabled → onboarding; eligible sign-in → `/app/feed`; `/app` → `/app/feed`; pending/ineligible users → onboarding/status.
- Add accessibility checks and responsive baseline tests for both public and authenticated shells.
- Configure environment variable validation and `.env.example`.

**Exit gate:** Clean install/build; no committed secrets; core shell passes responsive, keyboard and automated accessibility smoke checks.

## Phase 2 — Supabase foundation and geographic reference model

**Outcome:** A secure database foundation with tested RLS.

- Configure Supabase Auth SSR clients.
- Add SQL migrations for states, LGAs, wards and polling units as required by pilot data.
- Add profiles and identity-verification adapter boundary.
- Add grants, RLS and database constraints with the schema.
- Import reviewed geographic reference data and record its source/version.
- Add local/test identities using synthetic data only.
- Add the complete cross-LGA security test matrix.

**Exit gate:** RLS prevents cross-LGA access and users cannot change their verified location. Production identity verification remains disabled until Phase 0 is satisfied.

## Phase 3 — Citizen reporting vertical slice

**Outcome:** A verified pilot user can submit a report and see it in the correct LGA.

- Implement onboarding states and protected profile resolution.
- Implement LGA feed with bounded cursor pagination.
- Implement report form, server validation, rate limit and transaction-safe write.
- Implement issue detail and status timeline.
- Add the civic directory's logical tables/source references and a reviewed current-officeholder dataset for the pilot LGA.
- Map the pilot LGA to its correct LGA, State Assembly, Federal House, Senatorial and State Executive offices using verified jurisdiction memberships.
- Add the compact `Your representatives` feed/dashboard module and a current office profile view. Do not require the full national historical archive for this pilot slice.
- Implement empty/error/loading/success and unverified/stale-data states.
- Add functional, RLS, directory-provenance, E2E and responsive tests.

**Exit gate:** Report LGA is derived server-side; direct forged cross-LGA writes fail; pilot officeholders are correctly mapped, source-linked and date-stamped; uncertain records are labelled; UI only confirms writes after commit.

## Phase 4 — Moderation and discussion loop

**Outcome:** Abuse and status changes have a controlled, auditable process.

- Add abuse reports and moderator queue.
- Add distinct moderation status and moderation event history.
- Add case status transition function and immutable timeline events.
- Add comments only when comment visibility/moderation policies are ready.
- Add appeal/support handling and audit logs.

**Exit gate:** Moderator actions are permissioned and audited; moderation is distinct from issue resolution; abuse paths are tested.

## Phase 5 — Controlled pilot and operations

**Outcome:** A limited pilot can be operated safely.

- Start with an agreed pilot cohort and limited LGA scope.
- Verify backup/restore, error monitoring, security contacts and incident procedure.
- Measure onboarding, repeat use, response rates, latency and operating costs.
- Review false positives, moderation load and location assignment errors.
- Fix problems before expanding.

**Exit gate:** Pilot owners can operate the service, users understand visibility/privacy, and key product assumptions have evidence.

## Phase 6 — Historical civic record and national directory expansion

The current-officeholder pilot module is already part of Phase 3. Phase 6 expands the directory into a sourced historical/civic-education resource and broadens coverage beyond the pilot.

- Research previous officeholders and terms for the pilot jurisdictions from 1960 onward where records exist.
- Add office/institution existence periods and jurisdiction creation, split, merger, renaming and redelimitation events.
- Add sourced explanations for periods before a state/LGA/constituency existed and periods when elected institutions were suspended or replaced.
- Expand to more LGAs and states only as verified mappings and officeholder records become available.
- Build admin review tools for source conflicts, stale records and user-submitted corrections.
- Add tests for partial archives, year-only date precision, missing sources, conflicting claims, appointed/acting terms, boundary changes and office non-existence/suspension periods.
- Publish only reviewed records; label gaps honestly. Do not promise exhaustive national coverage while source coverage remains partial.

**Exit gate:** The history view accurately distinguishes verified terms, institutional changes and archive gaps; source coverage and unresolved conflicts are visible; the feed remains lightweight.

## Phase 7 — Expansion and institutional participation

Only after the pilot demonstrates usefulness:

- Add ward/polling-unit verification and reporting where a reliable source exists.
- Add political/institutional jurisdiction mapping.
- Add representative and public institution accounts with verified office/term records and public response permissions.
- Add formal response commitments and status reporting.
- Add notifications, durable background workers and advanced analytics where justified.
- Benchmark capacity and price a production architecture before a large-scale launch.

## Scope control

An agent must not expand to national historical-archive coverage while Phase 2 security or Phase 3 reporting and the pilot current-officeholder directory are incomplete. New scope requires an explicit decision and acceptance criteria.

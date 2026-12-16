# Implementation Plan — One Naija

## Delivery approach

Build one secure vertical slice at a time. The order below deliberately puts privacy, geographic integrity and RLS before feature breadth. Do not begin nationwide onboarding until the pilot and identity/legal dependencies are resolved.

## Phase 0 — Geography source validation and migration planning

**Outcome:** Validate the geography foundation and prepare a reviewed migration plan without implementing authentication, identity verification, or reporting.

- **Current status:** Structural validation passes for 37 jurisdictions and 774 local areas. The xosasx candidate's upstream lineage/licensing is unresolved. The temikeezy repository is comparison-only and has not been imported. No authoritative source or complete row-level crosswalk is established. DEC-019 approves a local/test-only geography implementation and current-snapshot memberships; production data and deployment gates remain open.
- Run `npm run validate:geography` against the current 37 jurisdiction and 774 local-area records. Treat this as structural validation, not proof that the community source is authoritative.
- Confirm the source, licence, version and provenance; assess whether it is suitable as the pilot reference source.
- Finalize administrative-area types and parent/child relationships. Keep State LGA as the initial participation boundary; record FCT Area Council participation as a separate decision.
- Verify complete, unique, stable `source_key` mappings while preserving existing catalogue IDs, names, types, parent relationships and provider contracts. The validator pins both the ID-set and full-record digests; evidence-backed corrections require an explicit baseline review.
- Review the proposed SQL schema, constraints, grants and RLS policies; prepare the migration plan for human review.

**Exit gate:** Structural data counts/relationships and stable IDs validate. Source authority, licensing and provenance, the upstream snapshot and full crosswalk remain mandatory before production seeding. The separate DEC-019 local/test schema approval is recorded; no source or legal clearance is implied. Do not introduce application authentication, identity verification, report data, or reporting functionality here.

## Phase 1 — Repository foundation and design shell

**Outcome:** A reliable, accessible application skeleton.

- Scaffold the supported stable Next.js App Router, TypeScript and Tailwind setup.
- Configure lint, type-check, test and build scripts.
- Create semantic design tokens and typography/layout primitives.
- Implement the complete public landing page: purpose, feature overview, how it works, trust/privacy explanation, FAQ, footer and clear sign-up/sign-in actions.
- Implement public information pages and the separate sign-up/sign-in/password-recovery screens.
- Create the protected authenticated app shell and route placeholders for Dashboard, Local feed, My reports, Profile and Report an issue. Keep protected data unavailable until auth and eligibility checks are complete.
- Define route transitions: sign-up → required email confirmation → `/onboarding/status`; `/app` → `/app/feed`; pending/ineligible users → onboarding/status. Eligible sign-in may default to `/app/feed` only after a future approved eligibility process.
- Add accessibility checks and responsive baseline tests for both public and authenticated shells.
- Configure environment variable validation and `.env.example`.

**Exit gate:** Clean install/build; no committed secrets; core shell passes responsive, keyboard and automated accessibility smoke checks.

## Phase 2 — Supabase foundation and geographic reference model

**Outcome:** A local/test-only, read-only geography backend that preserves the current catalog contract.

- **Implementation status:** Migration, catalog generator/seed, server-only Supabase provider, Next.js Route Handlers, pgTAP tests and PostgREST authorization test are present. Local database/API execution is pending a Docker-compatible runtime.
- The source and legal gates remain unresolved; DEC-019 permits the checked-in catalog only in local/test databases. Do not use it as an approved production source.
- Use a current-snapshot membership table (one parent per child); do not fabricate effective dates, Ward rows or Polling Unit rows.
- Preserve `getStates()` and `getLgasByStateId()` and all 811 existing application IDs.
- Expose active reference reads only; deny ordinary anonymous/authenticated-client writes and protect provenance tables from client access.

**Exit gate:** A clean migration/seed and repeat seed pass; current IDs/types/relationships validate; SQL integrity and anonymous/authenticated PostgREST tests pass. The later Auth/profile slice is tracked under Phase 3. No identity data, verification workflow or report data is included in the geography migration.

## Phase 3 — Auth, eligibility and citizen reporting

**Outcome:** Establish confirmed-email account access and a protected own-profile/status boundary first. Add verification and reporting only after their separate legal, privacy and schema gates are approved.

- **Auth/profile implementation status:** Supabase SSR, required-confirmation sign-up/sign-in, callback exchange, profile DAL, one latest-only declared-area claim, own-profile/status views, and fail-closed civic-route guards are implemented in code. The new migration and local PostgREST/pgTAP tests have not yet been executed.
- **Local demo exception (DEC-024):** A development-only, localhost-gated simulation may provide fictional feed/report UI after confirmed-email sign-in. It must keep all demo report data in browser local storage and leave verified profile fields and DEC-018 production eligibility unchanged. Source-reviewed State executive data is required before displaying real officeholder names.
- Apply and test `20261215120000_auth_profiles.sql` in the non-production sandbox. Configure Supabase to require email confirmation and allow only the fixed `/auth/callback` redirect. Reconcile manually applied geography SQL with remote migration history before using `supabase db push`.
- Keep `profiles.user_id` as both PK and Auth FK. Persist only the latest unverified claim in `declared_geography_claims`; it never authorizes a feed, report or directory result.
- Keep owner access to profile and status only. The profile does not expose client-write access to verified geography or roles.
- Implement identity and geographic verification as separate workflows only after their approval gates are satisfied. If no approved route exists, keep eligibility unavailable and protected data inaccessible.
- Do not collect or hash NIN; no identity verification route, account eligibility grant, civic feed or reporting write is implemented by this slice.
- Enforce DEC-018: active authenticated account, approved identity verification, approved geographic verification, non-null server-assigned verified LGA, and no suspension or other access restriction. No anonymous reporting; declared geography and client flags never establish eligibility.
- Keep identity and geographic verification independent; neither alone unlocks the feed or reporting. FCT Area Council participation remains excluded until a separate decision.
- Implement the authorized-area feed with bounded cursor pagination.
- Implement report form, server validation, rate limit and transaction-safe write; derive author and scope on the server.
- Implement issue detail and status timeline.
- Implement empty/error/loading/success and unverified/stale-data states.
- Add functional, RLS, E2E and responsive tests, including forged-field and cross-area denial cases.

**Auth/profile sub-slice exit gate:** Migration, trigger, owner RLS/API tests and protected-field denial tests pass in the sandbox; confirmed-email signup and callback work; authenticated users can read/update only their own unverified claim; civic routes remain closed.

**Reporting exit gate:** Only DEC-018 eligible citizens can read the permitted local feed or submit formal reports; pending, failed, missing, suspended, forged, and cross-area cases fail at both DAL and RLS; identity/legal gates are satisfied before real onboarding; UI confirms writes only after commit.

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

## Phase 6 — Historical civic record and national directory

- Build the directory data model and review workflow as a separate slice; do not block the first reporting vertical slice on national directory completeness.
- Add a sourced current-officeholder summary only for jurisdictions whose mappings and incumbents have been reviewed.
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

An agent must not expand to national historical-archive coverage while Phase 2 geography integrity or Phase 3 reporting security is incomplete. New scope requires an explicit decision and acceptance criteria.

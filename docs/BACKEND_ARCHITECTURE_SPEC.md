# One Naija — Backend Architecture Specification

**Version:** 1.0  
**Date:** 14 December 2026  
**Status:** Approved architectural direction; proposed database details and launch gates remain subject to human approval.

This specification records both the approved target architecture and the bounded Milestone 1 geography implementation. Geography code and a forward migration are now present for local/test use; this is not evidence that the local database or API tests have passed, and it does not authorize production seeding, application authentication, identity verification, or reporting.

## Status key

- **Existing implementation:** Present in the repository today.
- **Approved direction:** Explicitly authorized as an architectural principle for this specification.
- **Proposed design:** A concrete implementation recommendation that still needs schema/migration review.
- **Milestone 1 implementation:** Local/test-only geography code and SQL authorized by DEC-019; runtime database/API validation is still required.
- **Human approval gate:** A product, legal, privacy, source, operational, or policy decision that must be resolved before the dependent work ships.

The application still has no Supabase Auth integration, profiles, identity/geographic verification, reporting, or protected-citizen DAL. Milestone 1 adds a local Supabase CLI project, four reference/provenance tables, a read-only server-side geography provider and API routes, and seed/API/SQL test scripts. The source-rights and authoritative-data gates remain open; the seed is restricted to local/test environments. See [README.md](../README.md), [package.json](../package.json), [scripts/validate-geography.mjs](../scripts/validate-geography.mjs), and [DECISION_LOG.md](DECISION_LOG.md).

## 1. System architecture and technology responsibilities

### Approved direction

- **Web:** Next.js App Router with React Server Components by default; Client Components only for browser interaction.
- **Authentication:** Supabase Auth is the sole intended identity provider.
- **Database:** Supabase PostgreSQL, with reviewed SQL migrations as the schema source of truth.
- **Authorization:** A server-only Data Access Layer (DAL), PostgreSQL constraints/grants, and operation-specific RLS policies. None substitutes for the others.
- **Identity and location:** Identity verification, geographic verification, and account eligibility are distinct decisions.
- **Geography:** One typed administrative-area model accommodates States, LGAs, FCT Area Councils, Wards, and Polling Units. Political representation jurisdictions remain separate.
- **Privacy:** Do not collect, store, or hash NIN. Production verification remains disabled until its legal, provider, and privacy gates are met.

### Proposed request architecture

```text
Browser (untrusted)
  | HTTPS; Supabase Auth session in supported secure cookies
  v
Next.js App Router
  |-- Public pages: public information only
  |-- Auth/onboarding pages: account and verification workflow
  |-- Protected app: server-rendered, authorized data
  |-- Server Actions / Route Handlers: validated public entry points
  |-- Server-only DAL: identity, eligibility, scope, query and mutation rules
  v
Supabase Auth + PostgreSQL
  |-- Auth identity; profiles and verification state
  |-- Administrative geography and source mappings
  |-- Reports, events, moderation, and (later) civic directory
  |-- Constraints, narrow grants, RLS, indexes, audited functions
```

| Component | Responsibility and boundary |
|---|---|
| Browser/client components | Collect user-authored content and display permitted DTOs. Never supply trusted author IDs, roles, verification status, or authorization geography. |
| `proxy.ts` (when implemented) | Optional session refresh and navigation routing under the installed Next.js convention. It is not an authorization boundary. Do not add deprecated `middleware.ts`. |
| Server Components | Call the DAL for protected reads; do not query private data using client-supplied scope. |
| Server Actions / Route Handlers | Publicly callable endpoints. Authenticate, authorize, validate, rate-limit, execute, and return safe responses on every invocation. |
| DAL | Server-only application boundary. Resolves the actor and eligibility from trusted server/database state; applies domain rules; returns small typed DTOs. |
| PostgreSQL | Final data-integrity and row-access boundary for exposed data. Enforce constraints, grants, RLS, and atomic database operations. |
| Supabase Auth | Account identity and session lifecycle only. An authenticated account is not automatically a verified or eligible citizen. |

The project uses Next.js 16.5.1, React 19.3.1, TypeScript 5, and Tailwind 4.3.3. Milestone 1 adds `@supabase/supabase-js` for server-only public reference reads and the project-scoped Supabase CLI. No Supabase SSR/Auth client is configured. Re-check official documentation and installed versions before adding later integrations.

## 2. Administrative geography data model

### Approved direction

Use one `administrative_areas` entity with an explicit type. Keep the existing catalogue identifiers stable through `source_key` mappings. Keep administrative geography separate from political constituencies and representation jurisdictions.

The current local catalogue has 37 top-level jurisdictions (36 States plus FCT) and 774 local-area records (768 State LGAs plus six FCT Area Councils). In a single database table, those known records total 811 rows before any Ward or Polling Unit records. The local catalogue does **not** currently contain Wards or Polling Units.

Preserve the current provider method `getLgasByStateId(stateId)` and existing catalogue IDs. Its result already uses the generic `AdministrativeAreaOption` type; `LgaOption` is a compatibility alias. Do not rename the provider API or regenerate IDs as part of the backend migration.

### Proposed entities

| Entity | Purpose, important fields, keys and relationships | Constraints and access |
|---|---|---|
| `administrative_areas` | Implemented. `id UUID` PK; unique non-null `source_key`; `name`; enum `area_type`; optional `catalogue_code`; `is_active`; `created_at`. `(id, area_type)` is unique for type-qualified membership FKs. | Type check through enum; non-empty source key/name; unique `(area_type, catalogue_code)`. RLS enabled. `anon` and `authenticated` get column-limited SELECT for active rows only; no client writes. |
| `administrative_area_memberships` | Implemented current-snapshot parent/child relation. UUID PK; parent/child UUID and explicit type; `source_id` FK; `source_version`; `created_at`. No validity dates are populated or inferred. | Composite FKs ensure stored types match referenced rows. Allowed edges are State→LGA, FCT→Area Council, LGA/Area Council→Ward, Ward→Polling Unit. Unique child ID permits at most one parent; check constraints reject invalid edges and self-parentage. RLS enabled; active parent/child SELECT only; no client writes. |
| `reference_data_sources` | Implemented registry with UUID PK; stable `source_key`; publisher/title; nullable URL, dataset version and licence; `provenance_status`; notes and `created_at`. | The seeded row identifies the One Naija application snapshot, leaves URL/licence unset and marks lineage unresolved. RLS enabled with no `anon`/`authenticated` grants or policies. |
| `administrative_area_sources` | Implemented provenance join with UUID PK; `area_id` and `source_id` FKs; nullable `source_record_key` and version; relationship, notes and `created_at`. | Unique area/source/relationship prevents duplicate assertion. The seed has no claimed upstream row keys. RLS enabled with no `anon`/`authenticated` grants or policies. |

The two root types have no parent. A local area must not be represented by a fake “General LGA” or Polling Unit. The chosen current-snapshot model has no historical validity dates; it forbids contradictory parentage by allowing only one membership per child. Effective dating, official source-code policy, and historical boundary changes require a separately reviewed forward migration. Do not invent dates.

For membership/eligibility, the proposed profile fields are nullable `verified_area_id` and its type, with an `area_verified_at` timestamp. A composite FK to `(administrative_areas.id, area_type)` prevents a profile from referring to a Ward or Polling Unit. The initial participation type is State LGA only; FCT Area Council participation and any later area types require a separate decision. Both fields remain null until an approved process establishes them.

### Existing-to-database mapping

Map every existing state and local-area ID to `administrative_areas.source_key`; keep database UUIDs internal. For example, the current `ng-lagos-...` and `ng-federal-capital-territory-...` IDs remain source keys. Seeds must fail on missing, duplicate, or changed keys rather than silently create a replacement ID. The current 37/774 validation is structural validation of the local catalogue, not authority to certify official geography.

### Milestone 0 validation and migration-readiness review

**Status: structural validation complete; production-source gates remain unresolved.** `npm run validate:geography` checks 37 jurisdictions and 774 local areas (768 LGAs and six FCT Area Councils), unique identifiers/names, the FCT council-name set, parent/type relationships, a pinned SHA-256 digest of all 811 existing application IDs, and a full-record digest for names/types/catalogue codes/parent mappings. These application-local fingerprints are not an upstream crosswalk and do not prove government authority, source licensing, or row-for-row correspondence to an upstream dataset.

The candidate xosasx repository and commit are recorded in [REFERENCE_SOURCES.md](REFERENCE_SOURCES.md). Its README acknowledges the dr5hn dataset, which declares ODbL-1.0; the provenance and rights applicable to the local derivative remain unresolved. The temikeezy repository declares MIT, but its README provides no upstream provenance and its pinned data has visible spelling/abbreviation issues, including the FCT entry `Municipal`; it is not suitable for direct import without source-backed correction. The local application revision is not a pinned upstream snapshot, and the catalog contains no complete upstream record-key crosswalk. An official FCTA page lists 2020 financial-statement reports for six Area Councils (Kwali, Gwagwalada, Kuje, Abaji, AMAC and Bwari); this supports the six-council classification but does not expand AMAC or confirm the candidate `Abuja`/`Municipal` mapping. No authoritative source has confirmed all 774 records. These are blocking gates for a production seed, not grounds to silently change the catalog or licence notice.

DEC-019 authorizes a local/test-only implementation despite the unresolved source-rights gate. The forward migration is [20261214120000_geography_foundation.sql](../supabase/migrations/20261214120000_geography_foundation.sql); it creates only the four approved geography/provenance entities, enables RLS on each, revokes ordinary client grants, grants column-limited active reference reads for the area and membership tables, and gives no client access to provenance tables. The seed is [seed.sql](../supabase/seed.sql), generated from the existing typed catalog after the ID fingerprint validator passes. It asserts exact source-key/name/type/code mappings, 811 total areas, 774 memberships, and provenance completeness. It records the local application catalog only; no upstream crosswalk, license, or authority claim is asserted.

The API provider uses the existing `GeographyProvider` contract. Client code calls Next.js Route Handlers; server-only code queries Supabase with the publishable key and falls back to the local catalogue only when both Supabase environment variables are absent. Partial configuration and database errors return explicit failures, not local success-shaped data. No service-role key is used. See [README.md](../README.md) for local-only setup and test commands.

**Production gates remain open:** select or approve a source with resolved terms; verify authoritative names and the FCT mapping; produce a complete source-record crosswalk; and obtain qualified licensing review. DEC-019 does not clear these gates. Do not deploy the seed to a shared or production database.

**Execution status:** Migration, seed, database integrity tests, and PostgREST authorization tests are implemented. Their execution requires a local Docker-compatible container runtime; the current development environment did not provide Docker, so no successful local database/API result is claimed.

## 3. Political jurisdiction data model

Representation boundaries overlap physical geography and must never be inferred from matching names or a single-parent administrative tree.

| Entity | Purpose, important fields, keys and relationships | Constraints and access |
|---|---|---|
| `political_jurisdictions` | Stable representation/institution jurisdiction. UUID PK; `jurisdiction_type`; name; official code and active dates. | Constrain jurisdiction types to reviewed values (for example, State Constituency, Federal Constituency, Senatorial District, or another approved office jurisdiction). Do not store physical geography here; relate through `jurisdiction_area_memberships`. Public read of approved records; curation writes only; RLS if exposed. |
| `jurisdiction_area_memberships` | Many-to-many, effective-dated mapping between a political jurisdiction and one or more `administrative_areas`. UUID/composite PK; jurisdiction FK; area FK/type; membership level; `valid_from/to`; source FK. | Require valid source and dates/precision; allow many-to-many where documented; no name-based inference. Published mappings may be read publicly; writes are steward-only; RLS if exposed. |

A current LGA or FCT Area Council is resolved through reviewed, time-valid mappings to relevant offices. The server resolves the authenticated person’s verified area; the browser cannot select a different geography to change representative results.

The full public-officeholder domain is proposed for a later directory slice, not required to unlock the first reporting vertical slice:

| Entity | Purpose, important fields, keys and relationships | Constraints and access |
|---|---|---|
| `public_people` | Public identity only. UUID PK; public name and minimal sourced biography; publication state. | No private citizen profile data or unverified personal contact details. Public access only through published projections; steward-only writes; RLS if exposed. |
| `public_offices` | Stable office definitions. UUID PK; office type/title; allowed jurisdiction type; institution metadata. | Controlled values; no person or term embedded in a hard-coded UI list. Public read of published definitions; steward-only writes; RLS if exposed. |
| `office_terms` | Person-to-office assignment. UUID PK; person FK; office FK; jurisdiction FK; start/end dates and date precision; appointment/status type; review/publication state; `last_verified_at`, `review_due_at`. | Require review and source links before publication. Do not use a manually asserted `is_current` flag as the sole currentness rule. Public sees published rows only; steward-only writes; RLS if exposed. |
| `civic_sources` | Evidence registry. UUID PK; publisher, title, canonical URL, source type, publication/effective/access dates, archive reference, and reviewed status. | Preserve source limitations and support/contradiction relationships. Public access to sources supporting published claims; steward-only writes; RLS if exposed. |
| `office_term_sources` | Evidence join between a term and a source. Composite/UUID PK; term FK; source FK; evidence relation and excerpt/page/section. | Published terms require one or more reviewed links. Public read only for published records; steward-only writes; RLS if exposed. |
| `institutional_periods` | Time-bounded existence/suspension/transition of an office or institution. UUID PK; office/jurisdiction FK; period type; dates/precision; source FK(s). | Distinguish not-yet-created, suspended, abolished, and archive gap. Public read of published records; steward-only writes; RLS if exposed. |
| `jurisdiction_events` | Sourced creation, abolition, rename, split, merger, or redelimitation events. UUID PK; affected jurisdiction FKs; predecessor/successor relations; dates/precision; source FK(s). | Preserve history; do not imply predecessor equivalence without evidence. Published read; steward-only writes; RLS if exposed. |

Directory publication, review statuses, freshness thresholds, and source evidence follow [CIVIC_DIRECTORY.md](CIVIC_DIRECTORY.md). Draft/reviewer-only fields must not be exposed merely because RLS filters rows; use a minimal published projection.

## 4. Authentication and account lifecycle

### Approved direction

Supabase Auth is the only intended authentication provider. Auth proves an account session; it does not itself prove identity eligibility, geographic membership, or permission to participate.

### Proposed lifecycle

1. A visitor can read public information and intended public reference data.
2. Sign-up creates a Supabase Auth account. Email confirmation follows the approved project configuration; the exact requirement remains unresolved. Do not create an eligible profile solely because account creation succeeded.
3. An authenticated but unverified person may view onboarding and submit only the approved verification request. If no lawful verification route is ready, keep the flow clearly pending/disabled; do not collect NIN.
4. Identity verification and geographic verification each reach their own reviewed state. Neither can be inferred from the other or from the registration selection.
5. The DAL derives account eligibility from an active Auth account, required confirmation, approved identity state, approved geographic assignment, and absence of an account/role suspension. The final state set and whether eligibility is persisted or computed require approval.
6. Only eligible citizens reach private feed/report actions. Eligible sign-in defaults to `/app/feed`; `/app/dashboard` is distinct; `/app` redirects to `/app/feed`.
7. Sign-out, deletion requests, suspension, account recovery, and verification corrections must not bypass the same authorization checks.

Use the supported cookie-based Supabase SSR integration for the installed Next.js version. Verify claims/user identity server-side using the current official guide; do not trust unvalidated session data for authorization. `proxy.ts` may refresh/route but cannot grant access. Every protected read and mutation is checked in the DAL and independently by RLS.

**Proposed entity — `profiles`:**

- **Purpose:** Store the minimum application profile associated with a Supabase Auth account; Auth remains the identity/session source.
- **Keys/fields:** `user_id UUID` PK/FK to `auth.users.id`; optional minimal display fields; nullable `verified_area_id`, `verified_area_type`, and `area_verified_at`; creation/update timestamps.
- **Constraints/relationships:** One profile per Auth user. The verified-area ID/type pair is either both null or both set and must reference a matching administrative-area ID/type. No client-set account eligibility, identity status, role, or verified-area authority.
- **Access/RLS:** Owner reads a safe own-profile projection and may update explicitly allowed display fields only. Trusted onboarding/verification workflow creates the row and changes protected fields. RLS restricts rows to the owner or explicitly authorized support workflow; column grants prevent owner mutation of security-sensitive fields.

## 5. Identity verification architecture

**Approved constraint:** Do not collect, store, transmit, or hash NIN. Do not simulate production verification.

**Proposed entity — `identity_verifications`:**

- **Purpose:** Record the minimum result of an approved identity assertion, separate from geographic assignment.
- **Keys/fields:** UUID PK; `user_id` FK to `profiles.user_id`; provider code; provider transaction/reference; status; request/completion/verification timestamps; minimal decision metadata; audit timestamps.
- **Constraints:** Provider and status values controlled; one attempt must not overwrite prior decisions; no raw NIN, image, full provider payload, deterministic NIN digest, or unnecessary identity attributes.
- **Relationships:** One user may have multiple attempts; a successful identity record does not set a geographic assignment by itself.
- **Access/RLS:** No direct user write. Provider callback or trusted server workflow writes. Return only a safe status DTO to the owner; do not expose provider details. RLS must prevent cross-user reads and direct client writes if exposed; otherwise keep the table unavailable through client API grants.

The provider, legal basis, permitted assertion, retention, location mapping, dispute/appeal process, and organization authority are unresolved. Missing production provider configuration must fail closed. A development mock, if later approved, must use synthetic fixtures and be impossible to enable in production.

## 6. Geographic verification architecture

**Proposed entity — `geographic_verification_requests`:**

- **Purpose:** Capture a geographic claim and the review/verification process without treating the claim as authoritative.
- **Keys/fields:** UUID PK; `user_id` FK; required `declared_area_id` FK plus area type; request status; submitted/decided timestamps; reviewer actor; minimal outcome/reason code; provenance/evidence reference where approved.
- **Constraints:** Claimed area type must be an allowed local participation type. The declaration is untrusted. Status transitions and reviewer authority are constrained. Do not store excessive supporting evidence or raw identity materials.
- **Relationships:** One person may have multiple requests/attempts; a successful request may authorize a trusted update to the profile’s nullable `verified_area_id`, `verified_area_type`, and `area_verified_at`.
- **Access/RLS:** Owner may create a request and read a safe own-request projection; owner cannot change its status, reviewer, or verified result. Authorized verifiers may review only assigned work. Cross-user access is denied. RLS is required for exposed rows; sensitive evidence fields should not be exposed through a broad table grant.

Treat `declared_area_id` as an untrusted claim, never as the scope for feed reads, report creation, directory resolution, or RLS. Recommended storage is on a verification request rather than as an editable “verified” profile field. Whether to persist the claim, how long to retain it, and which evidence is lawful are human approval gates.

`profiles.verified_area_id` remains nullable until an approved verification process establishes it. Only a trusted server/database operation may change it. A browser choice, provider response not verified server-side, or successful identity check alone cannot set it.

## 7. Account eligibility and authorization matrix

Account eligibility is a server-derived decision, not a browser field or a single identity-provider result. Under DEC-018, formal reporting and the permitted local feed require an active authenticated account, approved identity verification through an authorized process, approved geographic verification, a non-null server-assigned verified LGA, and no suspension or other access restriction. State LGAs are the initial participation boundary; FCT Area Council participation needs a separate decision. Identity and geographic verification are independent and neither alone grants access. Anonymous reporting is prohibited. Whether to persist eligibility and the exact status vocabulary remain unresolved.

| Account state | Allowed access | Must deny |
|---|---|---|
| Anonymous visitor | Public pages and intended public reference data | Profile, onboarding, private feed, and formal reports |
| Authenticated, neither verification approved | Own profile and approved onboarding/status | Private feed and formal reports |
| Identity approved, geography pending | Own profile and verification status | Private feed and formal reports |
| Geography approved, identity pending | Own profile and verification status | Private feed and formal reports |
| Both verifications approved, but verified LGA missing | Own profile and status/support flow | Private feed and formal reports |
| Active account, both verifications approved, verified LGA assigned | Eligible local feed and formal reports, subject to report-level policy | Other LGAs, FCT Area Councils until separately approved, forged scope, and unauthorized operations |
| Suspended or otherwise restricted | Only account/status/support access permitted by the suspension policy | Private feed and formal reports |

| Operation | Who may perform it and required states | Geographic restriction | Denials |
|---|---|---|---|
| Read public product pages and public active geography | Anonymous or authenticated visitor | None | Deny inactive/private reference rows and all private citizen data. |
| Create account / sign in / recover account | Visitor using Supabase Auth | None | Apply provider limits and safe generic errors; no eligibility is granted by authentication. |
| Read own basic profile/status | Authenticated owner | Own `user_id` only | Deny anonymous, guessed/other user IDs, and unauthorized sensitive verification fields. |
| Edit safe profile fields | Authenticated owner with active account | Own row only; no verified-area scope changes | Deny protected area, role, verification, eligibility, timestamps, or audit-field changes. |
| Submit/read own geographic request | Authenticated account; request workflow open | Declared area may be submitted as a claim only | Deny status/decision forgery, other-user reads, unsupported area type, malformed payload, and rate-limited attempts. |
| Read private local feed | Active verified citizen meeting DEC-018 | Exactly the server-resolved verified LGA; only visible/published rows | Deny anonymous, pending, failed, suspended, missing-area, forged-area, and cross-area access without existence leakage. |
| Create a formal report | Active verified citizen meeting every DEC-018 condition | Server sets scope from the verified LGA; optional finer location must be a validated descendant and feature-enabled | Deny anonymous reporting, forged author/scope/status, another area, invalid hierarchy, rate limit, or any non-eligible state. |
| Read a report | Eligible citizen within report visibility policy | Same resolved area unless a separately approved public policy applies | Deny guessed IDs outside scope; return safe not-found/forbidden behavior. |
| Add a comment | Eligible citizen; comments enabled and report visible | Must match parent report’s authorized area | Deny cross-area, hidden/removed parent, suspended account, or disabled feature. |
| Transition case status | Authorized workflow actor/function | Within assigned report/jurisdiction | Citizens cannot resolve or rewrite history; invalid transitions denied. |
| Moderate content | Authenticated moderator with explicit active scoped role | Assigned report/area only | Deny self-asserted roles, out-of-scope work, unreasoned/unlogged actions, and ordinary citizen writes. |
| Manage reference data/roles | Explicitly authorized administrator/steward through controlled workflow | Scope per grant; global operations explicitly assigned | Deny user self-grant, direct public writes, and unaudited privilege changes. |
| Read public directory | Publicly published records only; app exposure may still require eligible account | Resolve from trusted, time-valid geographic/jurisdiction mappings | Deny draft/reviewer fields, unverified claims as incumbents, and client-selected personalized scope. |

The status names and exact account transitions must be harmonized before implementation. Existing documents differ (`pending`, `verified`, `failed`, `suspended` versus `not_started`, `pending`, `verified`, `failed`, `needs_support`). Do not treat `suspended` as equivalent to a failed verification without an explicit decision.

## 8. Citizen reporting data model

The following entities are proposed. A report’s author and scope come from the authenticated server-resolved profile, never from browser authority fields.

| Entity | Purpose, important fields, keys and relationships | Constraints and access |
|---|---|---|
| `engagements` | Report record. UUID PK; nullable `author_id` FK for later deliberate anonymization; `scope_area_id` and `scope_area_type` composite FK; nullable `polling_unit_id` constrained to a Polling Unit; title, description, category, case status, moderation status, created/updated timestamps. | On insert, server assigns author and scope from the eligible profile. Initial scope must equal the verified local participation area. Optional Polling Unit must descend from that area through Ward and validated geography membership. A whole-area report has `polling_unit_id = NULL`; never create a fake general unit. Enforce allowed categories, lengths, states, and scope relationships. RLS filters reads by eligibility, resolved area, and publication/moderation state. |
| `engagement_comments` | Optional discussion. UUID PK; `engagement_id` FK; `author_id` FK; body, moderation state, timestamps. | Parent engagement must exist and be visible to the caller. Same-area check; content bounds; no status authority. Feature remains off until moderation policy and RLS tests are approved. RLS mirrors parent visibility and rejects cross-area writes. |
| `engagement_events` | Append-only case/status timeline. UUID PK; engagement FK; nullable actor FK plus actor type/role snapshot; event type; previous/new state; reason/evidence reference; timestamp. | Insert only through an authorized transition/database function in the same transaction as the state change. No ordinary update/delete. RLS permits authorized same-area reads; actor/role must be server-derived. |

The existing canonical case and moderation status lists remain subject to an approved transition matrix. The backend must keep case progress separate from moderation visibility. The exact `scope_area_id` schema, support for Polling Unit targeting, report visibility, anonymity, and comments are implementation approval gates.

## 9. Moderation and audit architecture

| Entity | Purpose, important fields, keys and relationships | Constraints and access |
|---|---|---|
| `moderation_reports` | User flag against one engagement or comment. UUID PK; nullable `engagement_id` and `comment_id` FKs; `reporter_id` FK; reason; created time; queue state. | Require exactly one target FK. Reporter can create/read own safe status; cannot decide it. Prevent invalid/self-target cases if policy requires; rate-limit. RLS restricts reporter and scoped moderator access. |
| `moderation_events` | Immutable moderator decisions. UUID PK; `moderation_report_id` FK; actor FK; action; reason; timestamp; appeal reference. | Append-only; actor requires scoped moderator authority; not a case-status event. User-facing views must not reveal private reviewer notes. RLS limits queue and event reads/writes. |
| `user_role_assignments` | Explicit privileged role grants. UUID PK; `user_id` FK; role; optional `scope_area_id` FK; `granted_by` FK; grant/revoke timestamps and reason. | No user self-grant. Grant/revoke through a restricted, audited operation. RLS permits only authorized role managers to read/change assignments; prevent role escalation and stale scope. |
| `privileged_audit_events` (proposed) | Security-sensitive role, verification, moderation, and administrative actions. UUID PK; nullable actor FK plus actor type; action/resource identifiers; timestamp; correlation ID; redacted context. | Append-only; no secrets, raw NIN, full provider payload, or unnecessary report text. Insert through trusted operations; read restricted to authorized audit personnel; RLS/privileges deny ordinary users. Final retention and event scope require approval. |

Keep immutable business events transactionally aligned with the state they describe. Operational logs complement—not replace—database event history and must be redacted and access-controlled. An outbox/worker is not an MVP requirement; add only after a measured durable async need and approval.

## 10. Supabase RLS policy design

Enable RLS on every user-accessible table exposed through Supabase APIs. Use operation-specific policies and narrow SQL grants. RLS is mandatory even when the DAL checks access.

| Table/entity | SELECT | INSERT | UPDATE | DELETE |
|---|---|---|---|---|
| `administrative_areas`, current memberships, public source metadata | Public active reference rows as explicitly intended | None for ordinary clients | None for ordinary clients | None for ordinary clients |
| `profiles` | Own row only; safe columns/projection | Trusted onboarding/profile creation path | Explicit safe columns only | Account deletion workflow only |
| `identity_verifications` | No broad direct table access; safe status via narrow projection/DAL | Trusted provider/server workflow only | Trusted workflow only | Retention/deletion workflow only |
| `geographic_verification_requests` | Owner-safe projection and assigned reviewers | Authenticated owner request, validated/rate-limited | Reviewer workflow only; owner cannot alter decisions | Retention workflow only |
| `user_role_assignments` | Authorized role managers only | Authorized grant workflow only | Authorized revoke/change workflow only | No ordinary delete; preserve grant history |
| `engagements` | Eligible users whose resolved area matches and row is visible | Eligible user; author/scope derived and checked | Narrow permitted edits; never change author/scope; transitions via controlled workflow | Normally no citizen delete |
| `engagement_comments` | Permitted readers of parent engagement | Eligible user matching parent scope | Narrow edit policy if approved | Moderation/retention workflow |
| `engagement_events` | Same permitted audience as parent | Transition function/workflow only | None | None |
| `moderation_reports`, `moderation_events` | Reporter’s safe status; assigned moderators; audit role as needed | Reporter may submit; moderator event only via authorized workflow | Workflow-specific fields only | Restricted retention |
| Political directory tables | Published rows only, if exposed | Data-steward workflow only | Data-steward review/publish workflow only | Restricted versioned correction/retention |
| `privileged_audit_events` | Authorized audit readers only | Trusted operations only | None | Retention process only |

RLS predicates must resolve `auth.uid()` and the user’s current eligibility/verified area from trusted database records. Never use a request parameter, user-editable metadata, `declared_area_id`, or an unverified JWT custom claim as geographic authorization. For complex checks, use narrowly granted database functions with fixed `search_path`, explicit actor checks, and tests for recursion/privilege behavior. RLS does not provide column-level secrecy; use safe projections and column grants for sensitive status/provider fields.

Public reference reads do not imply public write access. Service-role credentials bypass RLS; isolate them to narrowly scoped server workflows and never use them for ordinary citizen queries.

## 11. API and server-side DAL contracts

All contracts below are proposed server interfaces, not existing code.

| Contract | Input accepted | Authority derived server-side | Required checks / result |
|---|---|---|---|
| `requireActor()` | No identity/role inputs | Validated Supabase Auth identity | Reject missing/invalid session; return narrow actor context. |
| `getAccountEligibility()` | No user ID from browser | Auth state, verification records, profile, suspension state | Derive current eligibility; return safe reason/status DTO; fail closed on missing/conflicting data. |
| `getAdministrativeAreas(parentSourceKey)` | Parent selection for display only | None for access control | Validate parent exists/active; return typed options preserving source keys. Existing provider method remains unchanged. |
| `getOwnProfile()` / `updateOwnProfile(safeFields)` | Safe editable fields only | User ID and protected fields | Reject unknown fields and protected-column updates; return minimal DTO. |
| `createGeographicVerificationRequest(declaredAreaSourceKey)` | User claim and permitted request data | Actor ID; canonical area mapping; request status | Validate state/type and rate limits; do not set verified area. Exact persistence/evidence requires approval. |
| `getFeed(cursor, filters)` | Cursor and validated content filters | Actor eligibility and verified scope | Bounded stable pagination; RLS enforced; no client area parameter. |
| `createEngagement(content, optionalPollUnitSourceKey)` | Title, description, category, optional feature-enabled fine scope | Author ID, verified scope, status, timestamps | Schema validation, rate limit, parent relationship check, atomic report + initial event; no success before commit. |
| `getEngagement(id)` / `getMyEngagements(cursor)` | Opaque row ID/cursor | Actor and scope | Same-area/owner authorization; generic not-found behavior for inaccessible private rows. |
| `addComment(engagementId, body)` | Parent ID and content | Actor, eligibility, scope | Check parent visibility, comments feature gate, rate limit, moderation rules. |
| `transitionEngagement(id, transition)` | Requested transition and approved reason | Actor role/scope and current state | Validate state machine; database-atomic event + state update; no client role claim. |
| `submitModerationReport(target, reason)` | Target and allowed reason | Reporter identity and current access | Validate target visibility, rate-limit, return safe receipt. |
| `moderate(target, action, reason)` | Approved moderation action | Assigned moderator role/scope | Authorize and atomically append moderation event; distinguish moderation from case status. |
| `getPublicDirectory()` | Optional detail ID; no personalized target area | Verified profile mapping for personalized app views | Use effective-dated mappings and published records; bounded result; no candidate-as-incumbent inference. |

Every Server Action and Route Handler is a public endpoint. Validate with the selected server schema library, reject unexpected fields, return safe errors, and avoid broad catches or success-shaped fallbacks. DAL checks and RLS checks must agree; database constraints are the final integrity check.

## 12. Privacy, retention, and data protection

- No NIN collection, storage, transmission, hashing, or NIN test fixture is permitted.
- Minimize identity attributes, declared geography, provider references, civic text, and logs. A declared area is still personal data when linked to an account.
- Before verification/onboarding, approve lawful purpose/basis, provider authorization and terms, DPIA, privacy notice, data-subject processes, appeal/support, retention, incident response, and relevant transfer/subprocessor review.
- Keep provider payloads, reviewer evidence, and secrets out of client DTOs, logs, analytics, screenshots, and public database views.
- Agree retention separately for Auth accounts, identity attempts, geographic requests/decisions, profiles, reports/comments, immutable events, moderation records, audit records, and backups. No duration is set by this specification.
- Define deletion/anonymization so report history is not accidentally cascade-deleted and personal references are removed only under an approved policy. Do not place literal strings in UUID fields.
- Avoid shared caching for personalized profiles/feed data unless the cache key and isolation are proven with cross-user tests.

See [SECURITY_PRIVACY.md](SECURITY_PRIVACY.md) for the legal/privacy release blockers and existing security baseline.

## 13. Environment, deployment, and operations

### Proposed environment boundaries

- Maintain separate local, test/preview, and production Supabase projects and credentials.
- Use only synthetic identities/content outside production. Never seed production data into tests.
- Validate required environment variables at server startup. Public Supabase URL/publishable key may be exposed only as designed; secret/service-role keys remain server-only.
- Keep the service-role key out of client bundles and routine DAL operations. Rotate secrets through an approved process.
- Use the installed Next.js 16 `proxy.ts` convention only for session refresh/navigation; authZ remains in DAL and RLS.
- Do not add storage, queues, Redis, analytics, maps, or paid providers without an approved feature/cost/privacy assessment.

### Operations

Before a pilot, assign service ownership, alert/contact path, backup/restore and recovery objectives, incident response, migration deployment, key rotation, and data-subject support. Measure request/database latency, errors, RLS denials where available, rate limits, feed page size, verification queue age, moderation queue age, and backup success. Start with bounded queries and indexes based on measured plans; do not promise large-scale capacity without authorized load tests and budget.

## 14. Migration and seed-data strategy

1. DEC-019 authorizes the committed schema/seed for local/test use only. Review [the migration](../supabase/migrations/20261214120000_geography_foundation.sql) before applying it to any persistent shared environment.
2. Keep forward-only, ordered migrations. Each exposed table enables RLS and has explicit grants/policies, constraints and indexes in its initial migration.
3. Generate the seed with `npm run generate:geography-seed`; it first checks the pinned ID and full-record digests. Before any database operation, `npm run validate:geography:seed` verifies the checked-in SQL exactly matches the current catalog. Keep all application IDs unchanged as `source_key` values. Conflicting stored mappings, changed names/types/codes, unexpected rows or incomplete memberships abort the seed.
4. The seed loads exactly 37 jurisdiction records plus 774 lower-level records. It creates no Ward/Polling Unit rows and does not import Temikeezy data.
5. Provenance identifies only the local One Naija application snapshot. It intentionally leaves the upstream URL, row IDs and licence unset and marks provenance unresolved; do not interpret this as legal clearance.
6. Synthetic test Auth identities are created only by the local PostgREST authorization test. This is test setup, not an application Auth integration.
7. Test a clean `npm run supabase:reset`, then run `npm run supabase:seed` again against the populated database to verify seed idempotence; never edit an already-applied migration.
8. Rollback in local development with `npm run supabase:reset`, which deletes local database state and reapplies migrations/seeds. There is no destructive production down migration; shared/production corrections require a reviewed forward migration.
9. Keep [database.types.ts](../lib/geography/database.types.ts) reconciled with SQL when the schema changes.

The initial community geography dataset is not an authoritative boundary determination. Confirm the FCT/Area Council representation, source-data quality, codes, licensing/usage, and pilot area before production.

## 15. Testing and security validation strategy

The repository has lint, typecheck, build and geography validation. Milestone 1 adds pgTAP schema/integrity tests and a Node integration test that calls local PostgREST as anonymous and authenticated clients. It does not add an application unit/E2E framework.

Milestone 1 checks:

- `npm run validate:geography`
- `npm run generate:geography-seed`
- `npm run validate:geography:seed`
- `npm run supabase:reset`
- `npm run supabase:seed` (repeat against the populated database)
- `npm run supabase:test`
- `npm run test:geography:api`
- `npm run test:geography:provider` with the local Next.js server running

The API test uses the local publishable key only, creates a synthetic local Auth user for role testing, validates anonymous/authenticated reads, and asserts both roles cannot write any of the four reference/provenance tables. It refuses non-local Supabase URLs. The provider compatibility test compares every Route Handler DTO against the existing frontend catalog and is restricted to localhost. A Docker-compatible runtime is required for database/API integration; the current environment lacked Docker, so those integration tests have not run here.

Required gates before protected pilot use:

- **Schema/integrity:** clean migration, unique stable source keys, area type/parent relationships, valid effective dates, profile type-qualified FK, report-to-polling-unit consistency, and event immutability.
- **Eligibility:** account active/inactive; confirmation policy; identity pending/approved/failed/suspended; geography missing/pending/approved/revoked; mixed or inconsistent states fail closed.
- **Forgery/IDOR:** reject client-supplied user IDs, roles, `declared_area_id` as authority, `verified_area_id`, case/moderation states, and cross-area target IDs.
- **RLS:** anonymous, eligible users in two different areas, unverified/pending and suspended users, scoped moderator, administrator, and service workflow. Exercise direct PostgREST/database API access as well as the UI.
- **Reports:** atomic create + initial event; pagination without duplicates; status-transition matrix; owner/scope immutability; no cross-area report/comment reads or writes; moderation distinct from case resolution.
- **Verification:** no NIN in fixtures/logs; duplicate/replay and provider error handling; safe owner status projection; reviewer scoping; failure/pending cannot unlock access.
- **Privacy/accessibility:** no sensitive cache leakage; keyboard and screen-reader access; responsive 360/390px and wider viewports; safe error messages.
- **Directory (later):** sourced, date-precise, published-only records; time-valid mappings; stale/conflicting/missing evidence states.

Use distinct synthetic actors and negative assertions. RLS tests must prove both allowed and denied operations. See [TESTING_QA.md](TESTING_QA.md).

## 16. MVP implementation roadmap

| Milestone | Scope | Exit criteria |
|---|---|---|
| 0. Geography source validation and migration planning | Structural catalog validation and source/provenance review. | Structural validation passes; source rights, authoritative completeness, FCT label mapping and upstream crosswalk remain production gates. DEC-019 permits local/test implementation only. |
| 1. Geography foundation | Implemented: local Supabase CLI config; four geography/provenance tables; current-snapshot hierarchy; generated, ID-preserving local seed; public read-only RLS/grants; Next.js server provider/routes; SQL and API test scripts. | Code and test fixtures are present. Migration, clean seed, pgTAP and actual anonymous/authenticated API results remain unverified until run with Docker. No application Auth integration, NIN, verification or reporting. |
| 2. Auth and protected profile | Supabase SSR session integration, profile lifecycle, narrow safe profile updates, nullable verified-area fields, DAL identity/eligibility checks, RLS tests. | Authenticated but ineligible users cannot access protected data; clients cannot change role or verified area. Verification remains pending until approved. |
| 3. Verification boundary | Implement only the approved identity and geographic verification workflows, with separate attempts/statuses, trusted decisions, safe projections and audit. | Legal/provider/privacy approvals complete; fail-closed and appeal/support behavior tested; no NIN stored. |
| 4. Reporting vertical slice | DEC-018 verified-citizen-only local feed, bounded cursor pagination, formal report creation, report detail/status history, safe errors and rate limits. Initial eligible geography is State LGA only. | Only an active citizen with approved identity and geographic verification, non-null server-assigned LGA, and no restriction can access the feed or report. Forged and cross-area reads/writes fail at DAL and RLS; event and report writes are atomic. |
| 5. Moderation and operations | Scoped moderator access, abuse reports, immutable moderation events, role/audit handling, backup/restore and incident procedures. | Moderation is distinct from resolution; roles are audited; operational owners can recover service. |
| 6. Civic directory and expansion | Sourced effective-dated political mappings and officeholder records; later Ward/Polling Unit coverage only with reviewed data. | Published claims meet provenance/freshness rules; unknown/stale/conflicting records are explicit; no inferred jurisdiction matches. |

Do not begin Milestone 2 or 3 merely because the geography seed is complete. A sign-in session is not an eligibility result.

## Architecture decision register

| Decision | Status | Record |
|---|---|---|
| Generic `administrative_areas` model, explicit types, source-key ID preservation | **Approved in principle**; local/test schema and seed authorized by DEC-019; production use remains blocked | DEC-017, DEC-019 |
| Current-snapshot administrative memberships, one parent per child, no unsourced dates | **Accepted for Milestone 1 only**; effective-dated history deferred | DEC-019 |
| Physical administrative geography separate from political jurisdictions | **Approved** | DEC-004; this specification |
| Supabase Auth + PostgreSQL + RLS + server-only DAL | **Approved architectural direction**; no integration exists yet | DEC-001, DEC-006, DEC-016 |
| Identity verification, geographic verification, and account eligibility are separate | **Approved direction**; state machines/fields unresolved | DEC-003; this specification |
| Declared geography is an untrusted claim; verified geography is nullable until trusted verification | **Approved direction**; persistence, evidence, and retention unresolved | This specification |
| No NIN collection/storage/hashing | **Approved constraint** | DEC-003; `SECURITY_PRIVACY.md` |
| Server-derived authorship/scope, immutable event history, distinct moderation state | **Approved direction**; detailed report/role policies remain for migration review | DEC-005, DEC-006, DEC-018; this specification |
| Verified-citizen-only reporting and permitted local feed; active account, identity approved, geography approved, non-null server-assigned verified LGA, no restriction; no anonymous reports | **Approved** | DEC-018 |
| Specific verification provider, status vocabulary/transitions, FCT Area Council participation, report visibility, moderation rules, retention periods, deployment region and operational SLO | **Unresolved** | Human approval gates below |

## Remaining human approval gates

1. Approve the authoritative geography dataset/version and whether the existing community source is acceptable for the pilot; confirm the FCT source mapping and any separate participation semantics.
2. Before production source changes or a temporal-history migration, approve the official names/codes, complete source-key crosswalk, provenance metadata, and any sourced effective-date requirements. The current-snapshot local/test schema is limited by DEC-019.
3. Decide whether declared geography is persisted, where it is stored, who can amend it, and its retention/deletion policy.
4. Define the identity-verification legal basis, authorized provider/route, minimum assertion, permitted provider reference data, verification failure/appeal flow, and DPIA/privacy review. No NIN workaround is permitted.
5. Approve distinct identity/geography/eligibility state machines, timestamps, suspension/revocation semantics, email-confirmation requirement, and whether eligibility is derived or persisted.
6. Approve the report visibility model, whether comments ship in MVP, whether Polling Unit selection is supported, status-transition matrix, anonymity/deletion behavior, and rate-limit policy.
7. Approve role assignment and moderator scope, support/audit access, reference-data stewardship, and directory publication permissions.
8. Approve Supabase project region, hosting/data-transfer posture, service owner, backup/recovery targets, incident plan, and ongoing service budget.
9. Review every schema/RLS migration and test result before applying to a persistent shared or production environment.

## Next milestone

**Milestone 1 — Local Geography Backend Foundation** is implemented in code and awaits local database/API execution. The validator pins all 811 IDs. The source rights, authoritative confirmation, FCT source mapping and complete upstream crosswalk remain unresolved; DEC-019 allows only local/test use and is not production approval.

Do not configure application authentication, add identity verification, collect/hash NIN, or implement reporting in this milestone. DEC-018 remains frozen and must not be reopened absent new evidence and a formal architecture decision.

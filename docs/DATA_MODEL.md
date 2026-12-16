# Data Model — One Naija

> **Backend design authority:** This document summarizes the domain constraints. The detailed contract is in [BACKEND_ARCHITECTURE_SPEC.md](BACKEND_ARCHITECTURE_SPEC.md). DEC-019 authorizes the current-snapshot geography schema for local/test use only. The Auth/profile slice is implemented for a non-production sandbox, but its migration and API tests still require execution. Identity/geographic verification and formal backend reporting remain unavailable; DEC-024's local demo reports are browser-only and are not database entities.

## 1. Modelling rules

1. Model the real relationships; do not use a single LGA field to represent every political constituency.
2. Keep the source of truth for geographic membership in a protected profile/verification record.
3. Enforce geography consistency with foreign keys and database constraints, not only application code.
4. Separate issue/case status from content moderation status.
5. Preserve status and moderation history as append-only events.
6. Minimise personal data. Do not store raw NIN in the application database.
7. Make deletions/anonymisation compatible with retained public-interest issue history and applicable legal obligations.

## 2. Geography model

### Physical geography

The proposed physical hierarchy is:

```text
State ── LGA ── Ward ── Polling Unit
FCT ── Area Council ── Ward ── Polling Unit
```

Represent the hierarchy with typed `administrative_areas` and constrained parent/child membership records. The current catalog and local seed contain no Ward or Polling Unit rows; absence of those rows does not imply a complete authoritative geography.

Reference data must include source, import date and version in the seed/import process. Do not scrape, guess or silently normalise official geographic names. Validate the source and licensing/usage terms.

### Generic administrative-area direction — accepted in principle

The local catalog has 37 jurisdictions (36 states and the FCT) and 774 administrative areas: 768 state LGAs and six FCT Area Councils. Calling every item an LGA is inaccurate, and an LGA-only profile foreign key cannot represent an FCT resident's Area Council.

Use one generic `administrative_areas` model, with an explicit type for State, FCT, LGA, Area Council, Ward and Polling Unit. Preserve current catalog IDs as stable `source_key` values; database UUIDs remain internal. The Milestone 1 `administrative_area_memberships` table stores a current snapshot with at most one parent per child. It has no validity dates because the current catalog has no sourced boundary dates; effective-dated history requires a separately reviewed migration.

The local schema is now present in [the geography migration](../supabase/migrations/20261214120000_geography_foundation.sql). `administrative_areas` uses internal UUID `id`, unique `source_key`, `name`, enum `area_type`, optional `catalogue_code`, `is_active` and `created_at`. Memberships carry parent/child UUIDs and matching explicit types, a source FK/version, enforce the valid hierarchy edges and prevent duplicate or contradictory parentage. `reference_data_sources` records publisher/title, optional URL/version/licence, provenance status and notes; `administrative_area_sources` joins each local catalog row to that source without claiming upstream row identifiers.

All four tables have RLS enabled. Anonymous and authenticated clients can read only active administrative areas and memberships through column-limited SELECT grants and RLS. They receive no write grants. Provenance tables have RLS enabled but no client grants or read policies. The project uses only the Supabase publishable key for reference reads; no service-role key is used.

For protected membership, use nullable `verified_area_id` and `verified_area_type` fields plus a verification timestamp. Keep them null until an approved geographic verification process establishes the area. A composite foreign key should ensure the type matches the referenced area. The initial participation type is State LGA only; FCT Area Council participation requires a separate decision and must not be inferred from its presence in the reference catalog.

The existing provider contract and catalog IDs remain stable. The authorized migration and seed are local/test-only under DEC-019. See [BACKEND_ARCHITECTURE_SPEC.md](BACKEND_ARCHITECTURE_SPEC.md) for entity details, constraints, grants, RLS and execution procedures.

### National reference-data baseline

The frontend milestone uses a local, source-attributed catalog covering:

- 36 states and Federal Capital Territory as a distinct `fct` jurisdiction (37 jurisdictions total)
- 768 state LGAs and six FCT Area Councils (774 administrative areas total)

In the unified table, these known records comprise 811 rows: 37 top-level jurisdiction records plus 774 local-area records.

Dataset version: `2026-12-14.1`. This is an application-local revision label, not a pinned upstream release or proof of row-level provenance. Validation pins both the complete set of 811 IDs and the current names/types/catalogue codes/parent mapping; intentional corrections require source evidence and an explicit baseline review.

Candidate source reviewed: [xosasx/nigerian-local-government-areas](https://github.com/xosasx/nigerian-local-government-areas), at commit [`115524ab9a1c66109c3c6daea9577b0ee7fb1f76`](https://github.com/xosasx/nigerian-local-government-areas/commit/115524ab9a1c66109c3c6daea9577b0ee7fb1f76), whose repository claims an MIT licence. Its README acknowledges [dr5hn/countries-states-cities-database](https://github.com/dr5hn/countries-states-cities-database), whose repository declares ODbL-1.0. The exact lineage and applicable rights for the Nigerian records are not established. The local catalog transforms identifiers and labels, and does not retain a complete crosswalk to upstream record identifiers. The MIT notice alone is not production-use clearance. See [REFERENCE_SOURCES.md](REFERENCE_SOURCES.md) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

The local catalog represents the FCT with six `area_council` rows: Abaji, Abuja Municipal Area Council, Bwari, Gwagwalada, Kuje and Kwali. The candidate source names one record `Abuja`; its mapping to Abuja Municipal Area Council has not been confirmed against an authoritative government source.

FCTA's official index of its 2020 audited financial statements lists individual reports for Kwali, Gwagwalada, Kuje, Abaji, AMAC and Bwari. This supports the six-council FCT classification and use of the `AMAC` label, but does not expand the acronym or confirm that the candidate source's `Abuja`/`Municipal` entry maps to that council. It also does not validate the State LGA records.

The source and licensing review is incomplete, so this catalog is not approved for production use. DEC-019 authorizes a local/test seed solely to exercise the geography backend. Before production use, an official or appropriately licensed authoritative source must confirm names, State/FCT distinctions, official codes and future boundary changes, and an auditable crosswalk must map every local ID to its source record. The current seed records the local application snapshot, leaves upstream source IDs/licence/URL unset, and labels provenance unresolved. Replace or reconcile it through the asynchronous provider interface after review, not by duplicating data in form components.

The MIT-licensed [temikeezy/nigeria-geojson-data](https://github.com/temikeezy/nigeria-geojson-data) repository was reviewed as an alternative, but its data was not imported. Its README does not provide upstream provenance, and its pinned data contains spelling/abbreviation issues and labels the FCT local area `Municipal`. It is not a validated replacement or production seed. See [REFERENCE_SOURCES.md](REFERENCE_SOURCES.md); do not change catalog names or IDs based on it without a reviewed source crosswalk.

### Political and institutional jurisdictions

A federal constituency, senatorial district or state constituency is not always a single parent in the physical hierarchy. Model these separately:

- `political_jurisdictions`: stable representation jurisdiction and type.
- `jurisdiction_area_memberships`: effective-dated, sourced mappings from a political jurisdiction to one or more administrative areas.
- `public_people`, `public_offices`, and `office_terms`: public identities, office definitions, and sourced time-bounded assignments.
- `civic_sources`, `office_term_sources`, `institutional_periods`, and `jurisdiction_events`: evidence, institution existence/suspension, and jurisdiction history.

This supports overlapping/aggregated boundaries without pretending that every representative maps to one LGA.

## 3. Core user and identity tables

### `profiles`

- `user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE`
- optional `full_name` display field
- `verified_area_id UUID NULL` and `verified_area_type NULL`, both set only after an approved geographic verification process
- `area_verified_at TIMESTAMPTZ NULL`
- `created_at`, `updated_at`

The profile row is created by a trusted Auth-user trigger. Keep verified-area fields null until an approved process succeeds; the current schema permits only a State LGA assignment. Authenticated users may read only their own profile and cannot insert, update or delete it through the public API. The `user_id` primary key is the Auth foreign key; no second profile identifier is used.

### `identity_verifications`

Keep this separate from the general profile:

- `id`
- `user_id`
- `provider_code`
- status and verification timestamps
- minimum decision metadata required to explain the result
- provider transaction/reference only if justified, approved, and retention-limited

Do not collect, store, transmit, or hash NIN. Do not store NIN images, full provider payloads or unnecessary identity attributes.

### `declared_geography_claims`

This implemented table stores only the latest unverified location selection. It is not a verification request and has no status or evidence fields:

- `user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE`
- `declared_area_id` and matching `declared_area_type`, constrained to an existing active LGA or Area Council
- `created_at` and `updated_at`
- one row per user; replacing the claim updates the row rather than creating history

The authenticated owner may read and replace only their own claim. Anonymous access and cross-user access are denied. A claim is an untrusted statement: it never changes `profiles.verified_area_id`, establishes identity/geographic verification, or authorizes feed/report access. The selected catalogue source key is validated server-side and mapped to an internal database UUID. The Auth-user trigger removes the signup metadata after persisting the claim. Account deletion cascades to the row; other retention/deletion changes require approval.

## 4. Civic engagement tables

### `engagements`

Suggested fields:

- `id UUID PRIMARY KEY`
- `author_id UUID NULL REFERENCES profiles(user_id) ON DELETE SET NULL`
- `scope_area_id UUID NOT NULL`
- `scope_area_type` constrained to the approved participation type; initially `lga`
- `polling_unit_id UUID NULL`
- `title VARCHAR(150) NOT NULL`
- `description TEXT NOT NULL`
- `category` constrained to a controlled list
- `case_status` constrained to the approved lifecycle
- `moderation_status` constrained to the moderation workflow
- `created_at`, `updated_at`

For a whole verified-area report, `polling_unit_id` is `NULL`; do not create a fake “General LGA” or Polling Unit. If a finer location is enabled, verify that it is a descendant of the report scope through the administrative-area membership hierarchy.

The pair `(scope_area_id, scope_area_type)` must reference the matching administrative-area row. The client must not choose the authoritative `author_id` or `scope_area_id`. The server derives them from the authenticated user and protected profile. Report creation requires an active authenticated account, approved identity verification, approved geographic verification, a non-null server-assigned verified LGA, and no suspension or other access restriction. Identity and geographic verification are independent; neither alone grants feed or reporting access. Anonymous reports are not allowed. RLS independently checks the same conditions.

### `engagement_comments`

- `id`, `engagement_id`, `author_id`, `body`, moderation status, timestamps.
- Read and write policies must verify that the caller's server-resolved verified area matches the parent engagement's scope.
- Consider a controlled edit window and append-only edit history if comments can be edited.

### `engagement_events`

Append-only status/response timeline:

- `id`, `engagement_id`, `actor_id` nullable, actor type/role snapshot where appropriate, `event_type`, `previous_status`, `new_status`, reason/note, `created_at`.
- Do not allow citizens to rewrite status history.
- Only authorised transition functions/roles can insert particular event types.
- Avoid hard-deleting events except where a verified legal requirement demands it; use a documented retention/anonymisation process.

### `moderation_reports` and `moderation_events`

Use a dedicated abuse-report record and a separate moderator action history. Do not overload case status to mean hidden/removed. Record a reason, moderator ID, timestamp and appeal outcome.

## 5. Referential integrity and deletion

- If a profile is removed, public-interest issue records should not be cascade-deleted by default. Use a deliberate nullable author relation (`ON DELETE SET NULL`) or a separate pseudonymous attribution record where appropriate.
- Never put the literal string `ANONYMOUS` in a UUID column.
- Decide whether comments, account activity and identity verification records are deleted, anonymised or retained according to a written retention schedule and legal review.
- Do not retain a record merely because it is technically convenient.

## 6. Suggested database constraints

- Unique stable `source_key`; any normalized-name uniqueness must include the verified parent context and must not rewrite source names silently.
- Typed parent/child membership constraints for State→LGA, FCT→Area Council, local area→Ward, and Ward→Polling Unit.
- Composite FK consistency between verified area ID and type, and between a Polling Unit and its verified ancestors.
- Check constraints for allowed case status, moderation status and categories.
- Title length and non-empty content checks at database and server validation layers.
- `polling_unit_id IS NULL OR ...` consistency rule linking unit to the report's verified-area scope.
- Prevent mutation of `author_id`, `scope_area_id`, creation time and verified-area fields through user-facing update grants/policies.

## 7. RLS policy matrix

All exposed application tables require RLS enabled and reviewed. Policies are operation-specific.

| Table | SELECT | INSERT | UPDATE | DELETE |
|---|---|---|---|---|
| `administrative_areas` and memberships | Public read of active rows | No client grant | No client grant | No client grant |
| `reference_data_sources` and `administrative_area_sources` | No client grant/policy in Milestone 1 | No client grant | No client grant | No client grant |
| `profiles` | Authenticated owner reads own row | Auth-user trigger only | No ordinary client updates; trusted verification workflow only | Auth-user deletion cascade |
| `identity_verifications` | Safe status projection only; provider details are not exposed | Trusted verification process | Trusted provider callback/function | Retention/deletion procedure only |
| `declared_geography_claims` | Authenticated owner reads own row | Auth-user trigger or authenticated owner action, with owner RLS | Owner may replace only their declared area; verified fields do not exist here | No direct client delete; Auth-user deletion cascade |
| `engagements` | DEC-018 eligible citizens whose server-resolved LGA matches row, plus explicitly authorised moderation roles | DEC-018 eligible user; `author_id` and `scope_area_id` match protected profile | Narrow owner edit rules before a defined state; no scope/owner changes | Normally no citizen delete; moderation removal is a status/audit action |
| `engagement_comments` | Same verified-area scope as parent engagement and permitted moderation state | Eligible user in same scope as parent | Narrow author edit policy, if allowed | Moderation/retention workflow |
| `engagement_events` | Same-area permitted readers; authorised moderators | Specific transition functions/roles only | No ordinary updates | No ordinary deletes |
| `moderation_reports` | Reporter sees own report status; moderators see assigned queue | Authenticated user with a valid reason | Limited workflow fields | Restricted retention process |

These are policy requirements, not copy/paste SQL. Agents must write operation-specific policies, grants and tests for the real schema. A generic `FOR ALL` policy on profiles is not acceptable because it can let a user change their own verified area. Exact eligible area types and report visibility rules still require approval.

## 8. Indexing and query patterns

Create indexes from real query patterns. Initial candidates:

- `engagements(scope_area_id, moderation_status, created_at DESC, id DESC)` for the feed.
- `engagements(author_id, created_at DESC)` for own submissions.
- `engagement_comments(engagement_id, created_at, id)` for detail view.
- `engagement_events(engagement_id, created_at, id)` for timeline.
- Relevant unique/indexed foreign keys on reference tables.

Use `EXPLAIN ANALYZE` with representative row counts. Do not partition by area at MVP stage. Area-based table partitioning is not automatically beneficial and can complicate indexes, unique constraints, RLS and operations.

## 9. Migration and seed rules

- Every schema change is a timestamped, reviewed SQL migration.
- Migrations must be safe to apply to a fresh local database and to the intended deployment sequence.
- Include RLS enablement, grants, policies, indexes and comments in the migration that introduces the table.
- Keep seed/reference data separate from production secrets and user data.
- Add tests for expected constraints and policy behaviour.
- Never edit an already-applied migration in place; create a forward migration.
- Generate the local catalogue seed with `npm run generate:geography-seed`; the script validates the ID and full-record digests before writing SQL. Run `npm run validate:geography:seed` before database operations to reject stale or manually altered seed SQL.
- For local-only validation run `npm run supabase:reset`, `npm run supabase:test`, and `npm run test:geography:api`. `supabase db reset` destroys local database state; do not point it at a shared/production project.
- There is no destructive production rollback migration. Correct a shared schema through a reviewed forward migration; resolve local development with `npm run supabase:reset`.


## 10. Public officeholder directory and historical records

The directory is a separate public-information domain. Do not place officeholder names in hard-coded frontend constants or conflate them with authenticated `profiles`.

Recommended logical entities:

- `public_people`: public names and limited public biographies.
- `public_offices`: stable office definitions (LGA chairman, State Assembly member, House of Representatives member, Senator, Governor, Deputy Governor, etc.).
- `office_terms`: a public person's time-bounded assignment to an office and jurisdiction; includes appointment type, party for that term when sourced, date precision, verification status and freshness timestamps.
- `civic_sources`: publisher, title, canonical URL, source type, publication/effective date, accessed date, archive reference and other provenance metadata.
- `office_term_sources`: evidence links between terms and sources, including supporting/contradicting/contextualising relation and excerpt/page/section.
- `institutional_periods`: dates when an office/institution was active, not yet created, suspended, abolished, replaced or in transition.
- `jurisdiction_events`: jurisdiction creation, abolition, rename, split, merger and redelimitation with predecessor/successor references and source links.

Use `jurisdiction_area_memberships` with effective date ranges and source links. A current local area must map to State Constituency, Federal Constituency and Senatorial District through official, time-valid relationships. Never assume a one-to-one relationship based on matching names.

### Directory integrity and access

- Each published office term must have one or more source links, a review status and `last_verified_at`.
- Terms with only year-level evidence must preserve year-level date precision; do not invent month/day values for display.
- Determine currentness from term dates, jurisdiction validity and a verified record status, not from a manually maintained `is_current` flag.
- Candidate records are not incumbent records. Election result, court decision, inauguration and appointment events may all be needed to establish an office term.
- Conflicting/overlapping current assignments must be flagged for review, not resolved by arbitrary ordering.
- Public users may read published directory data. Only authorised data stewards/admins may create or modify it. Draft and reviewer-only fields must remain private.
- User correction submissions create a moderation/review item and cannot directly edit the civic directory.

Full data requirements are in [CIVIC_DIRECTORY.md](CIVIC_DIRECTORY.md).

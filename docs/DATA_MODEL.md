# Data Model — One Naija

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

Use a normalised physical-geography hierarchy:

```text
State ── LGA ── Ward ── Polling Unit
FCT ── Area Council ── Ward ── Polling Unit
```

Suggested reference tables:

| Table | Core fields | Notes |
|---|---|---|
| `states` | `id`, `name`, `code` | Include FCT as the appropriate territory/state-equivalent in the reference dataset. |
| `lgas` | `id`, `state_id`, `name`, `official_code` | Unique within the parent state; seed from a reviewed authoritative dataset. |
| `wards` | `id`, `lga_id`, `name`, `official_code` | Unique within the parent LGA. |
| `polling_units` | `id`, `ward_id`, `lga_id`, `name`, `official_code` | If `lga_id` is stored for query integrity, use composite foreign keys to prove it matches the ward. |

Reference data must include source, import date and version in the seed/import process. Do not scrape, guess or silently normalise official geographic names. Validate the source and licensing/usage terms.

### Proposed future reference model — approval required

The local catalog has 37 jurisdictions (36 states and the FCT) and 774 administrative areas: 768 state LGAs and six FCT Area Councils. Calling every item an LGA is inaccurate, and an LGA-only profile foreign key cannot represent an FCT resident's Area Council.

For a future database integration, propose one `administrative_areas` table with:

- `id UUID PRIMARY KEY` as the database identifier;
- `source_key TEXT UNIQUE NOT NULL` to retain the current stable catalog IDs (for example, `ng-lagos-ikeja`);
- `parent_id UUID NULL REFERENCES administrative_areas(id)`;
- `area_type` constrained to `state`, `fct`, `lga`, `area_council`, `ward` or `polling_unit`;
- `name`, optional `official_code`, source/provenance, and active/version metadata.

The hierarchy and allowed parent/child types must be constrained: `state → lga → ward → polling_unit` and `fct → area_council → ward → polling_unit`. Use a composite foreign key or equivalent database constraint to enforce parent/child types. Representation jurisdictions remain separate entities and must not be encoded as administrative-area types.

For user membership, propose replacing `verified_lga_id REFERENCES lgas(id)` with `verified_area_id REFERENCES administrative_areas(id)`, constrained to `area_type IN ('lga', 'area_council')`. Enforce the referenced type with a composite foreign key from `(verified_area_id, verified_area_type)` to a unique `(id, area_type)` key, and constrain `verified_area_type` to `lga` or `area_council`. This accurately covers both State LGAs and FCT Area Councils. The UI/provider may continue exposing the current catalog IDs; a `source_key` mapping preserves them while database UUIDs remain internal.

**This is a proposal, not an approved database-specification change.** The current table and `verified_lga_id` suggestions below remain unchanged until the product owner approves a decision. Do not create a Supabase migration or database implementation from this proposal alone.

### National reference-data baseline

The frontend milestone uses a local, source-attributed catalog covering:

- 36 states and Federal Capital Territory as a distinct `fct` jurisdiction (37 jurisdictions total)
- 768 state LGAs and six FCT Area Councils (774 administrative areas total)

Dataset version: `2026-12-14.1`.

Initial source: `xosasx/nigerian-local-government-areas`, MIT-licensed GitHub dataset, snapshot downloaded 14 December 2026. The source contains 774 rows, comprising 768 state LGA records and six FCT Area Council records, with Nigerian state names, codes and Wikidata identifiers. It is a community reference dataset, not a declaration of official status or boundary review.

The FCT is represented in the application catalog with six `area_council` rows: Abaji, Abuja Municipal Area Council, Bwari, Gwagwalada, Kuje and Kwali. The source row named `Abuja` is expanded for the registration label to `Abuja Municipal Area Council`; this is an administrative-label expansion, not a different geographic unit.

Before production use, a Nigerian official or appropriately licensed authoritative source must confirm names, state/FCT distinctions, official codes and future boundary changes. Supabase reference tables remain the future source of truth. The local catalog must be replaced through the asynchronous provider interface, not duplicated in form components.

### Political and institutional jurisdictions

A federal constituency, senatorial district or state constituency is not always a single parent in the physical hierarchy. Model these separately:

- `jurisdictions`: `id`, `jurisdiction_type`, `name`, `state_id` where relevant, official code/source and active dates.
- `jurisdiction_geo_memberships`: maps one jurisdiction to one or more physical geographic units, with membership level/source and effective dates.
- `representatives`: public identity and office metadata, with verification/provenance fields.
- `representative_jurisdictions`: maps representatives to jurisdiction and office term dates.

This supports overlapping/aggregated boundaries without pretending that every representative maps to one LGA.

## 3. Core user and identity tables

### `profiles`

- `id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE`
- optional display fields only when needed (for example, `display_name`)
- `verified_lga_id UUID NOT NULL REFERENCES lgas(id)` only after an approved verification process establishes the LGA
- `verification_status` with a constrained value such as `pending`, `verified`, `failed`, `suspended`
- `verified_at TIMESTAMPTZ NULL`
- `created_at`, `updated_at`

Do not allow users to update `verified_lga_id`, `verification_status` or `verified_at` directly. Grant only the column permissions needed for user-editable profile fields; privileged verification changes must use a trusted server-only path or narrowly scoped database function.

### `identity_verifications`

Keep this separate from the general profile:

- `id`
- `user_id`
- `provider_code`
- provider transaction/reference identifier
- status and verification timestamps
- minimum provider assertion fields required to explain the decision
- optional keyed pseudonymous matching reference only when justified and approved

Do not store raw NIN, NIN images, full verification payloads or unnecessary identity attributes. Do not assume an irreversible SHA-256 hash is anonymous or safe. Do not create a hash before an authorised verification route is approved.

## 4. Civic engagement tables

### `engagements`

Suggested fields:

- `id UUID PRIMARY KEY`
- `author_id UUID NULL REFERENCES profiles(id) ON DELETE SET NULL`
- `lga_id UUID NOT NULL REFERENCES lgas(id)`
- `polling_unit_id UUID NULL`
- `title VARCHAR(150) NOT NULL`
- `description TEXT NOT NULL`
- `category` constrained to a controlled list
- `case_status` constrained to the approved lifecycle
- `moderation_status` constrained to the moderation workflow
- `created_at`, `updated_at`

For a whole-LGA report, `polling_unit_id` is `NULL`. For a polling-unit-scoped report, a composite foreign key or equivalent database constraint must verify that the polling unit belongs to the supplied LGA. If the schema uses a denormalised `lga_id` in `polling_units`, create a unique key on `(id, lga_id)` and reference that pair.

The client must not choose the authoritative `author_id` or `lga_id`. The server derives them from the authenticated user and protected profile. RLS independently checks the same condition.

### `engagement_comments`

- `id`, `engagement_id`, `author_id`, `body`, moderation status, timestamps.
- Read and write policies must verify that the caller's verified LGA matches the parent engagement's LGA.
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

- Unique normalized state name/code and unique `(state_id, lga_name)`.
- Unique normalized `(lga_id, ward_name)` and official codes where available.
- Composite FK consistency between polling unit, ward and LGA.
- Check constraints for allowed case status, moderation status and categories.
- Title length and non-empty content checks at database and server validation layers.
- `polling_unit_id IS NULL OR ...` consistency rule linking unit to the engagement LGA.
- Prevent mutation of `author_id`, `lga_id`, creation time and verification fields through user-facing update grants/policies.

## 7. RLS policy matrix

All exposed application tables require RLS enabled and reviewed. Policies are operation-specific.

| Table | SELECT | INSERT | UPDATE | DELETE |
|---|---|---|---|---|
| `states`, `lgas`, `wards`, `polling_units` | Public read for active reference rows where intended | Trusted seed/admin only | Trusted admin only | Normally restricted to migration/admin process |
| `profiles` | User reads own profile; privileged staff follow a specific audited support process | Trusted onboarding flow | Only explicitly editable non-security columns | Account deletion workflow only |
| `identity_verifications` | User sees limited status; full provider data is never exposed | Trusted verification process | Trusted provider callback/function | Retention/deletion procedure only |
| `engagements` | Authenticated verified users whose LGA matches row, plus explicitly authorised moderation roles | Authenticated verified user; `author_id` and `lga_id` match protected profile | Narrow owner edit rules before a defined state; no scope/owner changes | Normally no citizen delete; moderation removal is a status/audit action |
| `engagement_comments` | Same LGA as parent engagement and permitted moderation state | Verified user in same LGA as parent | Narrow author edit policy, if allowed | Moderation/retention workflow |
| `engagement_events` | Same-LGA permitted readers; authorised moderators | Specific transition functions/roles only | No ordinary updates | No ordinary deletes |
| `moderation_reports` | Reporter sees own report status; moderators see assigned queue | Authenticated user with a valid reason | Limited workflow fields | Restricted retention process |

These are policy requirements, not copy/paste SQL. Agents must write operation-specific policies, grants and tests for the real schema. A generic `FOR ALL` policy on profiles is not acceptable because it can let a user change their own verified LGA.

## 8. Indexing and query patterns

Create indexes from real query patterns. Initial candidates:

- `engagements(lga_id, moderation_status, created_at DESC, id DESC)` for the feed.
- `engagements(author_id, created_at DESC)` for own submissions.
- `engagement_comments(engagement_id, created_at, id)` for detail view.
- `engagement_events(engagement_id, created_at, id)` for timeline.
- Relevant unique/indexed foreign keys on reference tables.

Use `EXPLAIN ANALYZE` with representative row counts. Do not partition by LGA at MVP stage. LGA-based table partitioning is not automatically beneficial and can complicate indexes, unique constraints, RLS and operations.

## 9. Migration and seed rules

- Every schema change is a timestamped, reviewed SQL migration.
- Migrations must be safe to apply to a fresh local database and to the intended deployment sequence.
- Include RLS enablement, grants, policies, indexes and comments in the migration that introduces the table.
- Keep seed/reference data separate from production secrets and user data.
- Add tests for expected constraints and policy behaviour.
- Never edit an already-applied migration in place; create a forward migration.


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

Extend `jurisdiction_geo_memberships` with effective date ranges and source links. A current LGA must map to State Constituency, Federal Constituency and Senatorial District through official, time-valid relationships. Never assume a one-to-one relationship based on matching names.

### Directory integrity and access

- Each published office term must have one or more source links, a review status and `last_verified_at`.
- Terms with only year-level evidence must preserve year-level date precision; do not invent month/day values for display.
- Determine currentness from term dates, jurisdiction validity and a verified record status, not from a manually maintained `is_current` flag.
- Candidate records are not incumbent records. Election result, court decision, inauguration and appointment events may all be needed to establish an office term.
- Conflicting/overlapping current assignments must be flagged for review, not resolved by arbitrary ordering.
- Public users may read published directory data. Only authorised data stewards/admins may create or modify it. Draft and reviewer-only fields must remain private.
- User correction submissions create a moderation/review item and cannot directly edit the civic directory.

Full data requirements are in `docs/CIVIC_DIRECTORY.md`.

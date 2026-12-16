# Testing and Quality Assurance — One Naija

## 1. Quality objective

A feature is accepted only when its expected behaviour, failure states, accessibility and security boundaries are tested. A page that renders successfully is not sufficient evidence that the feature is safe or production-ready.

## 2. Test layers

| Layer | What to test | Suggested tooling |
|---|---|---|
| Static | Formatting, lint, strict types | Existing formatter/linter and TypeScript. |
| Unit | Validators, business rules, status transitions, formatters | Vitest or the existing unit runner. |
| Component | Form behaviour, loading/error states, accessibility semantics | React Testing Library and axe where useful. |
| Integration | DAL, Supabase queries, transaction functions, constraints | Local/test Supabase project; isolated test data. |
| RLS/security | Cross-area read/write denial, role checks, protected profile fields | Automated SQL/API tests using distinct test identities. |
| E2E | Sign-up/sign-in, onboarding, feed, report creation and issue timeline | Playwright. |
| Accessibility | Keyboard, focus, screen reader semantics, contrast, zoom and responsive layout | axe checks plus manual testing. |
| Performance | Bundle, feed pagination, query plans, Web Vitals, load behaviour | Browser tooling, `EXPLAIN ANALYZE`, controlled load test. |

Use the repo's existing tools when suitable. Do not add multiple overlapping testing frameworks.

## 3. Mandatory security test matrix

### Milestone 1 geography database/API checks

The local geography foundation must pass all of these checks before any shared or production deployment:

- `npm run validate:geography` validates the 37 jurisdiction records, 774 local areas and pinned digest for all 811 stable application IDs.
- `npm run generate:geography-seed` validates first, then generates the seed without editing IDs or importing external comparison data.
- `npm run validate:geography:seed` confirms the checked-in seed exactly matches the validated catalog.
- `npm run supabase:reset` succeeds on a clean local database and on a repeat run; verify 36 State, one FCT, 768 LGA, six Area Council, 774 current memberships, and zero Ward/Polling Unit rows.
- `npm run supabase:seed` reruns against the populated local database and succeeds without changing counts or mappings.
- `npm run supabase:test` verifies table/RLS existence, counts, valid hierarchy, duplicate source-key rejection, invalid parent-child rejection, and duplicate/contradictory membership rejection.
- `npm run test:geography:api` exercises the actual local PostgREST API as anonymous and synthetic authenticated clients. Both may read active geography rows; neither may read provenance metadata or insert, update, or delete any of the four reference/provenance tables.
- `npm run test:geography:provider` compares every Next.js Route Handler DTO with the existing catalog while the app is running locally; it verifies all 37 jurisdictions and all 774 area IDs, names, types and parent IDs.
- Keep synthetic Auth identities and the local publishable key limited to the local test environment. Never use a service-role key in the application or this test.
- These tests do not validate the data's official accuracy, source lineage, licensing rights, production suitability, authentication integration, identity verification, or reporting eligibility.

The local Supabase stack requires Docker or a compatible runtime. If it is unavailable, report the migration, database tests, and API authorization tests as not run—not passed.

### Auth/profile sandbox checks

- Apply the forward-only `20261215120000_auth_profiles.sql` migration to an isolated local or non-production project.
- Run `npm run supabase:test` to verify profile/claim RLS, owner policies, verified-area column protection, and Auth user-provisioning trigger presence.
- Run `npm run test:auth:api` against local Supabase. It refuses non-local URLs and uses only the publishable key plus synthetic identities. Confirm own-profile/claim reads, cross-user denials, denied profile/verified-area writes, and owner-only declared-claim updates.
- In the hosted non-production sandbox, require email confirmation and add only `${APP_URL}/auth/callback` to allowed redirects. Test sign-up, the email callback, sign-in, status/profile access and fail-closed redirects from feed/report routes using a synthetic account.
- Do not interpret these tests as verification approval or production readiness. Do not submit a real NIN or identity document.

### Local demo checks (DEC-024)

- `npm run test:demo` validates browser-local report round-tripping, account-key scoping, status history progression, and explicit handling of corrupted data.
- Verify the demo gate is false when the flag is absent/false, outside development, or when `APP_URL` is not an HTTP localhost origin. Production routes must remain fail-closed regardless of the flag.
- With a confirmed synthetic account and local demo mode enabled, verify feed, dashboard, report create/list/detail, simulated status history, clearing local data, and the persistent demo notice.
- Confirm report actions do not call Supabase mutations, verified profile fields remain unchanged, and demo reports are absent after clearing browser storage.
- Do not use real identity data or submit real reports. The browser-local demo is not evidence that RLS/API reporting authorization works.

Create separate test users and seed data for at least:

- verified citizen A in authorized area A;
- verified citizen B in authorized area B;
- authenticated user with neither verification approved;
- identity-approved user with geography pending;
- geography-approved user with identity pending;
- identity verification pending, failed, missing, or suspended;
- geographic verification pending, failed, missing, or revoked/suspended;
- user with both verifications approved but no verified-area assignment;
- suspended or otherwise restricted user;
- moderator with explicit role;
- platform administrator with explicit role;
- anonymous unauthenticated caller.

Required assertions:

| Scenario | Expected result |
|---|---|
| Anonymous visitor reads public pages | Allowed; private feed/profile data remains inaccessible. |
| Anonymous visitor submits a formal report | Denied. |
| Authenticated, unverified user reads own profile and approved onboarding/status | Allowed. |
| Identity approved, geography pending | Own profile/status only; feed and report denied. |
| Geography approved, identity pending | Own profile/status only; feed and report denied. |
| Identity verification failed or missing, geography approved | Feed and report denied. |
| Geographic verification failed or missing, identity approved | Feed and report denied. |
| Identity verification is suspended, or geographic verification is revoked/suspended | Feed and report denied. |
| Both verifications approved but verified LGA is null | Feed and report denied. |
| User's only verified area is an FCT Area Council in the initial release | Feed and report denied until FCT participation is separately approved. |
| Account is suspended or otherwise restricted | Feed and report denied; other access follows the approved suspension policy. |
| Active user with both verifications approved and server-assigned LGA | Permitted local feed and formal reporting allowed, subject to report visibility and validation rules. |
| Citizen A reads a visible report in area A | Allowed if the report is published and otherwise visible. |
| Citizen A reads area B report by guessed UUID | Denied/not found without leaking private existence. |
| Citizen A inserts a report with area B scope | Denied by server and RLS. |
| Citizen A forges another user's `author_id` | Denied. |
| Citizen A changes own `verified_area_id` or area type | Denied. |
| User alters a report's `scope_area_id` after creation | Denied. |
| Citizen from another area comments on report | Denied. |
| Citizen changes report status to `resolved` | Denied unless an explicitly approved workflow permits it. |
| Citizen requests moderator/admin data | Denied. |
| Moderator moderates assigned content | Allowed only within assigned permissions and recorded in audit history. |
| Unauthenticated request invokes a Server Action directly | Denied. |
| Invalid payload or oversized text | Rejected with safe validation feedback. |
| Rate-limit threshold exceeded | HTTP 429 or equivalent controlled result. |
| Cached feed requested by another identity | No cross-user/area data leakage. |

Test direct database API access, not only the rendered UI. RLS tests must exercise both positive and negative paths.

## 4. Functional acceptance tests

- Sign-up, email confirmation, sign-in, sign-out and password reset.
- Verification pending/success/failure/support-required states.
- Feed filtering by authenticated, server-resolved area under the approved participation policy.
- Cursor pagination without duplicates or skipped rows under concurrent insertions where practical.
- Report validation, persistence and confirmation after commit.
- Case status changes with an immutable history event.
- Moderation action does not masquerade as case resolution.
- Abuse report creation and queue status.
- Account update/deletion workflow and its foreign-key/storage consequences.
- Safe retry after network failure and prevention of duplicate submission where practical.

## 5. Accessibility acceptance tests

Target WCAG 2.2 AA:

- Complete core journeys using keyboard only.
- Focus order is logical; focus is visible and not obscured.
- All form inputs have visible programmatic labels.
- Errors are announced and linked to fields; success messages are perceivable.
- Dialogs, if present, manage focus correctly and return focus after closing.
- Colour contrast meets the applicable text/UI contrast requirements.
- Status uses text, not colour alone.
- Page remains usable at 200% zoom and narrow viewport widths.
- Reduced-motion preference is respected.
- Screen-reader landmarks and headings make sense.
- Touch targets are comfortably sized; aim for 44×44 CSS pixels.

Automated axe checks are useful but do not replace manual keyboard and assistive-technology testing.

## 6. Responsive and browser checks

At minimum, test 360×800, 390×844, 768×1024, 1024×768 and 1440×900. Check:

- no horizontal overflow;
- nav remains operable;
- form fields and buttons remain usable;
- cards and issue metadata wrap correctly;
- status labels remain visible;
- sticky/fixed elements do not cover controls;
- long titles, long LGA names and validation messages do not break layouts.

Test current stable Chromium and at least one additional browser engine when feasible.

## 7. Performance checks

- Measure initial JavaScript and route-specific bundles.
- Check images and external resources; remove non-essential requests.
- Use query plans and realistic data volume to confirm indexes.
- Measure P50/P95/P99 and error rates in an authorised test environment.
- Check Web Vitals on real or representative mobile devices/network conditions.
- Do not load-test production or a third-party service without explicit authorisation.
- Do not state “supports millions” based on a development machine or a small test.

## 8. Example local check sequence

Use only scripts that exist in `package.json`; adapt to the chosen package manager:

```bash
npm run lint
npm run typecheck
npm run validate:geography
npm run test
npm run test:e2e
npm run build
```

The commands above are an intended pattern, not a claim that these scripts already exist. Add documented scripts as part of the project setup and ensure CI invokes the same checks.

## 9. Pull request / agent completion checklist

- [ ] Requirement and acceptance criteria are clear.
- [ ] Changes are focused and reviewed.
- [ ] No secrets or real personal data are included.
- [ ] Server-side validation and authorisation are present.
- [ ] RLS and database constraints are updated and tested where relevant.
- [ ] Positive and negative tests are included.
- [ ] Responsive and accessibility checks are complete for UI changes.
- [ ] Lint, type-check, tests and build results are reported accurately.
- [ ] Migrations and documentation are included.
- [ ] Cost/third-party implications are disclosed.

## 10. Public officeholder directory and history tests

Use reviewed fixtures with explicit provenance; do not use real citizen identity data.

Mandatory cases:

- An LGA resolves to the correct State Constituency, Federal Constituency and Senatorial District through effective-dated membership records.
- An LGA does not resolve to an officeholder solely because names or place labels look similar.
- Governor and Deputy Governor resolve from the state jurisdiction, not from a guessed LGA mapping.
- A current term is displayed only when its verified interval covers the requested as-of date and the jurisdiction mapping is valid for that date.
- Future candidate records are never displayed as incumbent officeholders.
- A year-only start/end date is rendered with year-only precision; the UI does not invent a day or month.
- An office with no verified current incumbent is shown as unconfirmed, not silently omitted or filled by a model guess.
- Stale, provisional and disputed records are not rendered as confirmed current officeholders.
- Multiple conflicting verified claims for a single-holder office are flagged for review, not arbitrarily resolved.
- A period where a state, LGA or constituency did not yet exist is not rendered as a missing-person gap or backfilled with a fictional officeholder.
- A period where an institution was suspended is distinguished from `archive record not found`.
- A predecessor constituency is not assumed to be identical to a current constituency after a boundary change.
- Every published term and historical event has at least one source link and a last-reviewed timestamp.
- Public users can read published directory records but cannot create, alter, approve or delete directory terms/sources.
- A user-submitted correction creates a review item and cannot directly change the published record.
- Long history/source lists load only on the detail/history view; the feed query remains bounded and the compact directory does not cause mobile overflow.

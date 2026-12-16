# System Architecture — One Naija

> **Backend design authority:** [BACKEND_ARCHITECTURE_SPEC.md](BACKEND_ARCHITECTURE_SPEC.md) records the approved direction and implementation contract. Geography and Auth/profile code exist for a sandbox; database execution and API authorization tests remain pending. Identity/geographic verification and reporting are not implemented.

## 1. Architecture goals

- Securely serve a verified-area-scoped civic application. The current product decision is LGA participation; FCT Area Council eligibility and the final eligible-area types remain unresolved.
- Keep the MVP operationally simple and affordable.
- Make identity verification, geography and representative jurisdiction separate concerns.
- Preserve a path to ward/polling-unit reporting and cross-LGA representative responsibilities.
- Avoid premature microservices, queues, Redis, partitioning and edge complexity.
- Make every security boundary testable.

## 2. Baseline technology

| Layer | Baseline | Rule |
|---|---|---|
| Web application | Next.js App Router | Use the currently supported stable release at project setup. |
| UI | React Server Components + Client Components where required | Server Components by default. |
| Language | TypeScript strict mode | Avoid unchecked `any`. |
| Styling | Tailwind CSS | Use project-owned semantic design tokens. |
| Authentication | Supabase Auth | Sole auth provider unless an ADR approves a change. |
| Database | Supabase PostgreSQL | SQL migrations are canonical. |
| Database security | PostgreSQL RLS and grants | Enforce at the database as well as server layer. |
| Supabase web integration | `@supabase/ssr` and `@supabase/supabase-js` | Follow the current official guide for the installed framework version. |
| File storage | Supabase Storage, later if required | Private buckets, policies and signed access; not part of the first text-only slice. |
| Validation | One schema-validation library | Validate at every server boundary. |
| Testing | Unit/integration + Playwright E2E + accessibility checks | Use the existing repository tooling where suitable. |

Do not pin version numbers in this document. At implementation time, choose compatible stable releases, commit the lockfile and record the selected runtime/package versions. Follow current official documentation rather than copying examples for another major version.

## 3. Logical architecture

```text
Browser
  |
  | HTTPS / cookie-based Supabase Auth session
  v
Next.js App Router
  |-- Server Components: render authorised read views
  |-- Client Components: focused forms and interactions
  |-- Server Actions / Route Handlers: public mutation endpoints
  |-- Server-only Data Access Layer (DAL)
  |-- Input validation, authorisation, rate limits, safe DTOs
  |
  v
Supabase PostgreSQL
  |-- Auth identity reference
  |-- Profiles and verification state
  |-- Geographic reference data
  |-- Engagements, comments, status events
  |-- RLS policies, grants, constraints, indexes
  |
  +--> Optional Storage (later, private uploads)
  +--> Optional durable outbox/worker (when async tasks are justified)
```

The browser is untrusted. The Next.js server is an enforcement layer, but PostgreSQL RLS and constraints remain the final data boundary for requests made through Supabase APIs.

## 4. Authentication and request handling

- Use Supabase Auth with secure cookie-based SSR integration.
- Use the current Supabase-recommended method to verify claims/user identity on the server. Do not trust a user object returned from an unvalidated session read for authorisation.
- Protected pages may use a route guard/proxy for navigation and token refresh, but every Server Action, Route Handler and DAL function that returns or mutates private data must perform its own authentication and authorisation check.
- Current code requires confirmed email and exposes the owner's profile and onboarding status. DEC-024 adds a development-only, localhost-gated browser simulation; real civic data and reporting remain denied because identity and geographic verification are unavailable.
- Next.js Server Actions are callable HTTP endpoints. Treat them like public API routes.
- Do not accept `user_id`, role, verification status or authoritative area IDs as trusted browser input.
- Resolve the authenticated profile server-side. Ineligible accounts may access only their own profile and approved onboarding/verification-status flows; deny private feed and report operations. Suspended or otherwise restricted accounts remain blocked from those operations under the suspension policy.

### Initial reporting eligibility — DEC-018

Formal reports and the permitted local feed are available only to verified citizens with an active authenticated account, approved identity verification, approved geographic verification, a non-null server-assigned verified LGA, and no suspension or other access restriction. Identity and geographic verification are independent; neither alone grants access. Anonymous reporting, declared-area authorization, and client-supplied verification flags are prohibited.

The initial participation boundary remains State LGAs. FCT Area Council participation requires a separate decision. Missing, pending, failed, conflicting, suspended, or otherwise restricted states fail closed. If no authorized identity-verification process is available, eligibility and reporting remain unavailable.

## 5. Public website, authentication and protected app routing

Keep three route/layout concerns separate:

- **Public marketing/information routes:** landing page and public content. These are accessible without authentication and contain no private feed data.
- **Authentication/onboarding routes:** sign-up, sign-in, recovery, callback and eligibility onboarding. Authentication success does not imply verified civic eligibility.
- **Protected application routes:** dashboard, local feed, reports, profile and other citizen tools. Each protected read/mutation performs server-side identity and permission checks; RLS independently enforces row access.

Expected route behaviour:

- `/` serves the public landing page, not the feed and not a login-only splash screen.
- `/auth/sign-up` creates a Supabase Auth account and requires email confirmation through the fixed `/auth/callback`.
- `/auth/sign-in` authenticates the user and routes to `/onboarding/status`, except that the explicit DEC-024 local demo gate may route to its fictional `/app/feed` simulation.
- `/app` redirects to `/app/feed`.
- `/app/dashboard` is a distinct personal overview; `/app/feed` is the default destination after login.
- Incomplete onboarding or unavailable/pending/failed eligibility redirects to the owner's onboarding/status page, not protected civic data.
- DEC-024's local demo uses no civic database/report writes and does not change DEC-018. Its server-side gate must remain unavailable outside local development.
- Signed-in users visiting sign-in/sign-up pages may be redirected according to account state, but must not bypass eligibility checks.
- Never accept arbitrary external redirect destinations. Validate return paths as safe local paths.

Use route groups/layouts where useful, but preserve the URL contract documented in `FRONTEND_UX.md`. A layout or proxy redirect improves navigation; it does not replace checks inside each Server Action, Route Handler and DAL function.

## 6. Mutation pipeline

For each mutation:

1. Verify the session/claims.
2. Resolve the profile and permission from trusted server-side data.
3. Validate and normalise the input using a schema.
4. Apply a rate limit.
5. Enforce business rules and permitted state transitions.
6. Execute a transaction or one database RPC when multiple writes must be atomic.
7. Let RLS and database constraints independently reject unauthorised or inconsistent rows.
8. Return a minimal safe response; do not return internal records or secrets unnecessarily.
9. Emit a structured audit/outbox event where required.

Return success only after the durable database commit succeeds. If later moderation or notification work is asynchronous, clearly show the report as submitted/pending review rather than waiting for that downstream job.

## 7. Read path and feed isolation

- Resolve the user's verified area from the protected profile and apply the approved participation-area policy.
- Query only permitted feed rows for that area.
- Apply RLS to the underlying table; a server-side `WHERE` clause alone is not enough.
- Use deterministic cursor pagination, for example `(created_at, id)` ordering and a matching composite index.
- Use a bounded page size. Never load the full feed.
- Return explicit DTOs containing only fields the view needs.

### Caching

Default to private/no shared caching for authenticated, area-scoped feeds and profile data unless the cache key is demonstrably partitioned by the verified identity/tenant scope and a cross-user leak test exists. Do not mark authenticated personalised responses as publicly cacheable.

Safe early cache candidates are static assets and public, non-personal reference data such as state/LGA names. If public aggregate statistics are introduced, make them separately queried, anonymised and reviewed for re-identification risk.

Do not assume a generic `s-maxage` header is enough to isolate tenants or verified areas. Document the complete cache key, bypass rules and invalidation strategy before enabling shared caching.

## 8. Asynchronous work

The first text-report flow should commit synchronously. Do not add a queue merely because the long-term ambition is large scale.

When durable asynchronous work becomes necessary, use an outbox pattern:

- Write the business row and outbox event in the same database transaction.
- A worker claims pending events safely and processes them idempotently.
- Record attempts, next retry time, completion and terminal failure.
- Use bounded retries and a dead-letter/manual-recovery path.
- Never lose a committed report because notification or moderation processing failed.

Candidates for async work: notifications, attachment processing, moderation review assistance, analytics aggregation and external institution integrations. Any external AI moderation requires separate privacy approval.

## 9. Rate limiting and abuse controls

Start with a small, atomic server/database-backed limiter for authenticated user actions if traffic warrants it. A PostgreSQL function with an atomic update can prevent race conditions for per-user limits. If a hosted limiter is later proposed, evaluate its free-tier and cost constraints first.

- Apply limits to sign-in/verification attempts and report/comment creation.
- Use authenticated user ID for per-account limits.
- Use IP limits only when the deployment platform provides a trusted client IP header; never trust arbitrary client-supplied `X-Forwarded-For` values.
- Log limited events without retaining excessive personal data.
- Return HTTP 429 with a retry hint where appropriate.

## 10. Database performance

Initial indexes should support actual query patterns, especially:

- `engagements(scope_area_id, moderation_status, created_at DESC, id DESC)` where applicable.
- `engagements(author_id, created_at DESC)` for account history.
- `engagement_comments(engagement_id, created_at, id)`.
- `engagement_events(engagement_id, created_at, id)`.

Use `EXPLAIN (ANALYZE, BUFFERS)` against realistic data before changing indexes. Avoid premature partitioning. Partition only when measured table size, query plans, maintenance or retention requirements justify the operational complexity.

## 11. Scale and service objectives

The first deployment is a constrained pilot, not a “millions of concurrent users” launch. Define and measure:

- p50/p95/p99 read and write latency.
- database CPU, memory, connection pressure and slow queries.
- error rate, auth failures, rate-limit events and queue age (if a queue exists).
- active users, feed page size and report creation rate.
- backup/restore success and recovery objectives.

Set an SLO only after a baseline and operational plan exist. A 99.99% election-period target requires architecture, capacity, support coverage and budget that a free-tier prototype cannot be assumed to provide.

## 12. Deployment and environment separation

- Separate local development, preview/test and production Supabase projects/environments.
- Never use real citizen identity data in development, screenshots, tests or seed files.
- Use environment-specific keys. Browser-exposed publishable keys may be public; service-role/secret keys must remain server-only.
- Apply migrations through a reviewed pipeline.
- Confirm backup/restore and account recovery before onboarding real users.
- Review provider free-tier limits, data location, subprocessors, transfer terms and availability before production use.


## 13. Public officeholder directory and history

Treat the civic directory as a separate read-oriented domain backed by curated, sourced, effective-dated records. The server resolves the user's verified area to the current relevant jurisdictions, then queries verified office terms for those jurisdictions. Do not derive the directory from user-entered location strings or candidate lists.

Public read access may be enabled for published directory records, but create/update/delete must be restricted to authorised data stewards. Draft/provisional/disputed data and reviewer notes must not leak through public queries. Historical detail and source lists are fetched on demand; the feed uses a small bounded query for current officeholders only.

The ingestion path is deliberately curated for the MVP: source capture → draft record → validation → human review → publish. Scrapers or AI extraction may prepare draft suggestions only; they must never promote an incumbent or history claim directly to verified. Use effective dates, date precision, source references, last-verified and review-due timestamps. Distinguish office not created, institution suspended, and record not found.

See [CIVIC_DIRECTORY.md](CIVIC_DIRECTORY.md) for domain rules, source hierarchy, history semantics, query requirements and tests.

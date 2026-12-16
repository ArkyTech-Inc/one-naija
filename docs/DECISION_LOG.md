# Architecture Decision Log — One Naija

This file records decisions that materially affect the product, architecture, data model, security, user experience or operating cost. Update it when a decision is approved. Do not silently change a decision in code.

## Current decisions

### DEC-001 — Supabase Auth is the sole auth provider

- **Status:** Accepted
- **Decision:** Use Supabase Auth for account authentication and session integration. Do not add Clerk or another identity provider without a new decision.
- **Reason:** Keeps authentication and PostgreSQL RLS integrated and avoids unnecessary identity-provider complexity for the MVP.

### DEC-002 — LGA is the MVP participation boundary

- **Status:** Accepted
- **Decision:** The first citizen feed and permitted interactions are restricted to an eligible citizen's server-assigned verified LGA. Eligibility is defined by DEC-018. FCT Area Council participation is not included until separately decided.
- **Reason:** Establishes a manageable pilot and validates the core geographic participation proposition.

### DEC-003 — Identity verification is an external approved integration

- **Status:** Accepted as a constraint; provider unresolved
- **Decision:** A format check or hash is not identity verification. Production NIN collection/verification remains disabled until a lawful, authorised verification route and privacy assessment are in place.
- **Reason:** Avoids building a false security property and minimises high-risk identity data.

### DEC-004 — Physical geography and representation jurisdictions are separate

- **Status:** Accepted
- **Decision:** Model State/LGA/Ward/Polling Unit as physical geography. Model federal constituency, senatorial district, state constituency and institutional responsibilities as separate jurisdictions linked to geographic units.
- **Reason:** Representation boundaries do not always map one-to-one to an LGA.

### DEC-005 — LGA-wide reports do not require a fake polling unit

- **Status:** Accepted
- **Decision:** `polling_unit_id` is nullable for an LGA-wide report. A non-null polling unit must be verified to belong to the report's LGA.
- **Scope note:** The generic report-scope field is proposed as `scope_area_id`. A whole verified-area report has no Polling Unit; exact eligible area types and finer-location support remain approval gates.
- **Reason:** Avoids synthetic “General LGA” data and preserves correct geographic semantics.

### DEC-006 — RLS is mandatory for exposed application tables

- **Status:** Accepted
- **Decision:** Use server-side authorisation plus PostgreSQL RLS, constraints and grants. Every operation has explicit policies and tests.
- **Reason:** Frontend and server-only checks alone are insufficient as a database access boundary.

### DEC-007 — No premature Redis, queues or partitioning

- **Status:** Accepted
- **Decision:** Start with bounded queries, indexes, atomic database operations and simple rate limits. Add distributed components only after measurement and an approved cost/operations review.
- **Reason:** Keeps the free/low-cost pilot understandable and maintainable.

### DEC-008 — OpenStad is a design reference, not a template to clone

- **Status:** Accepted
- **Decision:** Adapt clear civic information architecture, simple navigation, modular content and restrained presentation. Create a distinct One Naija brand and UI.
- **Reason:** Preserve fit to One Naija's users and avoid copying another product's assets or identity.

### DEC-009 — Public website and authenticated platform are distinct experiences

- **Status:** Accepted
- **Decision:** The root route `/` is a complete public landing page explaining One Naija's purpose, MVP features, how it works, trust/privacy approach and account entry points. The authenticated civic application lives under `/app/*` with its own navigation and protected layout.
- **Account flow:** Sign-up creates an Auth account and requires confirmed email before sign-in. Account creation alone never grants verified feed access. Eligible sign-in may default to `/app/feed` only after server-side eligibility is established; `/app/dashboard` is a separate overview and `/app` redirects to `/app/feed`.
- **Reason:** Visitors need to understand the platform before registering, and public information architecture should not be conflated with authenticated civic workflows.
- **Consequences:** Public, auth/onboarding and app layouts are separate; route guards and every protected server operation still enforce account/eligibility checks.

## Decision record template

Copy this block for each new decision:

```markdown
### DEC-XXX — Short decision title

- **Status:** Proposed | Accepted | Rejected | Superseded
- **Date:** YYYY-MM-DD
- **Decision owner:**
- **Context:** What problem or constraint requires a decision?
- **Options considered:** List realistic alternatives.
- **Decision:** State the selected option precisely.
- **Consequences:** Include technical, security, UX, privacy, cost and operational effects.
- **Revisit when:** Define evidence or conditions that could change the decision.
- **References:** Link official docs, research or legal advice.
```


### DEC-010 — Sourced public officeholder directory and history

- **Status:** Accepted
- **Date:** 2026-12-13
- **Decision:** One Naija includes a compact directory of relevant public officeholders for the user's verified area, with an on-demand historical office/representation timeline and civic education. The MVP scope is elected/appointed public officeholders relevant to the area, not all career civil servants.
- **Data standard:** Every published current or historical claim requires provenance, effective dates/date precision, verification status and a last-verified timestamp. Public information is not automatically accurate or machine-readable; a curated human-reviewed dataset is the MVP approach. Automated extraction may prepare drafts only.
- **History standard:** Model the existence and boundaries of offices/jurisdictions separately from officeholder terms. A missing record is not proof that no office existed. Explicitly represent not-yet-created, suspended, abolished and transition periods when sourced.
- **UI:** Feed/dashboard display a compact representative summary; detailed history and sources load on demand. No bulky cards, political ranking, party-colour coding or unsupported performance scoring.
- **Reason:** Users should understand who represents their area and the historical context of those offices without compromising trust or overwhelming the reporting experience.
- **Consequences:** Adds civic-directory data entities, provenance workflow, effective-dated geographic mappings, admin review and periodic verification operations. Initial coverage may be partial by design and must say so.
- **Revisit when:** A reliable official machine-readable dataset/API or verified institutional integration becomes available; new tiers of office are approved for product scope.
- **References:** `docs/CIVIC_DIRECTORY.md` and `docs/REFERENCE_SOURCES.md`.

### DEC-011 — Focus indicator and navy-surface text tokens

- **Status:** Accepted
- **Date:** 2026-12-13
- **Decision owner:** Project owner
- **Context:** `--color-focus` (`#F4B400`) has a contrast ratio of about 1.85:1 against `#FFFFFF` and 1.69:1 against `#F3F5F7`, below the 3:1 required for focus indicators and UI components by WCAG 2.2 AA (1.4.11).
- **Options considered:** Keep yellow everywhere; darken the yellow; use navy on light surfaces and keep yellow for navy surfaces.
- **Decision:** Keyboard focus is a 3px navy (`--color-primary`) outline with a 3px offset on light surfaces (13.5:1 on white, 12.4:1 on `#F3F5F7`). On navy surfaces (class `on-primary`) the outline is `--color-focus` (7.3:1 on `#002D62`). `--color-focus` itself is unchanged. A derived token, `--color-on-primary-muted` (`#D1D5DB`, 9.2:1 on navy), is added for secondary text on navy surfaces.
- **Consequences:** Every navy band must use the `on-primary` class (the `Section` component does this with `tone="primary"`). Contrast was calculated with the WCAG 2.x formula; it should be re-checked with a tool if tokens change. Note that `--color-border` (`#D1D5DB`, 1.47:1 on white) is suitable for decorative dividers only. Form-control borders will need a darker value when forms are built.
- **Revisit when:** User testing or a design-token change affects contrast.
- **References:** WCAG 2.2 SC 1.4.11 Non-text Contrast; `docs/DESIGN.md`.

### DEC-012 — Light theme only for the MVP

- **Status:** Accepted
- **Date:** 2026-12-13
- **Decision owner:** Project owner
- **Context:** The `create-next-app` scaffold included a `prefers-color-scheme: dark` palette. `docs/DESIGN.md` defines a light palette only.
- **Decision:** The MVP is light mode only. The dark-mode block was removed and `color-scheme: light` is set.
- **Consequences:** No dark-mode tokens or testing are needed for the MVP.
- **Revisit when:** A dark palette is designed and contrast-tested.

### DEC-013 — Landing page milestone: navigation, placeholders and tooling

- **Status:** Accepted
- **Date:** 2026-12-13
- **Decision owner:** Project owner
- **Context:** The landing page links to routes whose features are not built.
- **Decision:**
  - `/auth/sign-in` and `/auth/sign-up` are static notice pages (not indexed) stating that authentication is not available. They contain no forms and no simulated authentication.
  - Landing-page navigation uses on-page anchors (How it works, Public offices, Privacy and trust, FAQ). There are no links to About, Terms, Help, Contact or a privacy page until those pages exist.
  - The footer is neutral: no ownership, contact details, legal claims or year.
  - Privacy and trust content describes intended design principles only, and the page states that accounts, identity verification and constituency verification are not operational.
  - The scaffold's Geist Google font and boilerplate SVGs are removed in favour of the system font stack in `docs/DESIGN.md`.
  - `package.json` gains `"typecheck": "next typegen && tsc --noEmit"`. `next typegen` is required because `LayoutProps` is generated by Next.js. No testing dependencies are added; Playwright and axe are deferred to the testing milestone.
- **Consequences:** Public pages (About, Terms, Privacy, Help, Contact) and their footer/header links are added when real content exists. Anchors on `/` are not available from other pages.
- **Revisit when:** Public information pages and real authentication are built.

### DEC-014 — Navy and restrained teal visual refinement

- **Status:** Superseded by DEC-025
- **Date:** 2026-12-14
- **Decision owner:** Project owner
- **Context:** The Phase 1 landing page and application shell were structurally complete but visually plain, and the design needed stronger section distinction without replacing the working page composition.
- **Decision:** Retain deep navy as the primary brand/action colour. Add restrained teal, pale-teal, warm-neutral and strong-border tokens for secondary accents and section differentiation. Use one or two locally hosted, licensed Nigerian-context photographs on the public landing page only. Do not add gradients, shadows, glass effects or decorative illustrations.
- **Consequences:** Public page composition gains stronger hierarchy while retaining the existing section order. Photography and source/licence metadata are centrally recorded in `docs/ASSET_SOURCES.md`. Status, border and focus combinations must be contrast-validated.
- **Revisit when:** User testing identifies readability or cultural-context concerns, or a replacement asset with stronger licensing and attribution documentation is approved.

### DEC-015 — National geography reference and dependent registration fields

- **Status:** Accepted
- **Date:** 2026-12-14
- **Decision owner:** Project owner
- **Context:** Registration needs location context nationally, while identity verification remains unimplemented.
- **Decision:** Cover all 36 states, the FCT and all 774 catalogued administrative areas (768 state LGAs and six FCT Area Councils). Use `State / FCT` and `LGA / Area Council`. Maintain FCT rows as `area_council` records. Use an asynchronous `GeographyProvider` with `getStates()` and `getLgasByStateId()` from the beginning. The local provider is replaceable without rewriting the registration form.
- **Consequences:** The catalog is source-attributed and versioned locally. Selection remains non-authoritative and cannot verify residency or unlock a feed. Future Supabase reference tables must use reviewed source data.
- **Revisit when:** An authoritative Nigerian dataset, official codes or boundary review is approved.
- **References:** `docs/DATA_MODEL.md`

### DEC-016 — Next.js 16 proxy and authorization boundaries

- **Status:** Accepted
- **Date:** 2026-12-14
- **Decision owner:** Project owner
- **Decision:** Backend preparation will use Next.js 16 `proxy.ts`, not deprecated `middleware.ts`. `proxy.ts` may route or forward session context but is never the authorization boundary.
- **Consequences:** Server-side DAL functions resolve identity and eligibility, while PostgreSQL RLS independently enforces row access. This decision does not authorize application Auth or `proxy.ts`; the separately approved Milestone 1 scope in DEC-019 authorizes only a local read-only geography database and its migrations.
- **Revisit when:** Supabase SSR integration is approved for implementation.

### DEC-017 — Generic administrative-area reference model

- **Status:** Accepted in principle — schema and migration require separate review
- **Date:** 2026-12-14
- **Context:** The local catalog contains 768 state LGAs and six FCT Area Councils. Treating all 774 records as LGAs makes the `LgaOption`/`area_council` distinction and the proposed `verified_lga_id` relationship inconsistent.
- **Options considered:** Keep separate `lgas` and Area Council reference tables; or use one typed administrative-area reference table with explicit parent relationships.
- **Decision:** Adopt the generic `administrative_areas` model in principle, with explicit area types and validated parent relationships. Preserve existing catalogue IDs through stable source-key mappings. Keep representation jurisdictions separate. Verified geography remains nullable until an approved process establishes it.
- **Compatibility:** Preserve the existing catalog IDs and `getLgasByStateId` provider API for now; expose the generic `AdministrativeAreaOption` type while retaining `LgaOption` as a compatibility alias.
- **Consequences:** Correctly models FCT Area Council records and permits a later stable mapping from local IDs to database UUIDs. State LGAs remain the initial participation boundary; FCT Area Council participation requires a separate decision. Table/relationship constraints and all migration SQL remain subject to review. This decision does not authorize a migration.
- **Revisit when:** A reviewed official source or implementation-level schema decision changes the model.
- **References:** [DATA_MODEL.md](DATA_MODEL.md) and [BACKEND_ARCHITECTURE_SPEC.md](BACKEND_ARCHITECTURE_SPEC.md).

### DEC-018 — Initial citizen reporting eligibility

- **Status:** Accepted
- **Date:** 2026-12-14
- **Context:** The first reporting release needs an explicit trust boundary without introducing multiple reporting classifications.
- **Decision:** Only verified citizens may submit formal civic reports. A verified citizen must have an active authenticated account, approved identity verification through an authorized process, approved geographic verification, a non-null server-assigned verified LGA, and no active suspension or other access restriction. Identity and geographic verification remain independent; neither alone grants reporting access. The same combined eligibility is required for the permitted local feed.
- **Explicit exclusions:** Unverified users cannot submit reports; declared geography and client-supplied verification flags cannot establish eligibility; anonymous reporting is not allowed; NIN must not be collected, stored, or hashed.
- **Geographic scope:** State LGAs remain the initial participation boundary. FCT Area Council participation requires its own explicit decision.
- **Security consequences:** Resolve eligibility and authorship server-side and enforce access through the DAL and PostgreSQL RLS. Keep report history immutable and moderation separate from case status. Missing, pending, failed, suspended, conflicting, or otherwise restricted states fail closed for feed and reporting access.
- **Implementation boundary:** This decision does not authorize a Supabase integration, migration, or identity-verification provider. Verification remains unavailable until its legal, provider, and privacy gates are satisfied.
- **Revisit when:** New evidence warrants a formal architecture decision; do not reopen during database implementation by default.
- **References:** [BACKEND_ARCHITECTURE_SPEC.md](BACKEND_ARCHITECTURE_SPEC.md), [SECURITY_PRIVACY.md](SECURITY_PRIVACY.md), [ARCHITECTURE.md](ARCHITECTURE.md), and [DATA_MODEL.md](DATA_MODEL.md).

### DEC-019 — Local geography foundation and current-snapshot memberships

- **Status:** Accepted for local/test implementation only
- **Date:** 2026-12-14
- **Decision owner:** Project owner
- **Context:** The approved generic administrative-area model needs a minimal, read-only database foundation while the upstream source lineage, licensing, authoritative completeness, and record-level crosswalk remain unresolved. The current catalog contains no sourced boundary-validity dates.
- **Options considered:** Defer all database implementation until source rights and effective dates are resolved; or build a local/test-only seed from the existing application catalogue, preserving its IDs and recording provenance limitations explicitly.
- **Decision:** Implement the four geography reference/provenance tables, local Supabase setup, current catalogue seed, read-only public access, server-side provider, and database/API tests for local development. Store each membership as a current snapshot with at most one parent per child. Do not invent validity dates. Preserve the existing application IDs as unique `source_key` values and keep FCT distinct from State.
- **Explicit limits:** This is not approval of the source as authoritative, not legal clearance, and not approval for production seeding or deployment. Do not import the comparison-only temikeezy dataset, fabricate Ward/Polling Unit rows, configure application Auth, collect/hash NIN, implement identity/geographic verification, or build reporting.
- **Consequences:** All seeded provenance rows identify only the One Naija application snapshot and leave upstream source keys, URL, and licence unset. Source lineage and reuse rights remain unresolved. Effective-dated administrative membership is deferred until supported by reviewed source dates and a separate migration decision.
- **Revisit when:** A qualified source/licensing review is complete, authoritative records and a complete source-key crosswalk are available, or temporal membership requirements are approved.
- **References:** [BACKEND_ARCHITECTURE_SPEC.md](BACKEND_ARCHITECTURE_SPEC.md), [DATA_MODEL.md](DATA_MODEL.md), [REFERENCE_SOURCES.md](REFERENCE_SOURCES.md), and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

### DEC-020 — Public geography API caching and abuse controls

- **Status:** Accepted
- **Date:** 2026-12-15
- **Decision owner:** Project owner
- **Context:** The State/FCT and administrative-area endpoints serve identical, public, read-only reference data. With Supabase configured, uncached requests can cause repeated upstream queries.
- **Decision:**
  - Successful geography responses use `Cache-Control: public, max-age=300, s-maxage=3600, stale-while-revalidate=86400`.
  - Errors and empty results for unknown jurisdiction IDs use `Cache-Control: no-store`.
  - The area endpoint accepts only catalogue-shaped lowercase IDs containing letters, digits and hyphens, up to 100 characters.
  - No application-level rate limiter is added to these read-only endpoints. Abuse protection is delegated to the hosting platform (WAF or platform rate limiting), which must be reviewed when deployment is selected.
- **Consequences:** Cached geography can remain stale for up to 24 hours while revalidation occurs. These headers must not be reused for authenticated or personalised responses. The exception applies only to these public geography GET endpoints.
- **Revisit when:** A hosting platform is chosen, a hosted Supabase project is used by deployed environments, or traffic/quota data indicates abuse.
- **References:** [ENGINEERING_STANDARDS.md](ENGINEERING_STANDARDS.md) §5, [ARCHITECTURE.md](ARCHITECTURE.md) §7, DEC-019.

### DEC-021 — Email confirmation required for account sign-in

- **Status:** Accepted
- **Date:** 2026-12-15
- **Decision owner:** Project owner
- **Context:** The hosted non-production Supabase sandbox needs a clear account trust boundary before profile access.
- **Decision:** Require confirmed email addresses for account sign-in. Configure Supabase Auth to require email confirmation and allow only the application's fixed `/auth/callback` redirect. The application rejects a sign-up result that returns an immediate session, which indicates email confirmation is disabled.
- **Consequences:** Supabase project settings and the allowed redirect URL are part of setup and must be verified independently of application code. A confirmed email proves control of an email inbox only; it does not establish identity, residency or reporting eligibility.
- **Revisit when:** A different account-confirmation policy is formally approved.
- **References:** [SECURITY_PRIVACY.md](SECURITY_PRIVACY.md), [BACKEND_ARCHITECTURE_SPEC.md](BACKEND_ARCHITECTURE_SPEC.md), and Supabase Auth email-confirmation documentation.

### DEC-022 — Keep one current declared-geography claim

- **Status:** Accepted
- **Date:** 2026-12-15
- **Decision owner:** Project owner
- **Context:** Account creation collects a location selection, but no approved geographic verification process exists.
- **Decision:** Persist at most one current unverified claim in `declared_geography_claims`, keyed by the Auth user's ID. The owner may read and replace only their own claim. Do not retain claim history or verification evidence. Retain the latest claim until the user changes it or requests account deletion; account deletion cascades to the claim.
- **Security and privacy consequences:** The claim is not a verification request, verified location or authorization source. It cannot grant feed/report access. Auth metadata is cleared after the profile/claim rows are provisioned. The area may still be personal data when linked to an account.
- **Revisit when:** An approved geographic verification workflow, retention schedule or deletion policy requires a different design.
- **References:** [DATA_MODEL.md](DATA_MODEL.md), [SECURITY_PRIVACY.md](SECURITY_PRIVACY.md), and [BACKEND_ARCHITECTURE_SPEC.md](BACKEND_ARCHITECTURE_SPEC.md).

### DEC-023 — Use `profiles.user_id` as the Auth primary key

- **Status:** Accepted
- **Date:** 2026-12-15
- **Decision owner:** Project owner
- **Context:** Existing documents disagreed between `profiles.id` and `profiles.user_id`.
- **Decision:** Use `profiles.user_id` as both the profile primary key and a cascading foreign key to `auth.users.id`. Do not add a separate profile UUID.
- **Consequences:** Profile and claim ownership checks use the same server-verified Auth subject. User-facing requests cannot choose or change that subject.
- **Revisit when:** A formally approved identity model changes the one-profile-per-Auth-user relationship.
- **References:** [DATA_MODEL.md](DATA_MODEL.md) and [BACKEND_ARCHITECTURE_SPEC.md](BACKEND_ARCHITECTURE_SPEC.md).

### DEC-024 — Provide an isolated local civic demo

- **Status:** Accepted
- **Decision owner:** Project owner
- **Context:** The product owner wants a complete frontend demonstration before the identity-verification route and formal reporting backend are ready.
- **Decision:** Permit a clearly labelled simulation only when `ONE_NAIJA_DEMO_MODE=true`, `NODE_ENV=development`, and `APP_URL` is an HTTP localhost origin. Confirmed-email sign-in may enter this demo; it does not mark identity or geography verified and does not change DEC-018 or authorize real civic access.
- **Demo boundary:** Fictional sample feed items and user-created demo reports/status changes are browser-local only, scoped by the server-resolved Auth subject as a convenience, and never written to Supabase or sent to authorities. Local storage is not an authorization boundary and is not suitable for sensitive or real report data. Production and non-local origins remain fail-closed.
- **Directory scope:** The intended demo directory shows source-reviewed Governor/Deputy Governor records for the user's declared State only. The FCT is not a State and must not be assigned a Governor/Deputy Governor. Names are not published without source references and review dates.
- **Consequences:** Demo content and status transitions must be visibly labelled fictional. Email confirmation proves inbox control only. Verified profile fields, eligibility checks and formal reporting policies remain unchanged.
- **Revisit when:** The demo is removed, an approved production verification route is implemented, or demo data handling changes.
- **References:** [SECURITY_PRIVACY.md](SECURITY_PRIVACY.md), [PRODUCT_SPEC.md](PRODUCT_SPEC.md), and [FRONTEND_UX.md](FRONTEND_UX.md).

### DEC-025 — Forest-green civic visual system

- **Status:** Accepted
- **Date:** 2026-12-16
- **Decision owner:** Project owner
- **Context:** The current compact navy/teal visual language does not match the approved landing-page inspiration. The public website and demo dashboard need a more welcoming, recognisable civic identity while retaining accessibility and product trust.
- **Options considered:** Keep the existing square navy interface; adopt the supplied image's full charity-site styling; or adapt its forest-green, yellow-action and pastel-surface cues to One Naija's civic content.
- **Decision:** Adopt a One Naija-owned visual system: deep forest-green primary surfaces, navy text/action/focus contrast, yellow primary CTAs and focus rings on dark surfaces, light natural canvas, pastel feature surfaces, generously rounded content panels/cards, and pill-shaped primary CTAs. Use a distinct mobile-first landing composition rather than simply shrinking the desktop hero. Extend the palette and panel hierarchy to the local demo dashboard.
- **Accessibility and content constraints:** On light surfaces, use navy focus outlines; on forest-green/navy surfaces, use yellow focus outlines. Yellow CTA backgrounds use navy text. Validate all semantic foreground/background pairs for WCAG 2.2 AA before release. Preserve visible labels, 44px target heights, readable status text, reduced-motion support and narrow viewport usability. Do not copy the reference site's words, assets, metrics, or charity claims; One Naija must not add unsupported statistics or political signalling.
- **Imagery:** Keep the existing asset registry. The currently approved 2008 Lagos photograph may fill the landing hero slot only with visible attribution and its CC BY-SA 2.0 link. Future Nigerian-photo slots must specify intended subject, placement, desktop/mobile crop, source, creator, licence, modification status and attribution before an image is added. Do not substitute generic stock/AI imagery or treat a placeholder as an actual One Naija pilot.
- **Consequences:** Supersedes the 2–4px maximum-radius and no-pill-button constraints in `docs/DESIGN.md` for the public site and demo application. Functional fields and controls use a comfortable rounded-control radius; coherent sections/cards use larger radii. Existing route, privacy, verification, RLS and demo-data boundaries remain unchanged.
- **Revisit when:** Contrast or usability testing identifies problems, or product research establishes a clearer user-tested visual direction.
- **References:** [DESIGN.md](DESIGN.md), [FRONTEND_UX.md](FRONTEND_UX.md), and the owner-provided landing-page inspiration image.

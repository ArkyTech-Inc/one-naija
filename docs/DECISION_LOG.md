# Architecture Decision Log — One Naija

This file records decisions that materially affect the product, architecture, data model, security, user experience or operating cost. Update it when a decision is approved. Do not silently change a decision in code.

## Current decisions

### DEC-001 — Supabase Auth is the sole auth provider

- **Status:** Accepted
- **Decision:** Use Supabase Auth for account authentication and session integration. Do not add Clerk or another identity provider without a new decision.
- **Reason:** Keeps authentication and PostgreSQL RLS integrated and avoids unnecessary identity-provider complexity for the MVP.

### DEC-002 — LGA is the MVP participation boundary

- **Status:** Accepted
- **Decision:** The first citizen feed and permitted interactions are restricted to the user's verified LGA.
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
- **Account flow:** Sign-up creates an Auth account, then routes through email confirmation where enabled and eligibility onboarding. Sign-up alone never grants verified feed access. Eligible sign-in defaults to `/app/feed`; `/app/dashboard` is a separate overview and `/app` redirects to `/app/feed`.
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

- **Status:** Accepted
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
- **Consequences:** Server-side DAL functions resolve identity and eligibility, while PostgreSQL RLS independently enforces row access. This milestone does not add Supabase, Auth, proxy.ts, migrations or secrets.
- **Revisit when:** Supabase SSR integration is approved for implementation.

### DEC-017 — Proposed generic administrative-area reference model

- **Status:** Proposed — approval required before database implementation
- **Date:** 2026-12-14
- **Context:** The local catalog contains 768 state LGAs and six FCT Area Councils. Treating all 774 records as LGAs makes the `LgaOption`/`area_council` distinction and the proposed `verified_lga_id` relationship inconsistent.
- **Options considered:** Keep separate `lgas` and Area Council reference tables; or use one typed administrative-area reference table with explicit parent relationships.
- **Recommendation:** Use `administrative_areas` with stable source keys, an `area_type`, and validated parent relationships. Point a future verified-membership relationship to an administrative-area row constrained to `lga` or `area_council`. Keep representation jurisdictions separate.
- **Compatibility:** Preserve the existing catalog IDs and `getLgasByStateId` provider API for now; expose the generic `AdministrativeAreaOption` type while retaining `LgaOption` as a compatibility alias.
- **Consequences:** Correctly models FCT membership and permits a later stable mapping from local IDs to database UUIDs. The current schema proposal remains unchanged until this decision is accepted; no migration is authorised by this proposal.
- **Revisit when:** The product owner approves or rejects the proposed future database model.
- **References:** `docs/DATA_MODEL.md`, `docs/FRONTEND_UX.md`, and `docs/THIRD_PARTY_NOTICES.md`.

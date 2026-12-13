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

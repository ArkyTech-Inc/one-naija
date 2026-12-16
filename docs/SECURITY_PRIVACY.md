# Security and Privacy — One Naija

## 1. Security posture

One Naija handles account credentials, a person's verified geographical membership and potentially sensitive civic content. Treat it as a high-trust application. Security and privacy requirements apply from the first prototype; they are not a later hardening sprint.

This document is an engineering baseline, not legal advice. Obtain qualified Nigerian data-protection and identity-verification advice before production onboarding.

## 2. Identity verification and NIN — release blocker

### What must not be built

- Do not treat an 11-digit regex as proof that a NIN is valid or belongs to the user.
- Do not treat SHA-256 or another client-side hash as identity verification.
- Do not collect a real NIN merely because the application has a text field for it.
- Do not store raw NIN, NIN images, screenshots or full provider payloads in application tables, logs, analytics, error reports or test fixtures.
- Do not call unofficial NIMC endpoints, scrape identity systems, reverse engineer a private integration or claim NIMC approval without evidence.
- Do not set `verification_status = 'verified'` because a user selected an LGA or passed a client check.

### Required verification design

Before production identity onboarding:

1. Establish the precise lawful purpose and lawful basis for identity verification and LGA assignment.
2. Confirm the organisation's authority and the provider's authorisation to perform the relevant verification.
3. Confirm provider terms, permitted attributes, retention, security, data location and transfer/subprocessor arrangements.
4. Complete a Data Protection Impact Assessment and legal review.
5. Define how a verified identity assertion is mapped to the authoritative LGA and how errors/appeals are handled.
6. Store only a minimum result: provider/reference ID, verification state, timestamp and the minimum geographical assertion needed by the product.
7. Document retention, deletion and incident-response responsibilities.

Implement an `IdentityVerificationProvider` adapter boundary. In development, use an unmistakable mock provider with synthetic fixtures. The mock must be impossible to enable in production. In production, missing credentials/provider configuration must fail closed and must not create a verified account.

If a stable duplicate-detection reference is demonstrably necessary, evaluate a server-side keyed HMAC with a protected secret and documented rotation/retention. Do not assume a deterministic digest is anonymous; keyed identifiers can still be personal data.

## 3. Applicable privacy framework

Use the Nigeria Data Protection Act 2023 and current Nigeria Data Protection Commission guidance as the starting point. Do not continue to describe NDPR as the current principal statute. Confirm the current guidance, regulatory status and obligations with a qualified professional.

Civic reports and discussion may reveal political opinions, affiliations or other sensitive details. Identity and location information also create significant harm if exposed or misused. Before onboarding real citizens:

- identify data controller/processor roles and responsibilities;
- identify a valid lawful basis for each processing purpose;
- publish a clear privacy notice and retention schedule;
- perform a DPIA where required and, given the proposed identity/geographic/civic processing, treat a DPIA as a launch prerequisite pending legal assessment;
- define data-subject access, correction, objection, deletion and complaint pathways as applicable;
- review international transfers, hosting location, subprocessors and data residency requirements rather than assuming a blanket localisation rule;
- appoint/engage appropriate privacy and security responsibility for the pilot.

## 4. Authentication and session security

- Use Supabase Auth as the sole application identity provider.
- The current sandbox implementation uses `@supabase/ssr` cookie sessions, a Next.js 16 `proxy.ts` refresh path and server-side `auth.getClaims()` checks. Proxy refreshes cookies only; DAL checks and RLS enforce authorization.
- Require confirmed email for sign-in in the Supabase project configuration. Allow only the fixed `/auth/callback` redirect. Email confirmation proves inbox control only and does not establish civic eligibility.
- Verify claims/user identity server-side using the current official Supabase guidance.
- Do not rely on `getSession()` user data alone for server-side authorisation.
- Protect sign-up, sign-in, password reset and verification flows against abuse and account enumeration.
- Use secure, HttpOnly, SameSite cookies through the supported integration. Do not invent custom token storage.
- For Next.js 16 backend integration, use the current `proxy.ts` convention for request/session routing. Use `proxy.ts` only for fast routing and cookie/session forwarding; never treat it as the authorization boundary.
- Authorization remains in the server-side Data Access Layer and PostgreSQL RLS. Supabase Auth sessions, roles and profile eligibility must be resolved server-side.
- Apply appropriate security headers and a Content Security Policy after checking Next.js requirements.
- Never place service-role/secret keys in a `NEXT_PUBLIC_` variable or browser bundle.
- Server actions validate sign-up/sign-in payloads with Zod. Profile reads use the verified Auth subject; the public client cannot insert profiles or update verified-area columns.
- A declared location is stored as one latest-only owner claim. It is untrusted, may be replaced by its owner, and is never an authorization value. Signup metadata is removed after the database trigger stores the profile and claim.
- The protected profile and account-status page are available to authenticated owners. Feed, dashboard, report and representative routes otherwise redirect to status because identity and geographic verification are not implemented; DEC-024 permits only a separate local browser simulation under its strict development gate.

### Local development demo boundary (DEC-024)

- `ONE_NAIJA_DEMO_MODE=true` is accepted only when `NODE_ENV=development` and the configured application origin is HTTP localhost. This switch is checked server-side; it is not a `NEXT_PUBLIC_` setting.
- The demo is a simulation, not an eligibility grant. Confirmed email proves inbox control only. The profile's verified-area fields remain unchanged and the declared area is used only as unverified display context.
- Demo report data and simulated status transitions are stored in browser local storage, namespaced by the authenticated subject for convenience. Browser storage is user-editable and is not an authorization boundary or durable system of record.
- No demo report, status change, or sample feed item is written to Supabase or sent to a public authority. The interface must label all such content fictional and advise users not to enter real personal/sensitive information.
- The server-side gate must fail closed in production, on HTTPS/remote origins, and when the flag is absent. The protected app layout's notice is persistent while the mode is enabled.
- This exception does not modify DEC-018 or make the real report and verification routes available.

## 5. Authorisation and RLS

Use defence in depth:

1. Server-side session verification.
2. Server-side role and verified-profile resolution.
3. DAL checks on each sensitive operation.
4. PostgreSQL RLS for all exposed tables.
5. SQL constraints and narrow database functions for integrity and state transitions.
6. Automated positive and negative tests.

Key rules:

- The browser cannot set its `user_id`, role, verification status or authoritative area ID.
- A citizen's verified area is resolved from the protected profile and cannot be changed with an ordinary profile update. A declared area is an untrusted claim.
- A formal report INSERT succeeds only for a verified citizen: active authenticated account, approved identity verification, approved geographic verification, non-null server-assigned verified LGA, and no active suspension or other access restriction. The `author_id` must equal `auth.uid()`, and `scope_area_id` must match that verified LGA.
- Identity and geographic verification are independent; neither alone grants feed or reporting access. Missing, pending, failed, conflicting, suspended, or otherwise restricted states fail closed. Anonymous reporting is prohibited.
- State LGAs are the initial participation boundary. FCT Area Council eligibility requires a separate decision.
- A read succeeds only for an eligible caller within the report's authorized area, unless a distinct authorised moderation policy applies.
- Comments and events inherit the parent engagement's area permission.
- Admin/moderator privileges are granted explicitly, checked in the database and audited. Never trust a role field from user-editable profile metadata.
- Use separate policies for SELECT, INSERT, UPDATE and DELETE. Avoid broad `FOR ALL` policies for sensitive tables.
- Restrict update grants to safe columns where appropriate; row-level policy alone does not prevent users from changing a sensitive column on their own row.
- Never use the service-role key for general citizen reads/writes. It bypasses RLS and must be isolated to narrowly scoped trusted workflows.

## 6. Input, output and content security

- Validate every server input against a schema: lengths, enums, IDs, expected formats and allowed state transitions.
- Reject unexpected fields or safely pick allowed fields; prevent mass assignment.
- Render user content as text. Do not inject raw HTML. Sanitise only where rich text is explicitly supported and reviewed.
- Escape output and follow React's safe rendering practices.
- Return generic public errors; log diagnostic details server-side without secrets or identity payloads.
- Add report-abuse, moderation, appeal and audit mechanisms.
- Do not automatically delete a legitimate civic report only because it contains a keyword. Content policy and moderation decisions require context and a recorded reason.

## 7. Rate limiting and abuse

Apply rate limits to authentication attempts, verification attempts, report creation, comments and abuse reports. Start with a simple atomic limiter and tune from pilot data. Do not adopt a paid Redis/Upstash dependency without approval.

Use both account-based and network-based controls where justified. Only use platform-provided trusted IP information. Do not trust a client-supplied IP header. Use idempotency keys where retrying a mutation could create duplicates.

## 8. Upload security (future feature)

Before file uploads are enabled:

- use private storage buckets;
- enforce object ownership and LGA/engagement access policies;
- validate MIME type, file signature, size and allowed extension server-side;
- generate random object keys; never trust original filenames as storage paths;
- use short-lived signed upload/download access;
- scan/process files in a controlled pipeline before serving them;
- strip metadata where appropriate;
- define retention, deletion, abuse and malware response;
- ensure storage policies do not permit cross-area access.

## 9. Audit and monitoring

Log security-relevant events: sign-in abuse, verification state changes, profile-location changes, role changes, moderation actions, RLS denials where observable, repeated rate-limit events and administrative access.

Logs must not contain raw NIN, credentials, tokens, full identity payloads or unnecessary report content. Define retention and access controls. Keep audit trails append-only for privileged actions and issue status transitions.

## 10. Account deletion and anonymisation

Do not implement deletion by writing the string `ANONYMOUS` to a UUID foreign key. Define a legal/operational policy for:

- deleting authentication credentials;
- removing or anonymising profile fields;
- removing identity verification records when retention is not required;
- retaining or deleting reports/comments according to purpose and applicable obligations;
- replacing author references with `NULL` or a dedicated non-identifying attribution where retention is justified;
- retaining immutable status history only as necessary and with personal identifiers minimised.

A deletion workflow must be tested for cascades, foreign keys, storage objects, logs, backups and downstream providers.

## 11. Threat model checklist

| Threat | Minimum control |
|---|---|
| Cross-area access | Verified profile resolution, RLS read/write policies and cross-area negative tests. |
| IDOR / guessed UUID | Authorisation on every read/mutation; opaque IDs are not access control. |
| User changes own verified area | Column grants, narrow profile updates and trusted verification workflow. |
| Fake identity | Authorised verification provider; fail closed; no format-only verification. |
| Raw identity leak | Data minimisation, no raw NIN storage/logging, secret handling and access audit. |
| Privilege escalation | Explicit role grants, database checks, audited privileged operations. |
| Spam/flooding | Atomic rate limits, content reporting, moderation and abuse monitoring. |
| XSS/injection | Validated input, escaped text output, safe query APIs and no raw HTML. |
| Cache leakage | Private personalised responses; documented cache keys; cross-user cache tests. |
| Malicious upload | Private storage, size/type/signature checks, scanning and signed access. |
| Insider abuse | Least privilege, scoped moderator access, audit records and periodic review. |
| Data loss | Backups, restore drills, migration review and deletion safeguards. |

## 12. Public directory data integrity and editorial security

Public officeholder records are not private citizen records, but integrity and provenance still matter because an incorrect officeholder listing can mislead users and damage trust.

- Public users may read published civic directory data only.
- Directory creation, editing, approval, import and deletion are restricted to explicit data-steward/admin permissions and must be audited.
- Draft, provisional, disputed and reviewer-only metadata must not leak through public queries unless the UI intentionally exposes a clearly qualified public status.
- Every public term/event must have source references and a review status. Do not allow a public client to submit arbitrary source URLs as verified evidence.
- A user correction creates a review request; it does not mutate the underlying person, office, term, mapping or source record.
- AI-generated extraction, web scraping and third-party datasets are untrusted input. They may produce draft suggestions only. Human review is required before publication.
- Never publish unverified phone numbers, home addresses, personal email addresses or other private contact data. Prefer official institutional contact channels.
- Preserve the correction history and prior source assertions when a term or mapping is revised. Do not silently overwrite a disputed claim.
- Ensure current officeholder reads are bounded to the user's resolved geography/jurisdictions and only retrieve published records. Full history is a separate query.

See `docs/CIVIC_DIRECTORY.md` for the source hierarchy, review statuses, term precision and freshness rules.

# Engineering Standards — One Naija

## 1. Repository and package discipline

- Inspect the existing repository before scaffolding or changing its structure.
- Use the package manager indicated by the existing lockfile. If starting from an empty repository, choose one package manager and commit only its lockfile.
- Use compatible stable releases at the time of setup. Record runtime and major dependency versions in the README or project metadata.
- Do not upgrade major dependencies as part of an unrelated feature.
- Avoid duplicate packages for the same concern.
- Prefer maintained dependencies with clear licences and active security support.
- No new paid service or dependency without approval.

## 2. TypeScript and React

- Enable strict TypeScript settings.
- Avoid `any`, unsafe casts and non-null assertions where a proper type/narrowing is available.
- Model domain states as unions/enums, not arbitrary strings.
- Keep component props narrow and typed.
- Prefer composition and small components over monolithic page components.
- Use Server Components by default. Client Components must have a clear reason: local interactivity, browser APIs or client-only integration.
- Keep server-only dependencies, secrets and database access out of client import graphs. Use an explicit server-only guard where appropriate.
- Avoid global state management until multiple parts of the UI genuinely need shared client state.

## 3. Next.js application structure

Suggested structure (adapt to the scaffolded app and keep one consistent convention):

```text
src/
  app/
    (public)/
    (auth)/
    (citizen)/
    api/                 # only when a Route Handler is justified
  components/
    ui/
    layout/
    forms/
    engagement/
  features/
    auth/
    profile/
    engagements/
    moderation/
  lib/
    supabase/
    auth/
    validation/
    rate-limit/
    errors/
  server/
    dal/
    services/
  types/
  styles/
  test/
supabase/
  migrations/
  seed.sql
```

This is a suggested boundary, not a reason to create empty folders. Organise by feature where that improves ownership. Avoid placing all business logic in `app/` route files.

## 4. Data Access Layer

- Create server-only DAL functions for protected reads and mutations.
- DAL functions accept domain inputs, not arbitrary client-supplied authority fields.
- DAL resolves and checks the authenticated user and verified profile for each protected operation.
- Return minimal typed DTOs rather than full database rows.
- Centralise Supabase server-client creation and error handling.
- Do not leak database errors, SQL details or provider responses to the browser.
- RLS remains mandatory even when DAL checks exist.

## 5. Server Actions and Route Handlers

- Use Server Actions for form mutations that naturally belong to the app UI.
- Use Route Handlers when an HTTP API, webhook, file transfer or external client contract is required.
- Treat both as public endpoints.
- Every handler/action must authenticate and authorise restricted data/actions, validate input, apply abuse controls and handle errors safely. Public read-only reference-data routes may omit authentication only when explicitly designated; they still validate input and use the approved platform-level abuse controls.
- Never trust a hidden input for user ID, role, verification status or LGA.
- Verify webhook signatures and implement replay/idempotency protection.
- Choose the runtime supported by the required dependencies; do not force Edge Runtime for branding or theoretical latency.

## 6. Supabase integration

- Use the supported `@supabase/ssr` pattern for server and browser clients.
- Follow the current guide for the installed Next.js version, including any version-specific `proxy.ts`/`middleware.ts` convention.
- Use publishable keys only where intended. Secret/service-role keys are server-only and must not enter client bundles.
- Use generated database types where possible and keep them in sync with migrations.
- Use SQL migrations for all schema, policies, grants, indexes, functions and triggers.
- Do not use a broad service-role client to bypass RLS for normal citizen operations.
- Do not assume multiple supabase-js calls execute within one transaction. Use a transaction-capable database function/RPC for atomic multi-row invariants.

## 7. Validation and errors

- Validate input at the server boundary. Client validation is only for feedback.
- Define one validation schema per domain command and reuse the inferred type where suitable.
- Trim/normalise human-readable text consistently; retain the original only if there is a documented reason.
- Define explicit maximum lengths and allowed enum values.
- Use stable error categories such as `UNAUTHENTICATED`, `FORBIDDEN`, `VALIDATION_ERROR`, `RATE_LIMITED`, `NOT_FOUND` and `INTERNAL_ERROR`.
- Do not expose whether another user's private record exists; avoid IDOR existence leaks.
- Do not swallow unexpected errors. Log a correlation ID and safe diagnostic context.

## 8. Code quality

- Functions should have a single, clear responsibility.
- Keep business rules out of JSX and presentation components.
- Avoid premature abstractions and generic frameworks.
- Avoid commented-out code, TODO-only stubs and placeholder functions that appear complete.
- Add comments for non-obvious invariants and security decisions, not for syntax.
- Use consistent naming and formatting from the repository tooling.
- Keep dependencies and bundle size under review.

## 9. Environment and secrets

Document required environment variables in `.env.example` using placeholders only. Never commit `.env.local`, real keys, provider credentials or production data.

Expected public configuration may include:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Server-only configuration may include a secret key or approved provider credentials only when a feature requires them. Use the current Supabase key model and never expose a secret/service-role value through a `NEXT_PUBLIC_` variable.

## 10. Accessibility and styling implementation

- Use semantic HTML before ARIA.
- Prefer native controls and labels.
- Keep design tokens centralised in CSS variables/Tailwind theme configuration.
- Avoid one-off colour values and arbitrary spacing where a token exists.
- Do not disable focus outlines without providing an accessible replacement.
- Respect `prefers-reduced-motion`.
- Follow `docs/DESIGN.md` and `docs/FRONTEND_UX.md`.

## 11. Database changes

- Write forward-only migrations.
- Add RLS and grants in the same delivery as each exposed table.
- Include comments for complex policies and functions.
- Test both allowed and denied cases.
- Use constraints for domain invariants and indexes for observed query patterns.
- Do not alter a previously applied migration; add a new migration.
- Never seed a real person's NIN, personal profile or report into a shared development database.

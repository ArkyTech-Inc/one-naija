# GitHub Copilot instructions — One Naija

Before making changes, read the root `AGENTS.md` and `docs/ONE_NAIJA_CONTEXT.md`. For the current task, read the applicable canonical documents under `docs/` (especially `SECURITY_PRIVACY.md`, `DATA_MODEL.md`, `DESIGN.md` and `TESTING_QA.md` when relevant).

Follow these non-negotiable rules:

- Use Supabase Auth only; do not introduce Clerk or another auth provider without approval.
- Maintain separate public-site, auth/onboarding and protected-app experiences. The `/` route is a real product landing page with mission, features, how-it-works, privacy/trust content and sign-up/sign-in CTAs. Eligible sign-in defaults to `/app/feed`; `/app/dashboard` is a separate overview.
- The protected feed/dashboard must show a compact, sourced directory of relevant officeholders (LGA executive, State Assembly, House of Representatives, Senator, Governor/Deputy Governor where verified); full history belongs on demand in a separate detail view. Read `docs/CIVIC_DIRECTORY.md`. Never invent names or incumbent status; every published claim requires sources, effective dates and a visible last-verified date. The MVP covers relevant public officeholders, not all civil-service employees.
- Derive the user's verified LGA from the authenticated server-side profile. Never trust client-supplied user IDs, roles, verification flags or target LGAs.
- Enforce access in the server-side Data Access Layer and PostgreSQL RLS. Never weaken RLS to make a feature work.
- Do not collect or hash real NINs or simulate production identity verification. The verification route is a legal/product blocker documented in `docs/SECURITY_PRIVACY.md`.
- Use Next.js App Router and React Server Components by default, strict TypeScript, server-side validation, SQL migrations and focused tests.
- Follow `docs/DESIGN.md`: clean, responsive, text-first civic UI; no decorative gradients, shadows, glassmorphism, emoji, arbitrary illustration or unnecessary animation.
- Do not introduce paid services or unnecessary dependencies without approval.
- Inspect the existing code and package versions before changing them. Keep changes focused. Run relevant checks and report exact results; never claim tests passed if they were not run.

For tasks that conflict with the canonical documents, identify the conflict and propose a decision instead of silently changing the architecture.

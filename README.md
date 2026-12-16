# One Naija

One Naija is a civic reporting and engagement product in development. This repository contains the public product website, Supabase email-confirmed account access, a protected own-profile/onboarding area and a read-only geography foundation. Identity and geographic verification are not implemented. A clearly labelled local demo can simulate the civic feed and browser-local report flow without changing that verification boundary.

## Requirements

- Node.js 22 or later.
- npm.
- Docker Desktop or another Docker-compatible container runtime only when running the optional local Supabase stack. It is not required to use a hosted non-production Supabase sandbox.

## Connect the non-production Supabase sandbox

1. Copy `.env.example` to `.env.local` and set `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` and `APP_URL` using your own Supabase sandbox and local app URL. `.env.local` is ignored by Git; do not paste credentials into source files or chat.
2. In Supabase Auth settings, require email confirmation and allow the redirect URL `${APP_URL}/auth/callback`. The application rejects a sign-up response that creates an immediate session, which indicates email confirmation is disabled.
3. Review and apply [the new Auth/profile migration](supabase/migrations/20261215120000_auth_profiles.sql) to the non-production sandbox. The existing geography SQL was applied manually, so do not run `supabase db push` until its remote migration history has been reconciled. The SQL Editor can be used for this sandbox migration after review; keep the checked-in migration as the source of truth.
4. Start the web app:

   ```bash
   npm ci
   npm run dev
   ```

5. To use the local demo, set `ONE_NAIJA_DEMO_MODE=true` in `.env.local`, restart the development server and use a test account with an email address you control. Confirm the email and sign in; the account enters the clearly labelled demo. Leave it unset or false to keep all civic routes fail-closed to `/onboarding/status`.

The demo is enabled only when `NODE_ENV=development`, the flag is true, and `APP_URL` is an HTTP localhost origin. It does not mark a profile verified or write reports to Supabase. Synthetic sample reports and account-created demo reports are stored in that browser's local storage and can be cleared there or in the app. Do not enter real personal or sensitive information. Demo status changes are fictional; no public authority receives anything.

Do not use production credentials or real identity documents/NIN. The app uses only the Supabase publishable key; no service-role key is required.

If both Supabase variables are unset, the public geography API uses the checked-in local catalogue, but Auth actions remain unavailable. If only one variable is set, configuration errors are explicit rather than silently falling back.

## Optional: run the local Supabase geography backend

1. Start Docker Desktop or another compatible runtime.
2. Start the local Supabase services:

   ```bash
   npm run supabase:start
   ```

3. Copy `.env.example` to `.env.local`, set `APP_URL=http://localhost:3000`, and set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` to the **local** values printed by the CLI. Do not copy a secret/service-role key.
4. Apply migrations and seed the local database:

   ```bash
   npm run supabase:reset
   ```

   This resets the local Supabase database, reapplies migrations and runs the catalogue seed. Do not point it at a hosted or production project.
   To verify repeat seeding without resetting the database, run `npm run supabase:seed` again.
5. Start the web app in another terminal:

   ```bash
   npm run dev
   ```

6. Run database and PostgREST authorization checks:

   ```bash
   npm run supabase:test
   npm run test:geography:api
   npm run test:auth:api
   ```

   These API tests are restricted to `localhost`/`127.0.0.1`; they create synthetic local Auth identities solely to test ordinary authenticated-client reads and denied writes. Local Auth email confirmation must be disabled for these synthetic API tests to obtain sessions. The application sign-up flow itself requires email confirmation and rejects an immediate session.
   To verify that the Next.js provider preserves every existing State/LGA/Area Council DTO, start the app with `npm run dev` and run `npm run test:geography:provider` in another terminal.

Stop the local services when finished with `npm run supabase:stop`.

The local Supabase stack is optional. Hosted sandbox configuration is the recommended path when Docker is unavailable.

## Geography data and provenance

The seed preserves the 811 existing application IDs as unique `source_key` values (37 jurisdictions plus 774 LGAs/Area Councils). It creates no Ward or Polling Unit records. The current snapshot's upstream lineage, authoritative completeness, record-level crosswalk and applicable reuse rights remain unresolved. The local seed is a development foundation, not legal clearance or approval for production reference data. Read [docs/REFERENCE_SOURCES.md](docs/REFERENCE_SOURCES.md) and [docs/THIRD_PARTY_NOTICES.md](docs/THIRD_PARTY_NOTICES.md) before distribution.

## Checks

```bash
npm run test:demo
npm run validate:geography
npm run validate:geography:seed
npm run generate:geography-seed
npm run lint
npm run typecheck
npm run build
```

`npm run validate:geography` checks catalogue counts, FCT classification, parent relationships, unique IDs, the pinned SHA-256 digest of all 811 existing application IDs, and a full-record digest that protects names, types, codes and parent mappings. `npm run validate:geography:seed` also verifies the committed SQL seed exactly matches the generated catalog before any reset/seed/test command. Seed generation runs the same validation before writing `supabase/seed.sql`.

## Project guidance

- [Project context](docs/ONE_NAIJA_CONTEXT.md)
- [Backend architecture specification](docs/BACKEND_ARCHITECTURE_SPEC.md)
- [Data model](docs/DATA_MODEL.md)
- [Engineering and security guidance](AGENTS.md)

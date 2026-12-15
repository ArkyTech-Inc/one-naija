# One Naija

One Naija is a civic reporting and engagement product in development. This repository contains the public product website, an account/onboarding preview and a protected-app preview. Authentication and civic reporting are not connected. The geography foundation supports the existing State/FCT and LGA/Area Council selection flow through a local catalogue or a read-only Supabase reference database.

## Requirements

- Node.js 22 or later.
- npm.
- Docker Desktop or another Docker-compatible container runtime for local Supabase.

## Run the application with the local catalogue

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` are both unset, the geography API uses the checked-in local catalogue. If only one is set, the API reports a configuration error rather than falling back.

## Run the local Supabase geography backend

1. Start Docker Desktop.
2. Start the local Supabase services:

   ```bash
   npm run supabase:start
   ```

3. Copy `.env.example` to `.env.local`, uncomment `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`, and set them using the **local** URL and publishable key printed by the CLI. Do not copy a secret/service-role key.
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
   ```

   The API test is restricted to `localhost`/`127.0.0.1`; it creates a synthetic local Auth identity solely to test ordinary authenticated-client reads and denied writes. It does not add application authentication.
   To verify that the Next.js provider preserves every existing State/LGA/Area Council DTO, start the app with `npm run dev` and run `npm run test:geography:provider` in another terminal.

Stop the local services when finished with `npm run supabase:stop`.

## Geography data and provenance

The seed preserves the 811 existing application IDs as unique `source_key` values (37 jurisdictions plus 774 LGAs/Area Councils). It creates no Ward or Polling Unit records. The current snapshot's upstream lineage, authoritative completeness, record-level crosswalk and applicable reuse rights remain unresolved. The local seed is a development foundation, not legal clearance or approval for production reference data. Read [docs/REFERENCE_SOURCES.md](docs/REFERENCE_SOURCES.md) and [docs/THIRD_PARTY_NOTICES.md](docs/THIRD_PARTY_NOTICES.md) before distribution.

## Checks

```bash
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

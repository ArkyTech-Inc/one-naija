# One Naija

One Naija is a civic reporting and engagement platform in development. Its planned MVP helps residents raise local issues, follow updates and participate in an LGA-scoped civic space. The public landing page explains the product and its privacy principles; the authenticated application is a preview and is not connected to authentication or a database.

## Requirements

- Node.js compatible with the installed Next.js version.
- npm.

## Local setup

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables or external services are required for the current preview.

## Checks

```bash
npm run lint
npm run typecheck
npm run validate:geography
npm run build
```

`npm run validate:geography` checks the local reference catalog's jurisdiction and administrative-area counts, unique identifiers/names and parent relationships.

## Project guidance

- [Project context](docs/ONE_NAIJA_CONTEXT.md)
- [Product specification](docs/PRODUCT_SPEC.md)
- [Engineering and security guidance](AGENTS.md)

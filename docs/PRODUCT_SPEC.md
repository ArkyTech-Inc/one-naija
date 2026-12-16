# Product Specification — One Naija

## 1. Product statement

One Naija is a geographically scoped civic engagement platform. It gives verified residents a structured way to raise local issues, understand what their community is discussing and track whether an issue is acknowledged or acted upon.

The long-term proposition is a dependable digital constituency layer connecting citizens, representatives and responsible institutions. The MVP validates trust, local relevance, repeat participation and the response loop before expanding into broader jurisdictions.

## 2. Problem to solve

General-purpose social platforms make it difficult to establish whether a participant belongs to the community being discussed. Local issues can be drowned out by unrelated content, coordinated manipulation, impersonation and low-quality engagement. Citizens also lack a consistent way to track the progress of issues they raise.

One Naija addresses the first problem through verified geographical membership and the second through structured issue records and a visible status history. It cannot guarantee that public officials will respond; that depends on institutional adoption and incentives.

## 3. Product experience: public website and authenticated platform

One Naija is made up of two connected but distinct experiences:

### Public website

The public website is the visitor's introduction to One Naija. It must explain the mission, problem, core features, how the platform works, the LGA participation model, privacy principles and limitations. Visitors can read this information without signing in. The homepage includes clear **Create an account** and **Sign in** actions.

Public pages include:

- `/` — landing page with hero, product overview, feature summary, how-it-works sequence, trust/privacy explanation, illustrative report lifecycle, FAQ and footer.
- `/about` — mission and product background.
- `/how-it-works` — account, onboarding, eligibility and civic participation journey.
- `/privacy` and `/terms` — legal and data-handling information.
- `/help` and `/contact` — support and contact routes.

### Authenticated platform

The authenticated platform is the working application, not another marketing page. A citizen creates an account, completes the required onboarding and eligibility flow, and then uses the app shell for:

- `/app/dashboard` — personal activity overview and useful shortcuts.
- `/app/feed` — the verified LGA's local civic feed; this is the default destination after a successful sign-in.
- `/app/reports/new` — submit a local issue.
- `/app/reports/:id` — view a report and its status history.
- `/app/my-reports` — follow the user's own submissions.
- `/app/profile` — account, verification/location status, privacy and support.

The public header/navigation and authenticated app navigation must be separate. The app shell shows the verified LGA as read-only context and offers a clear route to the main destinations.

### Account and access transitions

1. A visitor selects **Create an account** and enters `/auth/sign-up`.
2. Supabase Auth creates the account. The email address must be confirmed before sign-in.
3. The user proceeds to `/onboarding` to complete the approved profile and eligibility process.
4. Pending, failed or support-required verification states remain outside the verified citizen app. The user sees a clear explanation and next step.
5. Only after the server confirms eligibility does the user enter `/app/feed`.
6. An existing user selects **Sign in** and enters `/auth/sign-in`. After successful authentication, route to a validated same-origin return path when present, otherwise `/app/feed`.
7. `/app` redirects to `/app/feed`. `/app/dashboard` remains available as a separate overview screen.

Creating an authentication account is not equivalent to being a verified resident. Never allow sign-up alone to unlock the LGA feed.

### Local development demo exception (DEC-024)

In local development only, an explicit `ONE_NAIJA_DEMO_MODE=true` flag may open a clearly labelled frontend simulation after confirmed-email sign-in. It is also gated to `NODE_ENV=development` and an HTTP localhost `APP_URL`. This does not verify identity or residency, change a profile's verified fields, or grant access to real civic data. The local demo uses fictional sample feed items and stores user-created demo reports only in browser local storage. Neither is written to Supabase or submitted to an authority. Production and non-local environments remain fail-closed.

## 4. Product principles

1. **Constituency relevance:** A citizen's default participation space is the citizen's verified LGA.
2. **Identity minimisation:** Prove eligibility through an approved method while retaining as little identity data as practical.
3. **Clear accountability:** Distinguish submitted, acknowledged, under review, action in progress and resolved. Do not imply resolution without evidence.
4. **Neutrality:** Do not favour parties, candidates, office holders or political positions.
5. **Accessibility:** A citizen should be able to understand and use the product on a low-cost phone and constrained network.
6. **Evidence over volume:** Prioritise useful reports and outcomes over vanity engagement metrics.
7. **Privacy by design:** Treat identity, location and civic content as sensitive product concerns from the beginning.

## 5. User groups and roles

| Role | MVP permissions |
|---|---|
| Visitor | View the public product information and legal/help pages. No access to constituency feeds. |
| Authenticated, unverified user | Read own profile and complete approved onboarding/verification-status flows. No access to the private feed or report submission. |
| Verified citizen | Active authenticated account with approved identity verification, approved geographic verification, non-null server-assigned verified LGA, and no suspension/restriction. Read the permitted LGA feed; submit and view formal reports; comment where enabled; manage safe profile fields. |
| Moderator | Review flagged content, apply moderation actions and record reasons. Access must be limited and audited. |
| Platform administrator | Manage reference data and authorised access. Privileged actions require explicit role assignment and audit trails. |
| Representative/institution | Future phase. Only access assigned jurisdictions and official response functions. |

A UI role or client-side flag is never sufficient authorisation. Roles must be granted and checked server-side and in the database.

Per DEC-018, identity and geographic verification are independent and neither alone grants feed or reporting access. Declared geography and client-supplied verification flags cannot establish eligibility. Anonymous reporting is not permitted.

## 6. MVP scope

### Included

- Complete public landing page covering product purpose, features, how it works, trust/privacy, FAQ and clear sign-up/sign-in paths.
- Public about, how-it-works, privacy, terms, help and contact pages.
- Separate responsive authenticated application shell with dashboard, local feed, reporting, My reports and profile navigation.
- Email/password sign-up and sign-in through Supabase Auth.
- Account onboarding and a clearly disclosed verification-pending state.
- A verified LGA membership record established only through an approved verification workflow.
- Initial reporting and private-feed access for verified citizens only, after both identity and geographic verification are approved and the server assigns a non-null LGA.
- A feed restricted to the authenticated user's verified LGA.
- Category filtering and cursor pagination.
- Report submission: title, description, category and the server-derived LGA.
- Report detail view with case status and status history.
- Comments only after the comment moderation policy and RLS tests are implemented.
- Abuse reporting and a minimal moderator review queue.
- Account privacy and deletion-request initiation.
- Responsive mobile and desktop layouts.

### Excluded from the first release

- Polling-unit-only feed or granular polling-unit verification.
- Public cross-LGA search of individual civic reports.
- Representative dashboards and government integrations.
- Public voting/polls on candidates, parties or elections.
- Live maps, geolocation tracking or automatic GPS collection.
- File/image attachments until upload validation, private storage and malware-handling decisions are implemented.
- AI moderation, sentiment analysis or sending user content to external AI services.
- Redis, paid queues, a microservice architecture or database partitioning before measurement demonstrates a need.

The local development demo is a separate simulation, not production MVP reporting. Its records and status changes are fictional and browser-local; DEC-018 remains the only authorization policy for any real feed or report.

## 7. Core user journeys

### Journey A — Discover One Naija and create an account

1. Visitor opens the public landing page and understands the purpose, features, geographic participation model and privacy approach.
2. Visitor selects **Create an account** and opens `/auth/sign-up`, or selects **Sign in** if an account already exists.
3. User creates an account through Supabase Auth and completes email confirmation.
4. New user enters `/onboarding`, where the approved profile and eligibility process is explained and completed.
5. Verification returns a trusted result; the system derives or confirms the LGA using the approved source.
6. User sees a clear verified, pending, failed or support-required state.
7. Only a verified account can enter the authenticated application. Successful onboarding routes to `/app/feed`.

### Journey B — Sign in and navigate the platform

1. Existing user selects **Sign in** from the public site.
2. User authenticates through Supabase Auth.
3. Server checks account status and onboarding/verification eligibility.
4. Eligible users land on `/app/feed` by default, or on a validated same-origin return destination. Incomplete/pending users return to onboarding/status instead.
5. The app navigation provides Dashboard, Local feed, My reports and Profile, with a prominent Report an issue action.
6. `/app/dashboard` presents a concise personal overview; `/app/feed` remains the default community destination.

If an authorised verification provider is not available, the production flow must remain disabled or clearly pending. A hard-coded `verified = true`, arbitrary user-entered NIN or client-side hash must never unlock a real production account.

### Journey C — Read the local feed

1. Server validates the session.
2. Server resolves the user's verified profile and LGA.
3. Database RLS independently checks the user and row scope.
4. Feed returns only records permitted for that LGA and moderation state.
5. Pagination uses a stable cursor based on creation time and a unique ID.

### Journey D — Submit a report

1. User opens the report form from the feed.
2. The page explains what information is public to verified members of the LGA.
3. User enters title, description and category.
4. Server validates the payload and rate limit.
5. Server obtains the authoritative user ID and LGA from the authenticated profile; it does not rely on a submitted `user_id` or target `lga_id`.
6. A database operation commits the report and any required outbox/moderation event atomically.
7. UI confirms success only after commit and links to the report detail page.

### Journey E — Follow an issue

1. User opens a report detail page.
2. User sees title, category, submission date, current status and chronological status history.
3. Any update shows who made it (citizen, moderator or authorised institution), when it occurred and a reason or evidence reference where appropriate.
4. The UI never labels a report resolved solely because a moderator hid it or a user stopped responding.

## 8. Report lifecycle

Keep **case status** separate from **moderation status**.

Suggested case statuses:

- `submitted`
- `acknowledged`
- `under_review`
- `action_in_progress`
- `resolved`
- `closed_no_action`

Suggested moderation statuses:

- `pending_review`
- `published`
- `hidden`
- `removed`

Every case-status transition must create an append-only event with actor, timestamp, previous state, new state and a reason. Moderation actions must be separately recorded. The exact transition matrix must be enforced in server code and preferably through a database function or constraint-backed workflow.

## 9. Success measures

Measure service usefulness, not political persuasion or individual political profiles.

Initial pilot measures:

- Verification completion and failure rates (without exposing raw identity values).
- Onboarding completion rate.
- Monthly active verified citizens.
- Reports submitted per active citizen.
- Proportion receiving acknowledgement within an agreed pilot service window.
- Proportion with a documented status update.
- Repeat participation and citizen-reported usefulness.
- Moderation queue age and appeal outcomes.
- Cost per active verified citizen and service availability.

Do not fabricate targets or show placeholder analytics as real data. Set numerical targets only after the pilot baseline is measured.

## 10. Product risks

| Risk | Product response |
|---|---|
| Citizens do not trust identity collection | Minimise data, explain processing, use an authorised verifier, publish privacy controls and avoid storing raw NIN. |
| Representatives do not respond | Pilot with willing institutions; publish response history honestly; do not promise a response guarantee before an agreement exists. |
| Reports become partisan or abusive | Neutral rules, clear moderation, reasoned appeals, rate limits and audit records. |
| Wrong constituency assignment | Use a verified source, allow a support/appeal path and preserve assignment history. |
| Low connectivity | Server rendering, small bundles, text-first screens, compression and no unnecessary map/animation assets. |
| Free hosting is overwhelmed | Start with a limited pilot, instrument usage and define a migration plan before broad onboarding. |


## Public officeholders and civic history

The authenticated experience must include a compact, geographically relevant directory of current public officeholders. For each verified user, resolve the LGA executive, State Assembly member, House of Representatives member, Senator and Governor/Deputy Governor using effective-dated jurisdiction mappings. An office may be shown as `not yet verified` when evidence is missing or stale; never invent a current officeholder.

Each current officeholder record must identify the office/jurisdiction, source and last verification date. A separate detail/history view provides sourced previous officeholders, term periods, jurisdiction changes, institutional transitions and brief civic education. It must explain when a present-day state/LGA/constituency did not yet exist or when elected institutions were suspended, rather than manufacturing a continuous list from 1960.

The directory scope is public officeholders and representatives relevant to the user's location, not a comprehensive roster of every career civil servant. Follow `docs/CIVIC_DIRECTORY.md` for source standards, schema, data freshness, conflicts, neutral presentation and acceptance criteria.

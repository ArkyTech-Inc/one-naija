# Frontend UX Contract — One Naija

## 1. User experience goals

One Naija has two clearly separated experiences:

1. **Public website:** explains what One Naija is, the problems it addresses, how participation works, its features, privacy principles and how to get started. Visitors can explore without creating an account.
2. **Authenticated platform:** the working civic application. Citizens sign in, complete onboarding and eligibility verification, then access their LGA feed, dashboard, reports and account tools.

The public website must not feel like an empty login screen. It is the product's introduction and trust-building layer. The authenticated application must not feel like a marketing website. It is a focused workspace for participation and accountability.

Shared goals:

- Make the next action obvious.
- Keep the user's verified location context visible without making it editable from the feed.
- Make reporting an issue easy, but explain visibility, moderation and expected follow-up.
- Work well on small screens, low-cost Android devices and variable mobile networks.
- Avoid dashboard clutter. Use progressive disclosure only when it reduces cognitive load.
- Keep public and authenticated navigation distinct; do not expose app-only navigation to signed-out visitors.
- Use the DEC-025 forest-green, navy and yellow visual system with a genuinely stacked mobile landing composition, pastel feature surfaces, large rounded content panels and pill primary CTAs. Maintain the independent protected-app navigation and extend the palette to the dashboard without presenting fictional statistics as real civic outcomes.

## 2. Information architecture and route map

Use Next.js App Router route groups to keep public, authentication and protected application layouts separate. Route groups are organisational only and must not accidentally change the intended URL paths.

```text
app/
  layout.tsx                    # shared document shell, metadata and global CSS
  (public)/
    layout.tsx                  # public header/footer
    page.tsx                    # /
    about/page.tsx              # /about
    how-it-works/page.tsx       # /how-it-works
    privacy/page.tsx            # /privacy
    terms/page.tsx              # /terms
    help/page.tsx               # /help
    contact/page.tsx            # /contact
  (auth)/
    layout.tsx                  # focused auth layout; no authenticated app navigation
    auth/
      sign-up/page.tsx          # /auth/sign-up
      sign-in/page.tsx          # /auth/sign-in
      forgot-password/page.tsx  # /auth/forgot-password
      reset-password/page.tsx   # /auth/reset-password
      callback/route.ts         # /auth/callback
  (onboarding)/
    layout.tsx                  # onboarding/status layout
    onboarding/page.tsx         # /onboarding
    onboarding/status/page.tsx  # /onboarding/status
  (platform)/
    layout.tsx                  # protected app shell and citizen navigation
    app/
      layout.tsx                # protected application shell
      page.tsx                  # /app -> redirect to /app/feed
      dashboard/page.tsx        # /app/dashboard
      feed/page.tsx             # /app/feed
      reports/new/page.tsx      # /app/reports/new
      reports/[id]/page.tsx     # /app/reports/:id
      my-reports/page.tsx       # /app/my-reports
      profile/page.tsx          # /app/profile
      help/page.tsx             # /app/help
```

This is the intended route shape, not a requirement to create every page in one task. Build routes incrementally with the implementation plan. If the installed Next.js version recommends a different technical convention, preserve the same URLs, experience separation and authorization behaviour.

### Public website navigation

- One Naija wordmark linking to `/`.
- About.
- How it works.
- Help or FAQ.
- Sign in.
- One visually prominent **Create an account** action.

The public landing page adapts the owner-provided visual inspiration without copying its charity-specific claims, wording, layout details or assets. Desktop uses a forest-green split hero with the existing licensed community photo; mobile uses a text-first vertical hero with the image below its actions, followed by single-column pastel feature cards. Preserve visible photo attribution. Future photo placements must use the labelled slots and source/licence rules in `docs/DESIGN.md` and `docs/ASSET_SOURCES.md`.

The public header should remain compact. On mobile, collapse the same navigation into an accessible menu with a clear sign-in link and account-creation action. Do not add unrelated pages or dropdown layers without a real content need.

### Authentication routes

- `/auth/sign-up`: create a One Naija account using Supabase Auth.
- `/auth/sign-in`: authenticate an existing account.
- `/auth/forgot-password` and `/auth/reset-password`: password recovery.
- `/auth/callback`: securely complete supported email confirmation or OAuth-style callback handling if used. Do not trust arbitrary redirect URLs.

Authentication screens use a focused form layout and must retain links back to the public website, privacy information and the alternate sign-in/sign-up action.

The registration interface collects full name, email, password, State/FCT and LGA/Area Council. Geography values come from an asynchronous `GeographyProvider`:

- `getStates(): Promise<StateOption[]>`
- `getLgasByStateId(stateId): Promise<AdministrativeAreaOption[]>` (the provider method is retained for compatibility; its result may contain LGAs or Area Councils)

The initial provider reads reviewed local reference data. The registration form must not contain hard-coded Nigerian state or administrative-area lists. A later provider may read Supabase reference data without rewriting the form.

Selecting a state loads or resets its dependent administrative areas. In the FCT, label the second field "LGA / Area Council" and return the six Area Councils (`Abaji`, `Abuja Municipal Area Council`, `Bwari`, `Gwagwalada`, `Kuje` and `Kwali`) as `area_council` records rather than LGAs. The generic result type is `AdministrativeAreaOption`; `LgaOption` remains an alias for callers relying on the existing type name. Preserve the current stable IDs and `getLgasByStateId` provider method until an approved API change.

The location notice must state that the selection helps organise participation and does not prove residency or identity. It must not unlock the verified feed or imply account creation is verification.

### Onboarding routes

Account creation and eligibility onboarding are separate steps. Creating an Auth account does **not** automatically make the user verified or grant feed access.

After sign-up and required email confirmation, send the user to `/onboarding/status`. The current page explains that identity/geographic verification is unavailable. Do not collect NIN or treat a declared area as verified. Once an approved process later confirms eligibility, send the user to `/app/feed`.

If production identity verification is not yet approved or integrated, show the clearly labelled unavailable/pilot-pending state. Never bypass this gate by setting a profile to verified in the browser or by accepting an arbitrary LGA selection as proof.

**Local demo exception (DEC-024):** When the server-side demo gate is enabled for local development, confirmed-email users may enter a clearly labelled simulation. The declared area is context only, not a verified location. Fictional feed records and simulated report/status changes stay in that browser's local storage; the UI must say that nothing is submitted to Supabase or public authorities. This mode must not be enabled in production or from a non-local origin.

The demo report flow should support create, list, detail, a visible status timeline, simulated status progression, and clearing browser-local demo records. Invalid/corrupted local data must produce an explicit recovery message rather than being silently treated as an empty list. No real personal or sensitive content should be entered.

### Authenticated application navigation

The authenticated experience has its own app shell and navigation. MVP destinations:

1. **Dashboard** — `/app/dashboard`: concise overview of the citizen's activity, recent relevant updates and shortcuts. Only show metrics that are computed from real permitted data.
2. **Local feed** — `/app/feed`: the main community experience and the default destination after sign-in.
3. **My reports** — `/app/my-reports`: the user's own submissions and their current states.
4. **Profile** — `/app/profile`: account settings, read-only verification/location status, privacy and support links.
5. **Report an issue** — `/app/reports/new`: a persistent, clearly identifiable primary action, not a fifth competing navigation system.

On desktop, use a restrained application header with a compact left navigation rail or sidebar if the content density justifies it. On mobile, use a compact labelled navigation pattern (a small bottom navigation or menu) with adequate safe-area spacing. Choose one mobile navigation pattern and apply it consistently; do not duplicate multiple bars. Keep “Report an issue” prominent but do not let it obscure the feed.

Show the verified LGA in the authenticated shell as a read-only location label. Provide a support route to correct a mistaken assignment; do not make the label an inline editable selector.

## 3. Required MVP screens and behaviour

### Public landing page (`/`)

The landing page must communicate the product before asking the visitor to register. Build it as a complete, responsive public homepage with these sections in a deliberate reading order:

1. **Public header:** One Naija wordmark, a small set of public navigation links, a sign-in link and a clear “Create an account” action.
2. **Hero:** One specific headline explaining the purpose of One Naija, a short supporting paragraph, a primary “Create an account” CTA and a secondary “How it works” CTA. Avoid vague slogans and inflated promises.
3. **What One Naija helps citizens do:** Explain the core value in plain language: raise issues affecting their LGA, follow updates and take part in a locally relevant civic space.
4. **Features:** Present the MVP capabilities using a restrained list or a small number of coherent content blocks: LGA-focused community feed, structured issue reporting, report status tracking, community discussion where enabled, and privacy/verification controls. Clearly distinguish available MVP features from future capabilities.
5. **How it works:** A simple three-step explanation: create an account; complete the supported eligibility/onboarding process; participate in the verified local space and follow issue updates.
6. **Why location-scoped participation:** Explain that the MVP feed is organised around a verified LGA so local issues are easier to find and discuss. Do not imply that a typed LGA selection alone proves residency.
7. **Trust and privacy:** Explain what the platform aims to minimise, how identity information is handled at a high level and link directly to the privacy notice. Do not claim a verification integration or legal compliance certification that has not been implemented/reviewed.
8. **Accountability lifecycle:** Show an illustrative example of a report moving through statuses such as submitted, acknowledged, under review and resolved. Mark sample content as illustrative; do not imply a government response is guaranteed.
9. **FAQ/help:** Address who can join, why location matters, who can see reports, how moderation works and what happens when a report receives no response. Link to help/privacy pages.
10. **Closing CTA and footer:** Repeat “Create an account” and “Sign in”; include About, How it works, Privacy, Terms, Help and Contact.

Suggested starting copy (the product owner may refine it, but do not inflate the claims):

- **Headline:** “A clearer way to raise and follow the issues affecting your community.”
- **Supporting copy:** “One Naija gives residents a dedicated space to report local concerns, follow updates and take part in civic conversations organised around their Local Government Area.”
- **Primary CTA:** “Create an account”.
- **Secondary CTA:** “How it works”.

Do not use fake user counts, impact figures, testimonials, partner logos, participating-government claims, press quotes or success stories. Do not imply that One Naija is an official government service unless a formal relationship is documented. A simple text-led illustration of the report lifecycle is preferable to generic stock imagery or decorative artwork.

### Sign-up and sign-in

- Sign-up creates the user's authentication account; it does not create a verified civic identity by itself.
- Use one clear form per task.
- Visible labels above fields.
- Accessible validation messages associated with fields.
- Password visibility control with an accessible name if included.
- Password reset and email-confirmation states.
- Rate-limit and generic error responses that do not reveal whether an email address is registered.
- Explain the identity-verification step before requesting data.
- After successful sign-up, require email confirmation and route through `/auth/callback` to `/onboarding/status`. Do not route unverified accounts directly to the feed.
- After successful sign-in, route to `/onboarding/status` until a server-side eligibility process exists. Later, eligible users may default to `/app/feed` after the server verifies eligibility.

### Verification/onboarding

- Explain purpose, required fields, visibility, retention and support before the user starts.
- Distinguish `not_started`, `pending`, `verified`, `failed` and `needs_support` states.
- Do not call a user verified until the trusted server-side integration confirms it.
- If the service is unavailable, show a clear pending/try-later state. Do not invent a success result.
- Do not expose provider response payloads.

### Dashboard (`/app/dashboard`)

- Welcome the signed-in citizen using only safe profile information.
- Show the verified LGA as read-only context.
- Provide concise links to the local feed, report form and My reports.
- Show a small “Your reports” summary only when backed by actual queries (for example, count by status); no fabricated counts or vanity charts.
- Optionally show recent updates relevant to the user's own reports or LGA, with clear labels and dates.
- Keep the dashboard useful when the user has no reports yet; provide a direct first action.
- Do not create a wall of statistic cards or duplicate the full feed on the dashboard.
- Under DEC-025, use a compact forest-green welcome panel with a yellow primary action, then a small number of pastel grouped summaries and clear secondary navigation. In demo mode, label account-local report counts as browser-local simulations; never present them as community impact or real civic activity.

### Local feed (`/app/feed`)

- Page heading and verified LGA label.
- One clear “Report an issue” action.
- Search/filter controls only when backed by real query behaviour.
- Category filter that is usable on mobile.
- Report list with title, category, status text, date and short excerpt.
- Cursor-based “Load more” or equivalent pagination. Avoid endless scroll as the only navigation mechanism.
- Clear empty state that explains what the user can do next.
- Keep the first page lean: no map, autoplay, giant hero, or unbounded comments.

### Report form, report detail, My reports, profile

Preserve the existing requirements below and implement them inside the authenticated app shell:

- **Report form:** Title, description and category. The authoritative LGA is derived by the server; do not show an editable LGA selector. Explain who can see the report and preserve safe field values after validation errors.
- **Report detail:** Title, category, date, status, description, supported geographic scope, chronological status/response timeline and abuse-report action. Do not confuse moderation state with case progress.
- **My reports:** A simple paginated list of the signed-in user's own submissions with meaningful empty and loading states.
- **Profile:** Safe editable details only. Verification status and LGA are read-only. Provide privacy information, support for correcting an assignment and a deletion-request flow.

## 4. Responsive behaviour

Design mobile-first. Use the installed Tailwind version's documented breakpoint system; do not assume a breakpoint name has meaning on mobile unless its CSS semantics say so.

Test these starting widths:

- 360px and 390px mobile.
- 768px tablet.
- 1024px small desktop.
- 1440px desktop.

Rules:

- No horizontal scrolling for the main page.
- Use single-column forms and report lists on mobile.
- Keep forms full width but constrain them on desktop for readability.
- Stack page actions vertically when they do not fit.
- Avoid tiny metadata, tightly packed buttons and hover-only controls.
- Use responsive tables only when the table remains readable; otherwise switch to labelled stacked rows.
- Respect safe-area insets if using fixed mobile navigation.
- Do not hide essential functionality behind hover.

## 5. Accessibility behaviour

Target WCAG 2.2 AA.

- Semantic landmarks: header, navigation, main, footer.
- Skip link to main content.
- One meaningful H1 per page and logical heading order.
- Native buttons, links, labels and form controls.
- Full keyboard operation and visible focus indicator.
- Error summary for multi-field forms and field-specific messages linked with `aria-describedby`.
- Status updates announced appropriately without overusing live regions.
- Do not trap keyboard focus unless a modal/dialog requires it; if so, handle focus entry, containment and return correctly.
- Respect reduced-motion preferences.
- Do not rely on colour, icon shape or position alone to communicate status.
- Touch targets should aim for at least 44×44 CSS pixels where practical.

## 6. Interaction states

Every async or data-driven component should define:

- initial/loading state;
- success/loaded state;
- empty state;
- error state with a recovery action;
- disabled state where appropriate;
- permission-denied or verification-pending state where applicable.

Do not use fake skeleton data that could be mistaken for real issue content. Prefer a restrained skeleton or simple loading message.

## 7. Performance and low-bandwidth behaviour

- Keep Server Components as the default.
- Avoid large UI component libraries unless the existing project already uses one and it materially improves accessibility/maintenance.
- Use optimised images only when necessary; specify dimensions and alt text.
- Lazy-load below-the-fold non-critical media.
- Avoid maps, charting libraries, animation libraries and large icon packs in the MVP.
- Paginate server-side and return minimal DTOs.
- Minimise third-party scripts and external font requests.
- Avoid loading the full feed/comments/history before the user asks for them.
- Measure real bundle size and Web Vitals rather than claiming “instant” performance.

## 8. Content and trust cues

- State clearly when a report is visible to verified members of the LGA.
- Clearly identify official responses versus citizen comments or moderator notices.
- Show timestamps and status history; avoid ambiguous words such as “handled” without an explanation.
- Do not imply that One Naija is an official government service unless a formal relationship exists.
- Do not describe a representative as verified without a documented source and process.


## Public officeholder directory in the authenticated app

The feed and dashboard include a compact `Your representatives` / `Public offices serving your area` section. It should be secondary to the feed and primary report action.

- Show short rows for LGA executive, State Assembly, House of Representatives, Senator and State Governor/Deputy Governor where records are verified.
- Each row has office title, name, jurisdiction served, term dates where known and a subtle `Verified against [source] · [date]` line.
- A single `View profile and history` link opens the detail route/drawer. Load the full timeline and long source list only after the user opens it.
- If the record is stale, disputed or unknown, display a concise status rather than guessing or hiding the office.
- On mobile, use a compact stacked list or disclosure. Do not use a wide table, horizontal carousel or large grid of portrait cards.
- Keep names, parties and parties' visual styling neutral. No party-colour coding, endorsements, rankings or performance scores.
- Avoid maps and charts for the MVP directory. Text, dates and source links are sufficient.

Follow `docs/CIVIC_DIRECTORY.md` for the mapping model, source and verification requirements, history timeline semantics and exact acceptance criteria.
## Landing page: milestone 1 implementation notes

Implemented in the landing page milestone (see DEC-011 to DEC-013 in `docs/DECISION_LOG.md`).

**Section order on `/`:** hero (with a labelled, structure-only "What a report records" panel and a project-status notice), purpose, planned features, how it works (with a "Not open yet" notice), why the LGA is the boundary, **public offices serving your area** (directory introduction), privacy and trust principles, report lifecycle (labelled illustrative), FAQ, closing call to action, footer. The public offices introduction is an addition to the ten-item list above. It names the five office categories and the fields each entry will show, publishes no officeholder names, and states that coverage will be partial at first.

**Navigation:** the public header links only to on-page anchors (`#how-it-works`, `#public-offices`, `#privacy-and-trust`, `#faq`) plus Sign in and Create an account. About, Terms, Help and Contact are not linked until those pages exist.

**Placeholder routes:** `/auth/sign-in` and `/auth/sign-up` render an honest notice that authentication is not available. They have no form, are not indexed, and use the focused auth layout.

**Content rules applied:** feature, privacy and directory copy describes planned or intended behaviour only. The footer is neutral, with no ownership, contact or legal claims.

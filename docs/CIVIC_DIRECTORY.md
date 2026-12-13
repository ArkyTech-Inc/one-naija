# Civic Directory, Public Officeholders & Civic History

## 1. Purpose

One Naija must help a resident understand **who currently holds public office on behalf of their area, which jurisdiction that person serves, and how the office and its representation have changed over time**.

This is a first-class product capability, not an unstructured list of political names. It is a sourced civic directory joined to the product's geographic and jurisdiction model.

The directory must be useful without dominating the interface. The feed and reporting workflow remain primary. Representation information appears as a compact contextual module with a dedicated detail/history view.

## 2. Scope and terminology

Use **public officeholders and representatives** for the directory's product language.

"All public servants" is too broad to promise: it could mean every career civil servant, public employee, appointee, elected official and office-holder across every tier of government. The MVP directory covers relevant public offices and officeholders whose names, offices and terms can be established from public, lawful and attributable records. It is not a staff directory of every Nigerian public employee.

### MVP office categories

For a user's verified LGA, resolve and display, where records are verified:

1. **Local government:** Executive chairman or other legally recognised current head of the LGA administration. Distinguish elected chairmen from appointed administrators, transition/caretaker committees or acting officeholders.
2. **State legislature:** Member of the State House of Assembly for the State Constituency or constituencies covering the user's area. Do not assume every LGA corresponds to exactly one State Constituency.
3. **Federal legislature:** Member of the House of Representatives for the Federal Constituency that includes the user's area. One Federal Constituency may cover multiple LGAs.
4. **Senate:** Senator for the Senatorial District covering the user's area. One Senatorial District may cover multiple LGAs.
5. **State executive:** Governor and Deputy Governor of the user's state.

A later release may add the President/Vice President, ministers, commissioners, local councillors, traditional institutions, agency heads and other office categories. Add them only with a defined civic purpose, clear jurisdiction and verifiable sources. Do not expand into a comprehensive civil-service employee directory by default.

### Neutrality

- Present public facts neutrally and consistently.
- Do not rank, score, endorse or recommend political actors or parties.
- Do not infer performance, motives, ideology or competence from incomplete data.
- Party affiliation may be displayed as a sourced, time-bounded fact where relevant; do not use party colours or partisan visual emphasis.
- Keep verified facts, historical context, attributed statements and editorial explanation clearly distinct.

## 3. User-facing experience

### Compact representation module

On `/app/feed` and `/app/dashboard`, show a compact section titled **Your representatives** or **Public offices serving your area**.

The default module should contain a short list, not a wall of profile cards. Each row shows only:

- Office title (for example, State Assembly, House of Representatives, Senator, Governor, LGA Chairman).
- Officeholder's public name, if verified.
- Jurisdiction served (for example, Abeokuta North State Constituency, Abeokuta North/Obafemi-Owode/Odeda Federal Constituency, Ogun Central Senatorial District, Ogun State).
- Role/appointment type where relevant (elected, appointed, acting, interim, military administration).
- Current-term dates when known.
- A small text provenance line such as `Verified against Ogun State House of Assembly · 13 Dec 2026`.
- A `View profile and history` link.

If a record is absent or stale, do not silently omit the office in a way that suggests it does not exist. Use a restrained state such as `Officeholder not yet verified` or `Historical/current record incomplete`, with a source/update note when useful.

### Detail view

A representative detail page or drawer may show:

- Office and jurisdiction.
- Public profile and responsibilities, sourced from official or reputable public material.
- Current or historical term, including start/end date precision.
- Elected, appointed, acting, caretaker or military status.
- Party affiliation during that term, only where sourced.
- Links to official office, legislative profile, relevant public documents and sources.
- Officeholder's legislative/activity records only when reliably sourced and clearly attributed.
- `Last verified` timestamp and a way to report a suspected data error.

Do not add unsupported personal contact information. Use only official public-office contact channels where publication is appropriate.

### History and civic education

The detail view includes a **History of this office / representation** section. Keep it collapsed by default or link to a dedicated history page. Use a compact vertical timeline or grouped list; avoid a large dashboard chart or dense multi-column table on mobile.

The timeline may include:

- Previous officeholders and their known terms.
- Elections, appointments, coups or transitions that changed the office's status.
- Creation, abolition, merger, split, renaming or redelimitation of the relevant state, LGA, constituency or district.
- Periods when the office did not exist, was constitutionally/effectively suspended, or was occupied by an appointed/military administrator rather than an elected representative.
- Context explaining why a direct predecessor cannot be identified (for example, a constituency did not yet exist or its boundaries differed).

Each timeline entry must have at least one visible source link. Use `No verified record found for this period` only when a search/review was actually conducted and record its scope. Never interpret a blank archive as proof that no officeholder existed.

### Responsive treatment

- Desktop: the compact directory may sit in a sidebar or a restrained section beside/below the feed summary, depending on layout width.
- Mobile: show a compact list or disclosure section; never squeeze five profile cards into a horizontal carousel.
- Keep the feed's report/discussion content visually primary.
- Do not add maps, portraits, graphs, animated timelines or decorative imagery by default.
- Load full history and long biographies only after the user opens the detail view.

## 4. Geography-to-representation resolution

The user's verified LGA is a geographic fact, not a representation jurisdiction.

Resolve representatives through time-bounded mappings:

```text
Verified profile LGA
   ├── LGA-level office(s)
   ├── State Constituency membership → State Assembly member
   ├── Federal Constituency membership → House of Representatives member
   ├── Senatorial District membership → Senator
   └── State membership → Governor / Deputy Governor
```

Rules:

- Use official INEC delimitation data, legal instruments and other primary boundary sources to map LGAs/wards to constituencies and districts.
- Store effective dates on every geographic-to-jurisdiction membership. Constituency boundaries can change.
- A mapping may be many-to-many where the official structure requires it; never assume the jurisdiction label from an LGA name.
- The profile's verified LGA must be resolved server-side. The browser cannot choose which representatives to show by submitting a different LGA ID.
- A current officeholder is current only when a verified term covers the current date and the office/jurisdiction mapping is valid on that date.
- Distinguish the Member of the House of Representatives from the Senator, State Assembly member, Governor, Deputy Governor and LGA executive. They are different offices and scopes.

## 5. History from 1960: honest chronology, not fabricated continuity

The product may aim to document public offices and political-administrative history from 1960 onward, but **not every present-day office or constituency existed in 1960**. Boundaries, tiers of government, constitutional arrangements and legislative institutions changed materially.

Required behaviour:

- Never create a fictitious 1960–present term list for a present-day LGA or constituency.
- Model the creation and effective period of the state, LGA, constituency, senatorial district and office.
- Where a current jurisdiction did not yet exist, display a contextual event such as `Ogun State had not yet been created; the area was within the former Western State/Region at that time`, only when the exact historical relationship is sourced.
- Where elected legislatures were suspended or did not exist, show an explicit institutional-period entry and describe the form of administration only when supported by sources.
- When a current constituency was formed by combining or redrawing older boundaries, show predecessor jurisdictions and explain that predecessor representatives are not necessarily a one-to-one historical match.
- Preserve uncertainty. A year-only source must render as a year, not as an invented exact date.
- If the archival record is incomplete, label the timeline `Partial historical record` and identify the covered periods and known gaps.

### Example: Abeokuta North, Ogun State

This example is an implementation test case, not a permanently hard-coded directory record.

- Ogun State Government states that Ogun State was created on **3 February 1976** from the former Western State. Before that date, the product must not display an `Ogun State Governor` as though that office existed.
- The official Abeokuta North Local Government website describes the LGA's emergence in 1981 and re-emergence on **27 September 1991**. Its own pages use inconsistent wording about the 1981 merger/renaming, so the system should preserve the source wording and seek corroboration rather than silently choosing one interpretation.
- An LGA resident's federal representative is determined by the relevant Federal Constituency, not by an assumption that the LGA has a standalone House seat. Abeokuta North is grouped with Obafemi-Owode and Odeda in the named Federal Constituency in the National Assembly profile source.
- Ogun Central is the Senatorial District relevant to Abeokuta North. Use the National Assembly's current verified member/term record rather than a generic search result.
- For the State Assembly, use the constituency and member data published by the Ogun State House of Assembly and confirm current term status.
- The Ogun State Government website is a primary source for the current Governor and Deputy Governor, subject to a dated verification check.
- LGA executive-chairman information must be cross-checked because even official local-government pages can contain inconsistent or stale names in different page sections.

Do not hard-code names from this example into application components. Load them from the directory dataset and show sources/verification dates.

### Initial source reconnaissance (13 December 2026)

This is a research note to guide the pilot dataset, not a ready-to-publish incumbent roster:

| Office | What the public source currently establishes | Publication rule |
|---|---|---|
| Abeokuta North State Constituency | The Ogun State House of Assembly's current-legislature page lists Hon. Tella O. Babatunde with constituency Abeokuta North. | Suitable primary-source lead; capture the page and verify the current term dates before publication. |
| Ogun Central Senatorial District | The National Assembly profile identifies Sen. Afolabi Salisu with Ogun Central. | Confirm term start/end and current status against a dated current roster, election result and any relevant court/inauguration record. |
| Ogun State Executive | Ogun State Government's executives page identifies Dapo Abiodun as Governor and Noimot Salako-Oyedele as Deputy Governor. | Capture and date-check the official page before publishing both offices as current. |
| Abeokuta North/Obafemi-Owode/Odeda Federal Constituency | The National Assembly profile identifies the federal constituency and an Olumide Osoba profile, but the page also shows a historical 2011–2015 member term and does not by itself establish the incumbent as at the review date. | Do not treat the profile as sufficient current-term proof. Obtain current official House member, election-result and term evidence before labelling an incumbent. |
| Abeokuta North LGA executive | Official local-government pages contain inconsistent chairman names/wording in different sections/pages. | Mark current officeholder as disputed/needs review until reconciled against a current official appointment/election/inauguration record. |
| Abeokuta North institutional history | Official LGA history describes its 1981 emergence and re-emergence on 27 September 1991; the official wording around the 1981 merger is inconsistent. | Show sourced historical events with a qualification; do not assert continuous LGA identity from 1960. |

The example illustrates the standard: a page naming a person is not always enough to prove that the person holds the office today. Store the exact claim the source supports and its limitations.

## 6. Source hierarchy and evidence rules

### Preferred sources

1. **Primary official records:** constitutions, laws, gazettes, official electoral results, INEC delimitation notices, official appointment notices, inauguration records, National Assembly and State Assembly member directories, Hansard, votes/proceedings, official state/local government portals and archived government records.
2. **Institutional archives:** National Institute for Legislative and Democratic Studies, National Archives, university repositories, recognised parliamentary archives and international parliamentary datasets (for example, IPU) where provenance is clear.
3. **Secondary corroboration:** reputable Nigerian news organisations, credible academic publications, peer-reviewed research and books from established publishers.
4. **Discovery-only sources:** political directories, crowdsourced websites, social posts and search snippets. These may identify leads but must not be the sole evidence for a current officeholder or contested historical term.

### Fact-level provenance

Every person-term, jurisdiction mapping, office-creation date and institutional-period claim must link to one or more source records. Store:

- Publisher/issuing institution.
- Document/page title.
- Canonical URL.
- Document publication/effective date when known.
- Date accessed/checked.
- Source type (official gazette, INEC, legislature, government portal, Hansard, archive, news, academic, etc.).
- Specific excerpt/page/section or claim supported.
- Archived/captured reference where lawful and available.
- Whether the source supports, contradicts or contextualises the claim.
- Reviewer and review status.

For high-impact current-officeholder claims, prefer a current primary source and corroborate when the primary source is stale, ambiguous or inconsistent. Search-result snippets are not a permanent data source.

Do not scrape a website simply because it is public. Respect its terms, robots rules, copyright, rate limits and applicable law. No unofficial private API, bypass or bulk harvesting. Prefer published datasets and human-reviewed source capture. Never treat a candidate list as proof of election or incumbency: confirm results, court decisions where relevant, inauguration and term status.

## 7. Data quality, freshness and conflict handling

Use explicit statuses:

- `verified`: reviewed against acceptable sources.
- `provisional`: credible evidence exists but primary confirmation or corroboration is pending.
- `disputed`: credible sources conflict.
- `needs_review`: stale or incomplete; do not present as confirmed current.
- `rejected`: claim was found to be wrong; retain an audit trail, not a public assertion.

Every current officeholder row must have `last_verified_at` and `review_due_at`. Freshness thresholds are configurable by office category; do not hard-code assumptions into UI components.

When `review_due_at` passes:

- Keep the historical term record.
- Stop displaying an unverified record as definitively current.
- Show a restrained `Last verified ...; confirmation due` state or `Current officeholder not confirmed`.
- Queue the record for an admin review workflow.

When sources conflict:

- Do not pick the more convenient name.
- Preserve both source references and the conflict status.
- Check publication date, whether the source is primary, term dates, office title, court orders, resignation/death/replacement/acting appointment and page freshness.
- Display the uncertainty without publishing an unsupported incumbent claim.

A correction submitted by a user creates a review item; it must not directly mutate public records.

## 8. Data ingestion and update operations

For the free/low-cost MVP, use a **curated and reviewed dataset**, not a paid political-data API or an unreviewed crawler.

Workflow:

1. Research an office, person, term, boundary or historical event from primary sources.
2. Capture source metadata and exact supporting evidence.
3. Enter or import a draft record through a migration/seed or restricted admin workflow.
4. Run validation: foreign keys, valid date ranges, boundary applicability, overlapping incumbent checks and mandatory source links.
5. A reviewer verifies the record and sets its status.
6. Publish only verified records as confirmed; provisional records are visibly qualified.
7. Re-check current records on a defined schedule and when official change notices appear.
8. Preserve an audit trail for edits, corrections and superseded claims.

Do not allow a coding agent or background scraper to automatically promote extracted names to `verified`. Human review is required for MVP. Design the schema so future ingestion automation can prepare drafts, not bypass review.

## 9. Suggested schema additions

Integrate with `docs/DATA_MODEL.md`; these are logical requirements and may be refined into migrations after review.

### `public_people`

Public identity record: `id`, `display_name`, optional public biography, official image URL if use is permitted, created/updated timestamps. Do not collect private or sensitive personal information.

### `public_offices`

Office definitions: `id`, stable `office_code`, title, level (`local`, `state`, `federal`, `national`), office category, and whether the office is elected, appointed or may have acting/military holders.

### `office_terms`

A time-bounded assignment: `id`, `public_person_id`, `public_office_id`, `jurisdiction_id` (nullable only for truly non-jurisdictional/national offices), `start_date`, `start_date_precision`, `end_date`, `end_date_precision`, `appointment_type`, `party_name` nullable, `record_status`, `last_verified_at`, `review_due_at`, and neutral notes. Derive current status from dates and verified state; do not maintain a manually toggled `is_current` flag as the source of truth.

Precision values should distinguish `day`, `month`, `year` and `unknown`. Do not invent exact dates from year-only evidence. Support acting/interim terms and overlapping assignments where legally possible.

### `civic_sources`

Source catalogue: `id`, publisher, title, URL, source type, publication/effective date, accessed timestamp, archived reference, document identifier and notes.

### `office_term_sources`

Many-to-many evidence links between an office term and source, including claim supported, excerpt/page/section, relation (`supports`, `contradicts`, `contextualises`) and reviewer status.

### `institutional_periods`

Records that an office/institution/jurisdiction was active, not yet created, suspended, abolished, replaced or in transition for a date range. Include notes and source links. This is how the product distinguishes `no office existed` from `we have not found a record`.

### `jurisdiction_events`

Creation, abolition, renaming, split, merger, redelimitation or boundary change events linking predecessor/successor jurisdictions with effective dates and evidence.

### Existing geography mapping

Extend `jurisdiction_geo_memberships` to support effective date ranges and source links so historical constituency-to-LGA resolution is possible.

### Integrity requirements

- No term without a known office and required jurisdiction.
- `end_date` cannot precede `start_date` when both are known.
- Terms must have at least one source before public display.
- Current verified incumbent queries must detect overlapping verified terms for the same single-holder office/jurisdiction and flag them for review rather than silently choosing one.
- Candidate nominations, election results, court decisions and office terms are different entities/events. Do not model candidacy as incumbency.
- Changes are audited; public data editors cannot silently overwrite source history.

## 10. Application query and security rules

- Directory data is public civic information, but write access is restricted to authorised data stewards/admins.
- Authenticated feed resolution uses the signed-in user's server-resolved verified geography.
- Public directory pages can be cacheable only when cache keys include the exact jurisdiction and data-version/freshness strategy. Never cache a personalised response using a client-supplied LGA.
- Read queries should return only the current verified rows needed for the compact module. Fetch historical terms and evidence on the detail/history route.
- Pagination is required for long timelines and source lists.
- Admin imports must validate and use transactions. Do not give the browser or public users database write permissions for directory records.

## 11. Acceptance criteria

- A verified Abeokuta North user sees the correct local, State Assembly, Federal House, Senatorial and State Executive offices based on validated jurisdiction mappings.
- A single officeholder is not shown as representative of an LGA merely because their name or place of residence matches it.
- Each current officeholder has a clickable source and a visible `last verified` date.
- Missing, conflicting or stale information is labelled honestly and is never filled by a model guess.
- Historical timelines distinguish person terms, office existence, jurisdiction creation/boundary changes and periods without elected institutions.
- No pre-1976 Ogun State Governor is fabricated; the timeline explains the sourced predecessor administrative arrangement.
- The app can show that Abeokuta North's current LGA identity has a documented emergence/re-emergence history, while preserving ambiguity in inconsistent official source wording.
- The compact widget does not push the feed below an unnecessarily large block; historical data loads only on demand.
- Admin data changes are audited and user-submitted corrections require review.
- Automated tests cover geography resolution, current-term boundaries, stale records, contradictory sources, missing office periods and no cross-LGA data leakage.

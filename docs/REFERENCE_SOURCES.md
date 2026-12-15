# Reference Sources

Use these as starting points. Framework documentation changes; agents must confirm the relevant page and API for the versions installed in the repository before coding. Legal sources must be checked for current status and interpreted by qualified counsel.

## Reference product

- [OpenStad](https://openstad.org/) — civic participation product and information-architecture reference.
- [OpenStad accessibility](https://openstad.org/toegankelijkheid) — reference platform's accessibility information.
- [OpenStad documentation](https://openstad.org/docs) — platform documentation.

The One Naija pack adapts high-level UX patterns only. It does not copy OpenStad branding, text, imagery or code.

## Next.js and React

- [Next.js App Router documentation](https://nextjs.org/docs/app)
- [Next.js Data Security guide](https://nextjs.org/docs/app/guides/data-security)
- [Next.js Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Next.js `use server` directive](https://nextjs.org/docs/app/api-reference/directives/use-server)
- [React documentation](https://react.dev/)

The Next.js Data Security guide explicitly treats Server Actions as callable endpoints requiring authentication and authorisation checks. See the data-security guide before implementing mutations.

## Supabase

- [Supabase with Next.js quickstart](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
- [Supabase SSR client setup](https://supabase.com/docs/guides/auth/server-side/creating-a-client)
- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Supabase PostgreSQL roles and privileges](https://supabase.com/docs/guides/database/postgres/roles)
- [Supabase Storage access control](https://supabase.com/docs/guides/storage/security/access-control)
- [Supabase database migrations](https://supabase.com/docs/guides/deployment/database-migrations)

Use the current `@supabase/ssr` guide. Confirm version-specific Next.js proxy/middleware conventions rather than copying stale examples.

## Tailwind and accessibility

- [Tailwind CSS responsive design](https://tailwindcss.com/docs/responsive-design)
- [W3C WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/)
- [W3C WCAG overview](https://www.w3.org/WAI/standards-guidelines/wcag/)
- [WAI Forms Concepts](https://www.w3.org/WAI/tutorials/forms/)
- [WAI Keyboard Accessibility](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)

## Security engineering

- [OWASP Next.js Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Nextjs_Security_Cheat_Sheet.html)
- [OWASP Application Security Verification Standard](https://owasp.org/www-project-application-security-verification-standard/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/cheatsheets/)

## Nigeria privacy and identity verification

- [Nigeria Data Protection Commission](https://ndpc.gov.ng/)
- [Nigeria Data Protection Act / GAID resources](https://ndpc.gov.ng/)
- [NDPC General Application and Implementation Directive 2025](https://ndpc.gov.ng/wp-content/uploads/2025/03/NDP-ACT-GAID-2025-MARCH-20TH.pdf)
- [National Identity Management Commission](https://nimc.gov.ng/)

The existence of an official website does not mean a public API or a right to access NIN data is available. Confirm authorisation, integration requirements and legal basis directly through official channels and qualified counsel. Do not rely on unofficial endpoints or third-party claims.

## Test tooling

- [Vitest](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright](https://playwright.dev/docs/intro)
- [axe-core](https://github.com/dequelabs/axe-core)

## Date checked

The reference pages were reviewed for this instruction-pack preparation on **13 December 2026**. Re-check versions, APIs, legal instruments, provider capabilities and plan limits at implementation and before production deployment.


## Nigeria public officeholder and civic-history sources

These sources were identified during the December 2026 design review. They are starting points for human-reviewed records, not guarantees of complete data or stable APIs. Verify each record again at ingestion and before deployment.

### Primary sources

- [Independent National Electoral Commission (INEC)](https://inecnigeria.org/) — official election results, candidate lists, delimitation and election reports. Candidate lists do not prove incumbency; use official results and subsequent legal/inauguration records.
- [National Assembly of Nigeria — Senators](https://www.nass.gov.ng/mps/senators) — official Senate member directory.
- [National Assembly of Nigeria — House Members](https://www.nass.gov.ng/mps/members) — official House member directory.
- [National Assembly member profile example: Abeokuta North/Obafemi-Owode/Odeda](https://nass.gov.ng/mps/single/131) — directory identifies the federal constituency; term details on a profile may be incomplete or stale and must be cross-checked.
- [National Assembly member profile example: Ogun Central](https://nass.gov.ng/mps/single/670) — Senate profile for Afolabi Salisu; verify active term and date against current official records.
- [Ogun State Government — Executives](https://ogunstate.gov.ng/executives) — state executive officeholders.
- [Ogun State House of Assembly](https://www.ogha.og.gov.ng/) — current legislature, members, public documents and past-members area.
- [Abeokuta North Local Government — History](https://abeokuta-northlga.og.gov.ng/history/) — official LGA history; note that the site's wording about its 1981 formation/merger is not fully consistent across pages and requires corroboration.
- [Abeokuta North Local Government — About](https://abeokuta-northlga.og.gov.ng/about/) — present executive-chairman and past-official navigation; check consistency with other official pages before publishing.
- [Ogun State Government — state creation history](https://ogunstate.gov.ng/) — states Ogun was created on 3 February 1976 from the former Western State.

### Parliamentary and institutional archives

- [NILDS repository — House of Representatives Debates, 1960–1961](https://ir.nilds.gov.ng/bitstream/handle/123456789/464/House%20of%20Reps%20Debates%201960%20-%201961%20b%20Volume%20I.pdf?isAllowed=y&sequence=1) — digitised primary parliamentary record.
- [NILDS repository — House of Representatives Votes and Proceedings, First Assembly, 1979–1980](https://ir.nilds.gov.ng/bitstream/handle/123456789/503/Votes%20and%20Proceedings%20House%20of%20Reps%20First%20Assembly%20First%20Session%209th%20Oct%201979-8th%20Oct%201980.pdf?isAllowed=y&sequence=2) — digitised primary parliamentary record.
- [Inter-Parliamentary Union — Nigeria 1979 election summary](https://data.ipu.org/election-summary/PDF/NIGERIA_1979_E.PDF) — parliamentary/election-system context and election dates.
- [INEC 2023 General Election Report — Ogun State section](https://wp1.inecnigeria.org/wp-content/uploads/2024/02/2023-GENERAL-ELECTION-REPORT-1.pdf) — official description of Ogun's LGAs, senatorial districts, federal constituencies and state constituencies as at the 2023 election.

### Source limitations observed during initial review

- Official National Assembly directory pages may be dynamically rendered or contain incomplete/stale profile term details. Do not treat a profile's existence as sufficient evidence that the person is currently serving.
- The Ogun State House of Assembly site exposes current members and a past-members navigation path, but available public text does not establish that its historical archive is complete back to 1960.
- Abeokuta North LGA's official pages contain inconsistent descriptions of the 1981 formation/merger history. Preserve the uncertainty and seek corroboration.
- Digitised parliamentary materials exist for some historic periods (including 1960 and 1979), but that does not establish complete coverage of every constituency and term.
- A third-party aggregator can be useful for discovery but is not the sole authority for publishing a current officeholder.

Do not assume any of these websites offers a public API. Respect terms, robots rules, rate limits and copyright. See `docs/CIVIC_DIRECTORY.md` for the mandatory evidence, review and freshness workflow.

## Nigeria administrative geography and dataset provenance

Reviewed 14 December 2026. These are provenance leads, not an approved production source:

- [xosasx/nigerian-local-government-areas README](https://github.com/xosasx/nigerian-local-government-areas/blob/115524ab9a1c66109c3c6daea9577b0ee7fb1f76/README.md) claims 774 local-area records and acknowledges dr5hn's dataset.
- [xosasx source commit](https://github.com/xosasx/nigerian-local-government-areas/commit/115524ab9a1c66109c3c6daea9577b0ee7fb1f76), [MIT notice](https://github.com/xosasx/nigerian-local-government-areas/blob/115524ab9a1c66109c3c6daea9577b0ee7fb1f76/LICENSE), and [changelog](https://github.com/xosasx/nigerian-local-government-areas/blob/115524ab9a1c66109c3c6daea9577b0ee7fb1f76/CHANGELOG.md). The latest release listed there is 1.4.0, dated 27 July 2022.
- [dr5hn/countries-states-cities-database](https://github.com/dr5hn/countries-states-cities-database) and its [ODbL-1.0 licence](https://github.com/dr5hn/countries-states-cities-database/blob/master/LICENSE). The source relationship is acknowledged by xosasx, but the exact lineage and applicable rights for the Nigerian records have not been traced.

The local catalog has an application revision label (`2026-12-14.1`), but not a pinned upstream snapshot identifier or a row-by-row mapping to upstream numeric/Wikidata identifiers. It normalizes IDs into application slugs and expands the FCT label `Abuja` to `Abuja Municipal Area Council`. The existing validator checks counts, uniqueness, FCT names and parent/type relationships; it does not establish official accuracy, complete upstream correspondence, or licensing rights.

No authoritative government source confirming all 774 local records or the `Abuja` → `Abuja Municipal Area Council` mapping has been verified for this catalog. Before a production seed, obtain an authoritative or appropriately licensed source, document its version and terms, and create an auditable crosswalk for every local ID. Legal review or approval of an alternative source is required to resolve the MIT/ODbL provenance issue. Do not infer production reuse permission from the MIT notice alone.

### Milestone 1 local/test seed

The local Supabase seed is generated from One Naija's existing application catalogue version `2026-12-14.1`, preserving all 811 existing application IDs as database `source_key` values. It does not import the comparison-only temikeezy repository or assert a row-by-row connection to xosasx/dr5hn. The seed stores a provenance record for the local application snapshot only; upstream URL, record keys and licence are unset, and provenance status is `unresolved`. This enables local database/provider/RLS testing but is not a production source approval or legal clearance. See [DEC-019](DECISION_LOG.md) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Official implementation references: [Supabase CLI local development](https://supabase.com/docs/guides/local-development/cli/getting-started), [Supabase CLI configuration](https://supabase.com/docs/guides/local-development/cli/config), [PostgreSQL RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), and [Supabase database testing](https://supabase.com/docs/guides/database/testing). The local stack requires Docker or a compatible container runtime.

### Official partial reference: FCT Area Councils

- [FCTA audited financial statements for the six FCT Area Councils (2020)](https://www.fcta.gov.ng/ova_doc/audited-financial-statements-of-the-six-fct-area-councils-for-the-year-ended-31st-december-2020/) — the official FCTA document index links individual reports for Kwali, Gwagwalada, Kuje, Abaji, AMAC and Bwari. This is primary evidence that FCTA recognises six councils and uses the `AMAC` label. The page does not expand AMAC to the full name or establish that a third-party source's `Municipal`/`Abuja` record is the same unit.
- [FCTA Auditor-General report for the six Area Councils (2021 financial year)](https://www.fcta.gov.ng/7017-2/) — official FCTA notice linking the report and stating it covers six FCT Area Councils.
- [INEC Polling Unit Locator](https://cvr.inecnigeria.org/pu) — official interface exposes State, Local Government, Registration Area and Polling Unit selection. The accessible page does not provide a downloadable, versioned reference dataset or reuse terms, so it is a validation lead rather than an approved seed source.

### Alternative candidate: temikeezy/nigeria-geojson-data

Reviewed 14 December 2026 at commit [`3cd13e6088bf72b0873d7d6fa7cf4cf0294ad9a6`](https://github.com/temikeezy/nigeria-geojson-data/commit/3cd13e6088bf72b0873d7d6fa7cf4cf0294ad9a6).

- The [README](https://github.com/temikeezy/nigeria-geojson-data/blob/3cd13e6088bf72b0873d7d6fa7cf4cf0294ad9a6/README.md) describes States, LGAs and Wards and explicitly calls the project MIT-licensed. The [MIT licence](https://github.com/temikeezy/nigeria-geojson-data/blob/3cd13e6088bf72b0873d7d6fa7cf4cf0294ad9a6/LICENSE) is Copyright (c) 2025 Temi. Preserve this notice if any of its material is incorporated.
- The pinned commit is dated 4 May 2025 and adds the data files in one commit. The README does not identify an upstream source, collection method, authoritative review or row-level identifiers. The MIT declaration does not establish that the dataset is independently sourced or that upstream data rights are cleared.
- Despite the repository name, the documented files are nested/flat JSON, not GeoJSON feature collections. `states.json` uses `Nassarawa`; `lgas.json` includes the FCT entry `Municipal` and visible misspellings or abbreviations such as `AniochaN`, `EthiopeE`, `Abakalik`, `Esan Centtral` and `Badagary`. These are evidence that the files must not be imported as-is; exact official names and parent relationships need source-backed review.
- This repository has not been used to create or replace the local catalog. It is a potentially MIT-licensed comparison source, but it does not currently resolve the authoritative-source, provenance, accuracy, or complete-crosswalk gates. Keep existing application IDs and the provider contract unchanged while evaluating it.

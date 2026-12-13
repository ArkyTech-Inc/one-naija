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

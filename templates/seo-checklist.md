# SEO and indexing checklist: <app name>

One page for the builder, before publish, for every app that has public pages. Full steps: `docs/32-seo-and-indexing.md`. Rules for the request budget: `docs/29-rate-limits-and-request-budget.md` (SEO adds no data reads).

**Skip** this sheet only when every screen is behind a sign-in. Then just check that sign-in and all private screens are `noindex`.

## Routes (step 0)

| Route | Public or private | Robots | Title (under 60) | Description (under 155) | In /sitemap |
|---|---|---|---|---|---|
| `/` | public | index | | | yes |
| | | | | | |
| `/login`, `/admin`, member areas, personal links, redirects, the 404 page | private | noindex | | | no |

## Build

- [ ] Custom domain in `CLEAN_HOSTS`; clean paths on the domain, hash routes on the preview (`templates/public-router.ts`)
- [ ] `src/lib/seo.ts` configured; `usePageSeo(path)` called once in the root router
- [ ] Every public page: unique title and description, canonical on the custom domain, `index, follow`, Open Graph and Twitter tags, JSON-LD (`@graph` with business, website, page, breadcrumb, page's own types)
- [ ] Every private page and the 404 page: `noindex, nofollow`, no canonical, no JSON-LD
- [ ] Header, dropdowns, phone menu, footer and breadcrumbs are `<a href>`; `initLinkNav` called once; no reload, menus close, Back works
- [ ] `/sitemap` page lists every public page and entity; linked from the footer of every public page
- [ ] 1200 x 630 share image on a public https address
- [ ] Only real facts in JSON-LD: no invented ratings, reviews, prices, counts or names
- [ ] No new data read, loop or job added for SEO (first paint still 2 requests on public pages, 0 on revisit)

## Description setting

- [ ] Public marketing copy written (about 150 characters, no internal words)
- [ ] Old value recorded in the hand-over; owner told where to paste it (Settings, General, Description); republished after the owner confirmed

## Verify on the live custom domain

- [ ] `check-seo.mjs` with a Googlebot user agent: titles, descriptions, canonicals, robots, JSON-LD valid, private pages noindex
- [ ] Lighthouse mobile and desktop: SEO ___ Accessibility ___ Best Practices ___ (aim 100); Performance ___ (LCP ___ CLS ___), reported
- [ ] Nav click-test: header, dropdowns, phone menu, footer; address changes, no reload, menus close, Back works, Ctrl or Cmd click opens a new tab
- [ ] `curl` of the address (no JavaScript) returns the public Description, not internal text

## Platform gaps to name in `hand_over`

- [ ] `robots.txt`, `sitemap.xml`, `llms.txt` not served on the custom domain
- [ ] No custom head scripts (Search Console by DNS TXT; Clarity not supported)
- [ ] No pre-rendering for crawlers that do not run JavaScript
- [ ] Single large JavaScript bundle (mobile Core Web Vitals)

Sign-off: builder ______  reviewer ______  date ______

# 32. SEO and indexing for public pages (mandatory when the app has any public page)

Every app with a page that people can open without signing in (a website, landing page, booking or enquiry page, course or product page, certificate check) must be **findable and readable by search engines, AI search tools and link previews**. Do this by default, in the same round as the pages themselves. The owner does not have to ask. It is a pre-publish step, like docs 29 and 30.

An app whose every screen is behind a sign-in (an internal work app) skips steps 2, 5 and 6. It still does step 3: sign-in and every private screen is `noindex`.

**The rule in one line:** each public page has its own title, description, canonical address, robots rule, share tags and structured data; private pages are `noindex`; every menu item is a real link; there is a `/sitemap` page; the app's Description setting is public marketing copy; and none of this adds a single data read.

## What the platform does and does not do (read this first, be honest about it)

| Thing | Status on MyAppz App Builder | What to do |
|---|---|---|
| One HTML shell for every address | The server sends the same HTML for every path. Page-specific tags exist only after JavaScript runs | Set the tags in code on every route change (step 2). Google renders JavaScript and reads them |
| Crawlers that do not run JavaScript (AI crawlers such as GPTBot and ClaudeBot, many link-preview bots) | They read only the shell. They see the app's **Settings, General, Description**, not your page tags | Write that Description as public marketing copy (step 6) |
| `robots.txt`, `sitemap.xml`, `llms.txt` on a custom domain | Not served per custom domain at the time of writing (the address answers 404) | Do not promise them. Build the `/sitemap` HTML page (step 5). Hand the ready-made files to the platform team (`templates/owner-seo-handover.md`) |
| Custom scripts in the page head | Not possible, so no tracking pixels or tag managers by script | Verify the site in Google Search Console with a **Domain property** and a DNS TXT record. Microsoft Clarity needs a head script and is not supported yet: say so, do not fake it |
| Pre-rendering for bots | None | Rely on Google's JavaScript rendering. Keep the first screen light |
| One large JavaScript bundle | The platform serves the app as one file. This hurts mobile Core Web Vitals (one measured public site, with a 3 MB bundle, scored 55 on mobile Lighthouse performance) | Keep the public bundle lean (no heavy libraries on public pages, compress and size images, `loading="lazy"` below the fold). Report the number honestly. A platform fix (code splitting) is needed for more |

Report each row that applies as a **named platform gap** in `hand_over`, with what the owner or platform team must do.

## Step 0: list the routes in the plan

In the plan (`note_request`), add a table of every route with one word each: **public** or **private**.

| Route kind | Examples | Robots |
|---|---|---|
| Public marketing and content | home, programs, about, contact, enquiry, pricing, one page per product, course, branch or event | index |
| Public tools | "verify a certificate" form (the form page, not a result) | index |
| Sign-in and sign-up | `/login`, `/signup`, forgot password | noindex |
| Admin and member areas | `/admin`, `/app/...`, dashboards, portals | noindex |
| Personal or tokenized links | `/certificate/<number>`, `/verify/<number>`, invoice, order or booking links, share links | noindex |
| Redirect-only pages | `/online`, `/course` when they only forward somewhere else, old aliases | noindex |
| The 404 page | any address that matches nothing | noindex |

Also decide the **one public address of each page**: the custom domain, no trailing slash (`/about`, not `/about/`), no duplicate paths. Aliases are mapped to one path in the router.

## Step 1: clean paths on the custom domain

Search engines ignore everything after `#`. A hash-routed site (`#/about`) is one page to Google. So when the app has public pages and a custom domain:

- Copy `templates/public-router.ts` as `src/lib/router.ts` (instead of `templates/shell/router.ts`) and put the custom domain, and its `www` form, in `CLEAN_HOSTS`.
- On those hosts the app uses clean paths with `history.pushState`. On the builder preview and platform links (inside a frame or under a path prefix) it keeps hash routes, which work anywhere. Both routes show the same pages.
- Old links like `https://<domain>/#/about` are rewritten to `/about` in place.
- Signed-in work apps with no public pages keep `templates/shell/router.ts` (hash routes, core rule 6).

## Step 2: head tags and structured data on every public route

Copy `templates/seo.ts` as `src/lib/seo.ts`. Configure it once, with the app's real facts, then call `usePageSeo(path)` once in the root router (not in every page).

```ts
// src/lib/seo-config.ts (imported once, before the first render)
import { configureSeo } from "@/lib/seo";
import { BRAND, COURSES } from "@/lib/brand"; // the constants the site already uses on screen

configureSeo({
  origin: "https://example.com",              // the custom domain
  siteName: BRAND.name,
  locale: "en_US",
  description: BRAND.metaDescription,          // public marketing copy, same text as the Description setting
  image: BRAND.shareImageUrl,                  // 1200 x 630, https
  organization: {                              // one schema.org node, real facts only
    "@type": "LocalBusiness",
    name: BRAND.name,
    telephone: BRAND.phone,
    address: { "@type": "PostalAddress", streetAddress: BRAND.street, addressLocality: BRAND.city, addressCountry: BRAND.country },
    sameAs: BRAND.socialLinks,
  },
  pages: {
    "/": { title: "Acme Dental, family dentist in Austin", description: "Check-ups, braces and emergency care in Austin. Book online." },
    "/services": { title: "Services · Acme Dental", crumb: "Services", description: "Every treatment we offer, with what to expect at each visit." },
    // one entry per public route, in the order the site map shows them
  },
  resolve: (path) => {                           // pages made from a list in code or already-loaded data
    const m = path.match(/^\/courses\/([^/]+)$/);
    const c = m && COURSES.find((x) => x.slug === decodeURIComponent(m[1]));
    return c ? { title: `${c.title} · ${BRAND.name}`, crumb: c.title, parents: [{ name: "Courses", path: "/courses" }], description: c.summary,
      nodes: [{ "@type": "Course", name: c.title, description: c.summary, provider: { "@id": "https://example.com/#org" } }] } : null;
  },
  isPrivate: (p) => ["/login", "/signup", "/admin"].includes(p) || p.startsWith("/app/") || p.startsWith("/certificate/"),
});
```

What every public page must have after the route changes (the helper sets all of it):

| Tag | Rule |
|---|---|
| `<title>` | Unique, under 60 characters, the page's topic first and the brand last |
| `meta description` | Unique, under 155 characters, plain sentences that say what the page offers |
| `link rel="canonical"` | The page's own address on the **custom domain**, also when the page is opened on a platform link or the preview |
| `meta robots` | `index, follow, max-image-preview:large` on public pages |
| Open Graph and Twitter | `og:type`, `og:site_name`, `og:locale`, `og:title`, `og:description`, `og:url`, `og:image`, `twitter:card` (`summary_large_image` when there is an image), `twitter:title`, `twitter:description` |
| JSON-LD | One `@graph` per page: the business node (once, with an `@id`), a `WebSite`, a `WebPage`, plus the page's own nodes and a `BreadcrumbList` on every page except home |

Pick the schema.org types that fit, and fill them only with facts the app already shows on screen:

| The business or page | Type |
|---|---|
| School, college, coaching | `EducationalOrganization` (+ `Course` per programme) |
| Shop, clinic, gym, salon, restaurant, any place with an address | `LocalBusiness` or its subtype (`Dentist`, `HealthClub`...), with address, phone, opening hours |
| Everything else | `Organization` |
| A branch or location page | A second organisation or `LocalBusiness` node with `parentOrganization` pointing at the business |
| A course or programme | `Course` with `provider` |
| A thing you sell | `Product` (add `offers` only with a real price and currency) |
| A dated event | `Event` (real date, place and organiser) |
| Questions and answers that are visibly on the page | `FAQPage` |

**Never invent** a rating, review, price, number of students, award, address or person. If the app does not show it, it does not go into JSON-LD. Do not add `aggregateRating` unless real reviews are shown on the page.

## Step 3: noindex for everything that is not for search

`isPrivate` returns true for every row marked noindex in step 0. The helper then sets `robots` to `noindex, nofollow`, removes the canonical and the JSON-LD, and leaves the page's own title. The 404 page is also `noindex` and its tab title says "Page not found". Do not link to private pages from public navigation (the sign-in link in the header is the one normal exception: it is `noindex` and that is fine).

## Step 4: navigation is made of real links

Crawlers follow `<a href>`. They do not click buttons or run `onClick`. Every item in the header, dropdown menus, the phone menu sheet, the footer and the breadcrumbs is an `<a>` with a real `href`, styled to look the same as before:

```tsx
import { linkTo } from "@/lib/seo";
import { pathMode } from "@/lib/router";

<a {...linkTo("/services", pathMode())} className="px-3 py-2 text-sm hover:text-foreground">Services</a>
```

- Call `initLinkNav(navigate)` once at start-up (`navigate` from the router). One document-level click handler then keeps the app a single-page app: no reload, the browser Back button works, new-tab clicks (Ctrl, Cmd, middle button) go to the browser, and menus and sheets still close because their own click handlers run first.
- Buttons stay buttons for actions (save, submit, open a dialog). Use a link only for going somewhere.
- Breadcrumbs: visible links, matching the `BreadcrumbList` in JSON-LD.
- Links to outside sites that you do not control get `rel="noopener noreferrer"`.

## Step 5: an HTML site map page, linked from the footer

The platform does not serve `sitemap.xml` on a custom domain, so make a public page at `/sitemap` that links **every public page and every public entity** (each branch, course, product, event), and link it from the footer of every public page. It is also useful to people. Build it from the same config (zero reads):

```tsx
import { publicPages } from "@/lib/seo";
import { linkTo } from "@/lib/seo";
import { pathMode } from "@/lib/router";
import { COURSES } from "@/lib/brand"; // entities the app already holds in code; for data-driven lists use the list the page already loaded

export function SiteMap() {
  const clean = pathMode();
  const link = (to: string, label: string) => <li key={to}><a {...linkTo(to, clean)} className="underline underline-offset-4">{label}</a></li>;
  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-semibold">Site map</h1>
      <ul className="mt-6 space-y-2">
        {publicPages().filter(([p]) => p !== "/sitemap").map(([p, s]) => link(p, s.crumb ?? "Home"))}
      </ul>
      <h2 className="mt-8 text-xl font-semibold">Courses</h2>
      <ul className="mt-3 space-y-2">{COURSES.map((c) => link(`/courses/${c.slug}`, c.title))}</ul>
    </main>
  );
}
```

Add `/sitemap` to `pages` in the config too, so it has its own title and appears in search.

## Step 6: the app's Description setting is public copy

The app's **Settings, General, Description** is what non-JavaScript crawlers, AI crawlers and share previews read. It is often left as an internal note ("only you see this"). It must be **public marketing copy**: what the business is, who it is for, where it is, the first thing to do. About 150 characters, plain sentences, no internal words (admin, portal, leads, fees), no keywords stuffed in.

- You cannot change it from code. Write the new text in the hand-over and tell the owner exactly where to paste it (Settings, General, Description), then republish when they say it is done.
- Settings are not versioned with code (doc 15): write the old value in the hand-over before the owner changes it.
- Keep it in step with the `description` you gave the home page in the config.

## Step 7: the request budget still holds

SEO adds **zero data reads**. The head helper, the link handler and the site map page read only constants in code and data the page has already loaded through the request gate. Never add a read, a loop or a job just to build tags, a site map or JSON-LD. Public pages stay at 2 requests on first paint and 0 on a revisit (doc 29). If an entity page is made from data, its tags are set from the one list or record the page already loaded; until it loads, the page shows its generic tags, and `noindex` is not set because of loading.

## Step 8: verify before publish, and again on the live link

Run these on the **live custom domain** after publishing (the preview address uses hash routes and canonicals point to the custom domain, so the preview cannot prove them). Test the preview first for layout, the live link for SEO.

**1. Headless browser with a Googlebot user agent.** For every public route, and for the private and 404 routes, print the title, description, canonical, robots and whether the JSON-LD parses:

```js
// check-seo.mjs: npm i puppeteer-core, then: node check-seo.mjs https://example.com / /services /sitemap /login /no-such-page
import puppeteer from "puppeteer-core";
const [origin, ...paths] = process.argv.slice(2);
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox", "--headless=new"] });
const page = await browser.newPage();
await page.setUserAgent("Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)");
for (const path of paths) {
  await page.goto(origin + path, { waitUntil: "networkidle2", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1500));
  console.log(path, JSON.stringify(await page.evaluate(() => ({
    title: document.title,
    description: document.querySelector("meta[name=description]")?.content,
    canonical: document.querySelector("link[rel=canonical]")?.href,
    robots: document.querySelector("meta[name=robots]")?.content,
    ogImage: document.querySelector("meta[property='og:image']")?.content,
    jsonLd: (() => { try { return JSON.parse(document.getElementById("page-jsonld")?.textContent || "null")?.["@graph"]?.map((n) => n["@type"]); } catch { return "INVALID JSON"; } })(),
    h1: document.querySelector("h1")?.textContent?.slice(0, 80),
    links: new Set([...document.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href"))).size,
  }))));
}
await browser.close();
```

Pass when: every public page has a unique title and description, a canonical on the custom domain equal to its own address, `index, follow...`, an `h1`, valid JSON-LD with the types you expect; every private page and the 404 page say `noindex`; the home page lists the main links as `a[href]`.

**2. Lighthouse** (mobile and desktop) on the home page and one inner page:

```
npx lighthouse https://example.com/ --only-categories=seo,accessibility,best-practices,performance --form-factor=mobile --output=json --output-path=./lh-mobile.json --chrome-flags="--headless=new --no-sandbox"
```

Aim for **SEO 100, Accessibility 100, Best Practices 100**. Performance is reported, not promised: give the mobile number, LCP and CLS, and name the bundle size as the platform gap if it is low.

**3. Click-test the navigation** in a headless browser: click every header, dropdown, phone-menu and footer link; check the address changes, the page changes with no full reload (a `window` marker set before the click is still there after), menus and the phone sheet close, and Back returns to the previous page. Also open one link with Ctrl or Cmd held: it must open as a normal new tab.

**4. Read the Description setting.** Fetch the live address without JavaScript (`curl`) and confirm the `description` it returns is the public copy from step 6, not internal text.

## Hand-over lines (copy into `hand_over`)

- The routes table from step 0, with each route index or noindex.
- The check-seo output summary and the three Lighthouse scores, mobile Performance with LCP and CLS.
- Platform gaps found (rows of the first table of this doc), each with who must act.
- The exact public Description text for the owner to paste, and the old value.
- The owner checklist: `templates/owner-seo-handover.md`, optional, for after launch.

## Common mistakes

| Mistake | Fix |
|---|---|
| Hash routes on the custom domain | Clean paths on `CLEAN_HOSTS` (step 1) |
| One title and description for the whole site | Per-route config (step 2) |
| Canonical points at the platform link or the preview | `origin` is always the custom domain |
| Menu items are `<button onClick>` | `<a href>` with `linkTo` (step 4) |
| Result pages (`/verify/<number>`, `/certificate/<number>`) indexed | `isPrivate` (step 3) |
| Internal text in the Description setting | Public copy (step 6) |
| Invented stats, ratings or testimonials in JSON-LD | Only what the page already shows |
| A read added to build the site map | Use constants or lists already loaded (step 7) |
| `robots.txt`, `sitemap.xml` or Clarity promised to the owner | Name them as platform gaps |

## See also

`templates/seo.ts` and `templates/public-router.ts` (the code), `templates/seo-checklist.md` (the one-page sheet), `templates/owner-seo-handover.md` (the owner's optional post-launch list), `12-metadata-branding-sharing.md` (share previews), `15-verify-and-publish.md` (the publish steps), `29-rate-limits-and-request-budget.md` (the request budget).

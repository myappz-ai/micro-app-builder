# After launch: search and indexing checklist for the owner

An optional handover note. The builder gives it to the owner with the hand-over, for the weeks after a public site goes live. It comes from a 10-step "two weeks after launch" checklist. Most of it is free and takes about an hour. The builder already did the on-page work (`docs/32-seo-and-indexing.md`); these steps need **your** accounts, so the builder cannot do them for you.

No passwords, tokens or keys go in a chat. You sign in yourself.

## First, three things the builder will have told you

1. **Description:** in App Builder, open the app, Settings, General, Description, and paste the public text the builder wrote. Tell the builder so it can republish. This is what AI crawlers and link previews read.
2. **Search Console needs a DNS record.** The platform cannot add scripts to the page head, so verify the site as a **Domain property** with a TXT record in your domain provider's DNS settings.
3. **Some files are not served yet** on a custom domain (`robots.txt`, `sitemap.xml`, `llms.txt`), and the platform has no pre-rendering. The builder lists these as platform gaps. Samples to give the platform team are at the end of this page.

## The checklist

| # | Do this | Where | Notes |
|---|---|---|---|
| 1 | **Page indexing.** Open the Pages report, check why pages are "not indexed", **check noindex pages first**. Public pages should not be noindex; sign-in, admin, member and personal links should be | Google Search Console, Indexing, Pages | Add the site as a Domain property first (DNS TXT). Use URL Inspection, then Request indexing, for the home page and the main pages. Allow a few days |
| 2 | **Striking-distance keywords.** Find searches where the site ranks at positions 11 to 20 (page 2). Improve the matching page's title, description and headings for those searches | Search Console, Performance, filter Position 11 to 20 | Needs a few weeks of data. If Search Console is connected in Composio, the builder can pull this list for you |
| 3 | **Bing.** Add the site to Bing Webmaster Tools and import it from Google Search Console | Bing Webmaster Tools, Import from Google Search Console | Do it after step 1. A sitemap file is not served on a custom domain yet, so import instead of submitting one |
| 4 | **Core Web Vitals.** Check LCP, INP and CLS, on phones first | Search Console, Core Web Vitals; or PageSpeed Insights | Real-user data appears only after enough visits. The lab score is a guide. A low mobile score is usually the single large JavaScript bundle (a platform gap) |
| 5 | **Crawl stats.** Check how often Google visits and whether it hits errors | Search Console, Settings, Crawl stats | Look for a rising number of crawled pages and no server errors |
| 6 | **Google Alerts for the brand.** Make an alert for the brand name, the owner's name and the main product names | google.com/alerts | Free. Helps you spot mentions and fake copies |
| 7 | **AI citations.** Ask ChatGPT, Claude, Perplexity and Gemini the questions a buyer would ask. Note whether the site is mentioned or linked, and what they say | The AI tools, or a paid citation tracker if you want to track it weekly | AI crawlers that do not run JavaScript read only the Description setting, so keep it public and clear |
| 8 | **Competitor keywords.** See which searches competitors rank for that you do not cover. Add a page or a section for each real gap | A paid tool such as Ahrefs or Semrush | Needs a paid account. Optional |
| 9 | **Site audit.** Run a free audit of the live site and fix what it flags | Lighthouse in Chrome DevTools, or a free online audit | The builder already ran Lighthouse; compare the numbers |
| 10 | **Session recordings.** Watch how real visitors use the site, and send the findings to your AI assistant for analysis | Microsoft Clarity | **Not available yet:** it needs a head script and App Builder does not allow one. Do this when the platform supports it |

## What to expect

Indexing is not instant. New sites usually need days to weeks to appear, and rankings take longer. Do not judge the work in the first week. Check steps 1, 2 and 5 again after two weeks.

## Files for the platform team (not served on a custom domain yet)

Replace the domain and the lists with the app's real public pages. The `/sitemap` page the builder made is the source of the list.

`robots.txt`:

```
User-agent: *
Allow: /
Disallow: /admin
Disallow: /app
Disallow: /login
Disallow: /signup

Sitemap: https://example.com/sitemap.xml
```

`sitemap.xml`:

```
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://example.com/</loc></url>
  <url><loc>https://example.com/services</loc></url>
</urlset>
```

`llms.txt` (a short plain-text summary for AI tools):

```
# Business name

> One or two sentences of public marketing copy: what the business is, who it is for, where it is.

## Pages
- [Services](https://example.com/services): what each page offers, in one line
```

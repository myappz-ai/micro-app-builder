# Changelog

## 1.10.0 (2026-12-09)

Goal: every site an agent builds is findable by search engines, AI search and link previews, by default, without the owner asking.

- New doc 32, SEO and indexing for public pages, a mandatory pre-publish step for any app with a public page: list every route as public or private; clean paths on the custom domain (search engines ignore `#`); per-route title, description, canonical on the custom domain, robots rule, Open Graph and Twitter tags and JSON-LD (business, website, page, breadcrumb, plus Course, Product, Event or FAQ where real); `noindex` for sign-in, admin, member areas, personal and tokenized links, redirect pages and the 404 page; real `<a href>` links in every menu, the phone sheet and the footer, still single-page (no reload, menus close, Back works); an HTML `/sitemap` page linked from the footer; the Description setting as public marketing copy; only real facts, never invented stats, reviews or names; zero added data reads (doc 29).
- Verification on the live custom domain: a headless browser with a Googlebot user agent (script in the doc), Lighthouse aiming for SEO, Accessibility and Best Practices of 100, and a click-test of the navigation.
- Honest platform limits written down: `robots.txt`, `sitemap.xml` and `llms.txt` are not served per custom domain; no custom head scripts (so Search Console by DNS TXT, and no Clarity); no pre-rendering for crawlers that do not run JavaScript; one large bundle hurts mobile Core Web Vitals.
- New code: `templates/seo.ts` (head tags, JSON-LD, real links that stay single-page) and `templates/public-router.ts` (clean paths on custom domains, hash routes elsewhere). New sheets: `templates/seo-checklist.md` (builder) and `templates/owner-seo-handover.md` (optional post-launch list for the owner: Search Console page indexing and noindex check, striking-distance keywords, Bing import, Core Web Vitals, crawl stats, Google Alerts, AI citations, competitor keywords, site audit, Clarity once supported).
- Wired into the rest: new CORE rule 8 and a Done-means box; AGENTS.md step 6 and a hard rule; doc 15 pre-publish item 8; doc 12 now says the Description setting is public; first-prompt template, project instructions, feature checklist and hand-over template updated; README row 32 and rule 13; `llms.txt` entries. Existing section numbers are unchanged (docs 29 and 30 still hold the request budget).

## 1.9.1 (2026-12-02)

Goal: the first message in a new chat, and the look of the app, should be as clear as the CORE page.

- New `core/02-first-prompt-template.md`, in Part 1 after the CORE page and the bus example: a copy-paste first prompt with the playbook link, the App Builder connector line, placeholders for workspace, sub-account and dashboard, the brief fields, and five roles (product researcher, CTO plan that stops and shows the plan, CTO build, QA test, CTO publish). Includes a no-stop variant and a filled dental clinic example. README section "Copy this first prompt".
- Firm rule, in the template and in CORE: before any screen, check App Builder blocks (`list_blocks`, including the layout group, and `list_screens`) and playbook components (`templates/shell/` and the other templates). Reuse them first. Custom code only when nothing fits, and say why in `hand_over`. The PLAN role maps each screen to the blocks and components it will use.
- The template also asks for a design direction first (2 or 3 style options, or a screenshot), one design system everywhere, no generic purple look, clear primary actions, daily-user speed, accessibility, role-based data, notifications, reports, settings the owner can edit, performance (docs 29 and 30), launch, and QA additions (first five minutes, clean test data, sign-up / sign-in / password reset on the live link).
- New doc 31, industry look and feel, linked from CORE, the first-prompt PLAN step and the README: compact starting points for 30 kinds of business (palette, Google Fonts pairing, layout, imagery, signature patterns, what to avoid, names to look at). Palettes are suggested starting points, not official brand colours. The client's brand always wins.


## 1.9.0 (2026-12-01)

Goal: the moment an AI reads the playbook, it builds a complete app (app shell, dashboard, roles, every screen, responsive, a real look) instead of a bare backend.

- New `core/00-CORE.md`, read first: what a complete work app is (app shell with side menu, top bar, account menu, notifications and phone tab bar; dashboard home; list, detail and form screens; roles; settings; sign-in; public pages; states), the mandatory feature expansion before code (people, 15 to 25 features, a screen list with nav placement and roles, the definition of done), the build in order with the real App Builder MCP tool names (`get_instructions`, `note_request`, `list_screens`, `list_blocks`, `get_block`, `define_collection`, `write_files`, `look_at_app`, `check_url`, `hand_over`, `publish_app`...), look and feel, the rules never skipped (four states, 375 and 1440 px, request budget, real data, wiring traps, safety) and a "done means" checklist.
- New `core/01-example-bus-booking.md`: "build me a bus booking app" expanded into people, 22 features, 18 screens with nav placement and roles, data and build order.
- New app shell code in `templates/shell/`: `AppShell.tsx` (side menu that collapses to icons, top bar with search, notifications and account menu, phone menu sheet and bottom tab bar, nav filtered by role), `App.tsx` (providers, sign-in gate with forgot and reset password, roles, one route per planned screen), `Dashboard.tsx` (key numbers, today's work, needs attention; four states per block through the request gate) and `router.ts` (hash routes). Type-checked and rendered at 1440 px and 375 px before release.
- `PLAYBOOK.md` and the PDF are now built in three parts: Part 1 read first (CORE, the example, the shell code), Part 2 reference, Part 3 appendix (docs 06, 07 and 18, the Ads Hub and Meta material). The build fails unless `core/` comes first.
- Real tool names everywhere: paraphrases such as "note the request", "preview screenshot", "hand over", "link check", "live status", "version history" and "search platform actions" are replaced by `note_request`, `look_at_app`, `hand_over`, `check_url`, `get_live_status`, `list_versions` and `search_actions`; garbled sentences fixed. Doc 01 now lists the real App Builder tools and backend calls (`useAccountQuery`, `apps_run_action`, `apps_change_data`) instead of a neutral pseudo-API; doc 05 uses them too.
- `[Your Platform]` replaced with MyAppz App Builder. The private platform add-on is now only for other platforms.
- Doc 08 split into Shared rules, Part A for work apps (the app shell, states, numbers, lists) and Part B for marketing pages and member apps, with one rule for images: work apps need none; marketing pages use the business's own photos or visuals drawn in code, never stock placeholders.
- Docs 04, 15, 19, 20, the feature checklist and the project instructions now require the screen list with nav placement and check that every screen is reachable and looked at. The Ads Hub source map moved from doc 05 to doc 06.
- README, `AGENTS.md` and `llms.txt`: the one main link is the plain-text https://raw.githubusercontent.com/myappz-ai/micro-app-builder/dist/PLAYBOOK.md (the PDF stays attached to releases for people).

## 1.8.1 (2026-12-01)

- `PLAYBOOK.md` (and the PDF) now hold the entire playbook: the introduction, the rules for AI agents from `AGENTS.md` right after it, every doc, every template and code file, the changelog and the contributing guide, with a contents list at the top. Each file is copied verbatim.
- The build fails if any file under `docs/` or `templates/` is missing or not copied verbatim. One shared file list (`scripts/playbook_files.py`) drives both builds.
- The secrets and em dash check now also covers `AGENTS.md`, `llms.txt` and the `.ts` templates.

## 1.8.0 (2026-12-01)

- New doc 29, rate limits and the request budget, mandatory for every app: 6 requests or fewer on a screen's first paint (2 on public pages) and none on a warm revisit; one request gate for every call (3 in flight, no double reads, one global pause on "Too many requests" honouring `Retry-After`, reads retry at most twice with backoff and jitter, writes never); no bulk jobs on page open (a button, stop on the first refusal, last run kept in app data); safe storage with a memory fallback; tabs loaded on open, counts from the server, `queryMany`, paging, debounced search; `Promise.allSettled` for independent lists; keep the last good data; no timer under 60 seconds and none while hidden; build-time rules and a preview mode; recommendations for the platform team.
- New doc 30, pre-publish performance review: the manual review a person runs before publish (Network tab counts, warm revisit, 60 seconds of idle, hidden tab, builder preview, slow and offline, a safe slow-down test, a code search for request-storm patterns), a result table and sign-off. One-page sheet in `templates/performance-review-checklist.md`.
- New code templates: `templates/request-gate.ts` and `templates/safe-storage.ts`, included in `PLAYBOOK.md`.
- AGENTS.md, project instructions and README: passing the request budget and the review is now a hard rule before publish.
- Docs 08 and 24: the fixed 5, 10, 15, 20 second auto-retry is replaced by the request gate's backoff (it fought the "never retry rate limits" rule in docs 02, 05 and 13). Doc 15 adds the review to the checks before hand-over; doc 13 points to doc 29; doc 17 adds the "Too many requests" row.

## 1.7.0 (2026-12-01)

- New doc 22, WhatsApp campaigns and automations: a template pack, the bulk campaign order (contact group, draft, schedule, owner approval), workflows started by CRM tags with ready recipes, and a daily sync for reminders that depend on dates.
- New doc 27, money, staff and HR: payments with app orders where only the platform marks an order paid, owner / staff / member layouts from one sign-in, staff self-service matched by login email, HR and payroll in app data because HR modules are closed to apps, and QR check-in.
- New doc 28, case study Gym Hub: an app grown one request at a time, how the owner worked, the rounds and the bugs worth knowing.
- Speed (13): load each area and tab only when needed and prefetch the rest when idle; one shared request per list, cleared on every write; cache only a member's own rows on their phone; clear every cache on sign-out.
- Smart launch (23): show a known person's area at once from a saved copy of the session and check it in the background; screen memory for apps that switch screens with tabs.
- Troubleshooting (17): the UTC date bug from `toISOString()`, build-check surprises (imports in a separate save, HTML in strings read as raw tables, keys for arrays of icons), WhatsApp workflow and campaign approvals.
- Verify (15): test links meant for AI tools with an AI fetch tool; release downloads fail for many agents.
- The single-file `PLAYBOOK.md` is also published to the `dist` branch on every push to `main`, so AI tools can read it at a plain URL. `llms.txt` and `AGENTS.md` point there and list every doc as a fallback.

## 1.6.0 (2026-11-29)

- New docs 23 to 26, from a live member portal and home-screen app: smart launch and screen memory, self-healing styling and stale-publish reload, file uploads, and mobile / PWA / embedded polish.
- Data layer and dedup: `owner` lists are per browser session (upsert by a stable id or email, merge on read); public rows can only be changed by the visitor who created them (append-only log for shared admin content); unique membership numbers are claimed once and never reused.
- Build and publish: when the person has asked (or given standing approval), always publish after verifying; check that nobody published a newer version; confirm the live link; apps must recover from HTTP 423 and from a CSS host that failed to load.
- Sign-in, UI and metadata: slim mobile sign-up, homepage calls to action that lead with a free entry, hide the install toast on auth and admin screens, `apple-touch-icon` and title on every route, automatic retries and a Try again on every section.

## 1.5.0 (2026-11-26)

- License is now MIT for the whole playbook, so partners can rebrand and resell it. Copies keep the copyright and permission notice.
- PLAYBOOK.md and App-Builder-Playbook.pdf are no longer committed. CI builds them on every push and pull request, and attaches them to each GitHub release. The link to share is now the latest-release download link.
- White-label: the docs say [Your Platform] instead of a brand name.
- Added SECURITY, CODE_OF_CONDUCT, issue templates and a pull request template.

## 1.4.0 (2026-11-25)

- Renamed the repository from app-builder-community to micro-app-builder (old links redirect). Title, links and build scripts updated.
- LICENSE is now the official CC BY 4.0 text, so GitHub detects it.
- Topics, description and homepage set.

## 1.3.0 (2026-11-25)

- One shareable PDF, `App-Builder-Playbook.pdf`, rebuilt on every push; README now gives one link to share.

## 1.2.0 (2026-11-25)

- Businesses are called **sub-accounts** everywhere (was "workspace").
- README: "Before you start: create your account" and "Which link to use" (people, AI agents, coding agents).
- New `AGENTS.md` (where an AI agent starts) and `llms.txt` (short index for AI tools).

## 1.1.0 (2026-11-25)

- Platform-neutral: generic names for sub-accounts, builder steps and data calls; link domains as placeholders; platform specifics move to a private add-on.
- New doc 21: integration routes (Connector Hub first with sign-in redirect, direct API with server-side secrets, MCP for the AI).
- New doc 20: one prompt to a finished app, with device bridges for phone-only data.
- Case study anonymised; lessons kept.
- Added licence, contributing guide, check script and GitHub workflow.

## 1.0.0 (2026-11-25)

- First version, written from the Ads Hub build: 20 docs, 4 templates, single-file `PLAYBOOK.md`.

# Changelog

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

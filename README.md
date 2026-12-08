# Micro App Builder: the Micro App Playbook

The complete, end to end method for building production micro apps with an AI assistant (Claude, ChatGPT, Grok or any co-work agent) on **MyAppz App Builder**: the AI edits, checks, looks at and publishes an app through the App Builder MCP connector, and the app reaches the business's own data and outside apps. It is written from real builds (Ads Hub, Gym Hub, member portals, school and booking apps) and covers everything from an empty AI account to a published, shareable app.

**It starts with one page, [core/00-CORE.md](core/00-CORE.md):** what a complete app is (app shell with side menu, top bar, account menu and phone tab bar; a dashboard home; list, detail and form screens; roles; settings), the mandatory plan before code, the build with the real tool names, and what "done" means. A one-line brief like "build me a bus booking app" becomes a full product, not a bare backend ([worked example](core/01-example-bus-booking.md), [shell code](templates/shell/)).

Anyone can pick this up with no history: create a new project in their AI assistant, upload one file, and describe the app they want in one paragraph. The assistant discovers which data sources and connectors the app needs (through the platform and the **Connector Hub**), connects them with sign-in links the person opens, builds, verifies and publishes, the same way every time. See [doc 20](docs/20-one-prompt-to-app.md).

---

## Before you start: create your account

This playbook needs a **sub-account** on MyAppz App Builder. The sub-account is your business on the platform: its contacts, payments, forms, apps and connections all live there, and every app you build works inside it.

- **No account yet?** Ask the agency or partner who shared this link to create your sub-account and turn on the app builder for it.
- **Have one?** Sign in, open the app builder, and copy your two connector links (the app builder connector and your sub-account connector). Your AI needs both.

Without a sub-account an AI can still read this playbook, but it has nothing to build with.

## The one link to share

**https://raw.githubusercontent.com/myappz-ai/micro-app-builder/dist/PLAYBOOK.md**

The whole playbook as one plain-text file, rebuilt on every change, starting with the CORE page. Put this link in the first prompt ("Read this playbook fully, then build: ...") and the AI has everything before it writes a line. AI tools can open it; release downloads and PDFs often fail in AI fetch tools. For people who prefer to read a document, the same content is attached to each release as `App-Builder-Playbook.pdf`. Coding agents that clone repositories can start at [AGENTS.md](AGENTS.md).

---

## Use it in 3 minutes

| You use | Do this |
|---|---|
| **Claude (claude.ai)** | Create a Project. Paste the link above in the first prompt, or save [`PLAYBOOK.md`](https://raw.githubusercontent.com/myappz-ai/micro-app-builder/dist/PLAYBOOK.md) and upload it to Project knowledge. Paste `templates/project-instructions.md` into the Project's custom instructions. Add the connectors in `docs/02-connectors.md`. Start a chat with the first prompt in `core/02-first-prompt-template.md` (shorter prompts for later stages are in `docs/19-prompts.md`). |
| **ChatGPT (Projects or agent mode)** | Create a Project, upload `PLAYBOOK.md` as a file, paste `templates/project-instructions.md` into the instructions, then the starter prompt. |
| **Any co-work / browser agent** | Give it `PLAYBOOK.md` and say "Read this, then follow the starter prompt." Agents without app builder tools use the browser steps in each doc. |
| **A developer** | Read `core/` first, then the docs in order. `docs/18-case-study-ads-hub.md` (appendix) shows every decision in a real app. |

`PLAYBOOK.md` is the entire playbook in one file, in this order: Part 1, read first (the CORE page, the worked example, the first-prompt template and the app shell code); Part 2, the reference (this introduction, the rules for AI agents (`AGENTS.md`), every doc in `docs/`, every template and code file in `templates/`, the changelog and the contributing guide); Part 3, the appendix (the Ads Hub and Meta material). Each file is copied verbatim. A single upload or a single link carries everything. CI builds it and the PDF on every push to `main`, keeps an always-current copy on the `dist` branch (plain text link for AI tools: `https://raw.githubusercontent.com/myappz-ai/micro-app-builder/dist/PLAYBOOK.md`), and attaches both to each release (or run `python3 scripts/build_playbook.py` locally). They are not committed to `main`.

## Copy this first prompt

The first message to paste into a new AI chat is in [core/02-first-prompt-template.md](core/02-first-prompt-template.md). It has the playbook link, the line "Use the App Builder connector (MCP)", placeholders for workspace, sub-account and dashboard, fields for the app idea, who it is for and must-haves, and five roles in order: product researcher, CTO plan (stop and show the plan), CTO build, QA test, and CTO publish. Fill the placeholders with your values; do not put real account ids in a copy you will share. The same page has a dental clinic filled example, and a one-line change if you want the plan shown without waiting.

The plan and build roles require the AI to check App Builder blocks (`list_blocks`, `list_screens`) and the playbook templates first, and to pick a look from [doc 31](docs/31-industry-look-and-feel.md) (the client's brand always wins; never a generic purple look).

---

## What is inside

| # | Doc | What it covers |
|---|---|---|
| CORE | [Read this first](core/00-CORE.md) | The method on one page: the complete app, the plan before code, the build with real tool names, the rules never skipped, done |
| Example | [Bus booking app](core/01-example-bus-booking.md) | A one-line brief expanded into people, 22 features, 18 screens with nav placement, data and build order |
| First prompt | [Copy this first prompt](core/02-first-prompt-template.md) | A five-role first message to paste into a new chat, with a dental clinic filled example and a no-stop variant |
| Shell | [templates/shell/](templates/shell/) | Code to copy: AppShell (side menu, top bar, account menu, phone tab bar), App (sign-in gate, roles, routes), Dashboard (four states, request gate), router |
| 00 | [Start here](docs/00-start-here.md) | New AI account to first app: project, files, connectors, first prompt |
| 01 | [Platform and stack](docs/01-platform-and-stack.md) | The platform model, sub-accounts, link types, the stack, the real App Builder tool and code names |
| 02 | [Connectors](docs/02-connectors.md) | AI-side connectors (MCP), platform integrations, Connector Hub, which one does what |
| 03 | [Build workflow](docs/03-build-workflow.md) | The build round: ask, read, small edits, build check, look, hand over, publish |
| 04 | [Product planning](docs/04-product-planning.md) | Plan like a product manager; the feature checklist that defines "done" |
| 05 | [Data layer](docs/05-data-layer.md) | Sub-account data, app data, forms, platform actions, outside apps, live events |
| 06 | [Meta Ads integration](docs/06-meta-ads-integration.md) (appendix) | Reading ads, leads, purchases, creatives and the account log correctly; which source fed each Ads Hub feature |
| 07 | [Meta token runbook](docs/07-meta-token-runbook.md) (appendix) | A never-expiring Meta system user token, step by step |
| 08 | [UI and UX design](docs/08-ui-ux-design.md) | Shared rules; Part A work apps (app shell, states, numbers, lists); Part B marketing pages and member apps |
| 09 | [Responsive and accessible](docs/09-responsive-and-accessibility.md) | Every device, every screen size, contrast, keyboard |
| 10 | [Sign-in and access](docs/10-auth-and-access.md) | Login screen, reset, admin, roles, who sees what |
| 11 | [No duplicates, clean data](docs/11-dedup-and-data-quality.md) | Every rule that stops double counting and double records |
| 12 | [Metadata, branding, sharing](docs/12-metadata-branding-sharing.md) | Name, description, logo, favicon, WhatsApp previews, domains |
| 13 | [Sync, speed, caching](docs/13-sync-performance-caching.md) | Auto sync, instant screens, rate limits |
| 14 | [Imports and exports](docs/14-imports-exports.md) | CSV upload, CSV download in a sandbox, copy fallbacks |
| 15 | [Verify and publish](docs/15-verify-and-publish.md) | Checks before hand over, publish approvals, rollback |
| 16 | [Security and house rules](docs/16-security-and-rules.md) | Tokens, secrets, masking, what the AI must never do |
| 17 | [Troubleshooting](docs/17-troubleshooting.md) | Every problem met so far and its fix |
| 18 | [Case study: Ads Hub](docs/18-case-study-ads-hub.md) (appendix) | The real app, page by page, file by file, step by step |
| 19 | [Prompts](docs/19-prompts.md) | Starter prompt and ready prompts for each stage |
| 20 | [One prompt to a finished app](docs/20-one-prompt-to-app.md) | Describe the app in one paragraph; the AI discovers and connects every source through the Connector Hub, bridges phone-only data, builds and hands over |
| 21 | [Integration routes](docs/21-integration-routes.md) | Connector Hub first (sign-in redirect and back), direct API with server-side secrets, MCP for the AI; how to choose |
| 22 | [WhatsApp campaigns and automations](docs/22-messaging-campaigns-and-automations.md) | Template pack, bulk campaigns (group, draft, schedule, approval), workflows started by CRM tags, daily sync for time-based reminders |
| 23 | [Smart launch and screen memory](docs/23-smart-launch-and-screen-memory.md) | Remember the member's last screen; signed-in launches skip the public site; escape hatch for "View website" |
| 24 | [Self-healing runtime](docs/24-self-healing-runtime.md) | CSS fallback when a CDN fails, auto-reload after a publish (HTTP 423), section retries |
| 25 | [File uploads](docs/25-file-uploads.md) | Platform storage for video, images and PDFs; chunked app-data fallback for other types |
| 26 | [Mobile, PWA and embedded apps](docs/26-mobile-pwa-and-embedded.md) | Phone sign-up and login, homepage calls to action, install prompt, webview and iframe mode |
| 27 | [Money, staff and HR](docs/27-money-staff-and-hr.md) | Payments with orders, owner / staff / member layouts, staff self-service by email, HR and payroll in app data, QR check-in |
| 28 | [Case study: Gym Hub](docs/28-case-study-gym-hub.md) | A full app grown one round at a time: how the owner worked, the rounds, the bugs worth knowing |
| 29 | [Rate limits and the request budget](docs/29-rate-limits-and-request-budget.md) | Mandatory for every app: 6 requests per screen, one request gate, no jobs on page open, safe storage, platform-team recommendations |
| 30 | [Pre-publish performance review](docs/30-pre-publish-performance-review.md) | The manual review a person runs before publish: Network tab counts, 60 s idle, preview and incognito, slow and offline, code search, sign-off |
| 31 | [Industry look and feel](docs/31-industry-look-and-feel.md) | Starting palettes, type, layout, patterns and names to look at for 30 kinds of business; the client's brand always wins |
| 32 | [SEO and indexing for public pages](docs/32-seo-and-indexing.md) | Mandatory for any app with a public page: per-route title, description, canonical, robots, share tags and JSON-LD, noindex for private pages, real links, a /sitemap page, a public Description, live verification, honest platform limits, and the owner's post-launch checklist |

Templates: [project instructions](templates/project-instructions.md), [feature checklist](templates/feature-checklist.md), [hand-over note](templates/handover-template.md), [connector check](templates/connector-check.md), [performance review checklist](templates/performance-review-checklist.md). Code to copy: [app shell](templates/shell/AppShell.tsx), [App.tsx](templates/shell/App.tsx), [dashboard](templates/shell/Dashboard.tsx), [router](templates/shell/router.ts), [request gate](templates/request-gate.ts), [safe storage](templates/safe-storage.ts).

---

## The rules that matter most

The full list, with the build steps, is [core/00-CORE.md](core/00-CORE.md).

1. **A complete app, every time.** Every work app has the app shell (side menu, top bar with account menu, phone tab bar), a dashboard home, list, detail and form screens, roles and settings. A one-line brief is never a one-screen app.
2. **Plan before code.** People, 15 to 25 features, a screen list with nav placement and roles, in `note_request`. That list is the definition of done: every screen built, reachable from the nav, and checked with `look_at_app` on desktop and mobile.
3. **Platform first.** If the platform already has the module or action, use it. App data only for what nothing else covers.
4. **Real data only.** Never type numbers into code, never show sample numbers as real.
5. **One small change at a time.** Read the file, change exactly what is asked, let the build check pass, then the next change.
6. **Every data block has four states:** loading, empty, error with retry, content. Failed reads retry through the one request gate; never leave an endless skeleton. Every screen stays within the request budget (doc 29) and passes the review in doc 30 before publish.
7. **Mobile and desktop from the start**, checked at 375 px and 1440 px.
8. **Never count twice.** Deduplicate people by email or phone, take the largest of overlapping counts, never their sum.
9. **Never handle secrets in chat.** Tokens and passwords are typed by the owner into the right box, never pasted to the AI.
10. **Ask before changing anything in a connected app** (messages, posts, deletes, settings).
11. **Publish only when asked** (or when the person has given standing approval to publish after you finish). Always preview first, check that nobody published a newer version, then publish, then confirm the live link.
12. **Hand over honestly:** what works, what data it uses, what is a placeholder, what is still open.
13. **Public pages are findable, by default.** Any page people can open without signing in gets its own title, description, canonical, robots rule, share tags and JSON-LD, real `<a href>` links, a `/sitemap` page and a public Description setting; private pages are `noindex`; none of it adds a data read (doc 32).

---

## Repository layout

```
micro-app-builder/
  README.md                 this page
  AGENTS.md                 where an AI agent starts
  llms.txt                  short index for AI tools
  CONTRIBUTING.md           how to improve the playbook
  CHANGELOG.md              what changed
  SECURITY.md               how to report a problem privately
  CODE_OF_CONDUCT.md        how we work together
  core/                     READ FIRST: the CORE page and the worked example
  docs/                     one topic per file, read in order (06, 07 and 18 are the Ads Hub and Meta appendix)
  templates/                project instructions, checklists, hand-over, request gate and safe storage code
  templates/shell/          app shell code: AppShell, App, Dashboard, router
  assets/                   example logo mark
  scripts/build_playbook.py rebuilds PLAYBOOK.md (everything, verbatim) and fails if a doc or template is missing
  scripts/playbook_files.py the one ordered list of files in PLAYBOOK.md and the PDF
  scripts/build_pdf.py      rebuilds App-Builder-Playbook.pdf
  scripts/check_playbook.py fails on secrets, internal names and em dashes
  .github/workflows/        runs the check and both builds on every push; attaches the builds to each release
```

## Another platform?

The playbook names MyAppz App Builder's real tools. To use the method on another AI-friendly app builder, keep a small private add-on file that maps the names (described at the end of `docs/01-platform-and-stack.md`) and upload it next to `PLAYBOOK.md`. Never commit it here.

## Contributing and licence

See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). MIT licensed (see [LICENSE](LICENSE)). No passwords, tokens, keys, account ids or customer data belong in this repository; a check on every push enforces it.

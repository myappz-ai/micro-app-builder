# CORE: read this first

This page is the whole method in short. Everything after it is reference. If you read only one page before building on **MyAppz App Builder**, read this one, follow it, and open the reference docs only when a step needs detail.

**Where you build:** the App Builder MCP connector (tools such as `create_app`, `write_files`, `look_at_app`). Call `get_instructions` once per chat before building. It lists the packages, UI components and file rules your code may use. Where this playbook and `get_instructions` differ, `get_instructions` wins.

## 1. A one-line brief is never a one-screen app

"Build me a bus booking app" means a **complete product** that a business could use tomorrow, not a backend with one page. Every app that people sign in to manage, track or sell something (a "work app") has all of these, every time, unless the person says otherwise:

| Part | What it is | Kit blocks to start from (`list_blocks`) |
|---|---|---|
| **App shell** | Side menu (grouped, collapses to icons, a sheet on phones); top bar (page title, search, notifications when the app has events, account menu with profile, settings and sign out); phone tab bar for the 3 to 5 main screens | `sidebar`, `sidenest`, `nav`, `account`, `bell`, `cmdk`, `tabbar` (group `layout`) |
| **Dashboard home** | The first screen after sign-in: key numbers, today's work, what needs attention, the main action | `header`, `kpirow`, `kpi`, `trend`, `alerts`, `agenda` |
| **List screens** | One per main thing (bookings, customers...): search, status filters, sort, clickable rows, one "..." menu per row, export where the owner needs it | `table`, `actiontable`, `filters`, `savedviews`, `cardgrid` |
| **Detail screens** | One record: header with status and actions, tabs (overview, activity, payments...) | `recordhead`, `ptabs`, `detail`, `timeline`, `comments` |
| **Create and edit forms** | Validation, busy, success and error states | `form`, `formlayout`, `wizard`, `datetime` |
| **Roles** | Who signs in (owner, admin, staff, customer) and which screens each sees; the nav shows only their screens | `noaccess`, `members`, `invitepeople` |
| **Settings** | Business details, members and roles, notifications, the owner's choices | `settings`, `profile`, `members`, `notifprefs` |
| **Sign-in** | Branded sign-in, forgot password (the kit's `ForgotPasswordForm`), first admin with `create_app_admin` | group `sign-in` |
| **Public pages** (when customers never sign in) | The booking, order or enquiry page customers use, plus its confirmation. Every public page also gets the search and indexing basics of doc 32 | `bookpage`, `checkout`, `ordertrack`, `leadpage` |
| **States** | Loading, empty, error and content for every block that loads data | group `states` |

Ready code for the shell is in `templates/shell/` (AppShell.tsx, App.tsx, Dashboard.tsx, router.ts): copy it, then restyle it. `list_screens` gives ready page layouts (Finance, CRM, Sales, HR, Shop...). They are page bodies: put them **inside** the shell.

## 2. Plan before code: the feature expansion (mandatory)

Before the first `write_files`, turn the brief into a plan and put it in `note_request` in short lines:

1. **People:** every type of user (owner, staff, customer, visitor). For each: signs in or not, and their main journey from first visit to coming back.
2. **The bar:** which well-loved products already do this, and what people expect from them. Meet that bar.
3. **Features: 15 to 25 for a typical brief.** What was asked, plus what the product needs to work end to end: around every main action ask who is told, is there a reminder, can it be changed or cancelled, does money move, does someone approve, what does the owner see later (lists, totals, reports, export).
4. **Screen list with nav placement:** every screen, which nav section it sits in, and which roles see it. Detail and form screens are listed under their list screen. For an app with public pages, also mark every route public (index) or private (noindex): doc 32, step 0.
5. **Data:** each feature's source (platform action from `search_actions`, account data from `list_data` and `describe_data`, or app data in `app.db`).
6. **Blocks and components for each screen:** after `list_screens` and `list_blocks` (include `{ group: "layout" }`), map every screen to a kit block or screen and to playbook components in `templates/shell/` and the other templates. Reuse those first. If something still needs custom code, say why in the plan and later in `hand_over`.

This screen list **is the definition of done**. Do not stall on a thin brief: decide like an expert, state what you assumed, and continue. Ask only when a wrong guess would break the app or the business. A worked example: `core/01-example-bus-booking.md`. A first prompt you can paste into a new chat: `core/02-first-prompt-template.md`.

## 3. The build, in order, with the real tools

| Step | Tools |
|---|---|
| 1. Find or make the app | `list_apps` or `create_app` |
| 2. Open the round | `note_request` (the person's words, who you are, and the plan from section 2). Tools that change the app are refused until you call it |
| 3. Read the rules and the kit | `get_instructions`, then `list_screens`, `list_blocks` (`{ group: "layout" }` first), `get_block` for each block you use (import line, data shape, sample) |
| 4. Read before you write | `list_files`, `read_files` for every file you will change. The starter `src/App.tsx` is one centred card: replace it with the shell |
| 5. Backend before screens | `search_actions`, `list_data`, `describe_data`, `query_data`; `define_collection` before code uses a collection; one real read per data source, `query_app_data` to confirm saving |
| 6. Shell first, then every screen | Reuse kit blocks and playbook templates first (firm rule below). Then `write_files` (a whole screen per save), `edit_file` for small changes, with `expected_version`. Every save runs a compile check: a failure is your next job |
| 7. Look | `look_at_app` for each role's main journey (`steps` to click through, `test_user: { "role": "admin" }` behind sign-in), `device: "desktop"` and `device: "mobile"`. Fix what is broken or weak, look again |
| 8. Links | `check_url` for every link the app sends people to |
| 9. Hand over | `hand_over` (always the last call): every screen and feature as done, done with a platform module, or a named platform gap; placeholders; every place custom code was used and why; what the owner must still do |
| 10. Publish | Only when asked: `get_live_status`, then `publish_app` without `confirm` (preview), then with `confirm: true` after a yes |

**Firm rule:** before building any screen, check the kit (`list_blocks`, including `{ group: "layout" }`, and `list_screens`) and the playbook components (`templates/shell/` and the other templates). Reuse them first. Write custom code only when nothing fits, and say why in `hand_over`.

Build all of it in one go. A shell with empty pages is not a first version.

## 4. Look and feel

- The client's brand always wins (logo, colours, fonts, or a screenshot). Never a generic purple "AI template" look.
- In the plan, offer 2 or 3 style options and wait for a choice (unless they already gave a screenshot or brand). Then lock one design system (colours, fonts, spacing, buttons) and use it on every screen.
- For the kind of business, start from doc 31 (industry look and feel). Palettes there are starting points, not official brand colours. Do not copy another brand's assets.
- Pick a theme preset from `src/themes/` (neutral, signature, universe, corporate, editorial, bold, soft, night), copy it into `src/index.css`, then adjust tokens. Colours live only there. Avoid the AI-default looks (cream with serif and terracotta, near-black with one acid accent, reflex indigo or violet).
- **Work-app screens** (dashboards, lists, forms): the work comes first. Clear nav, dense but calm cards, real copy, small useful motion. See doc 08, part A.
- **Marketing pages** (a public home or landing page): the full design bar of doc 08, part B.
- **Images:** a work app needs no decorative pictures. On marketing pages use the business's own photos (from its site or the owner) or visuals drawn in code (mockups, charts). Never stock placeholders, never dead image links.
- A screenshot from the owner ("make it look like this") means: rebuild the theme tokens (colours, radius, shadows, type) once in `src/index.css`, and follow its layout patterns in the shell.

## 5. The rules that are never skipped

- **Reuse first:** before any screen, check `list_blocks` (including the layout group), `list_screens`, `templates/shell/` and the other playbook templates. Custom code only when nothing fits, and say why in `hand_over`.

1. **Four states for every block that loads data:** loading skeleton (about 8 s at most, then the error), error with the platform's words and Try again, empty with one sentence and the next step, content. Never an endless spinner, never 0 when the truth is "failed".
2. **Responsive from the start:** build for 375 px and 1440 px (and 768 px). Side menu becomes a sheet plus a bottom tab bar on phones; nothing scrolls sideways; tap targets at least 40 px.
3. **Request budget:** every data call goes through the request gate (`templates/request-gate.ts` saved as `src/lib/gate.ts`); a screen makes at most 6 calls when it opens (public pages 2) and none on a revisit; one call per list, never one per row; no bulk job on page open; `app.storage`, never `localStorage`. Details and the pre-publish review: docs 29 and 30.
4. **Real data only:** never sample numbers presented as real, never numbers copied into code. The business's own data comes live from `useAccountQuery`; what people type into the app goes to `app.db`.
5. **Platform first:** if `search_actions` finds an action for a job (bookings, payments, messages, contacts), use it so the data lands in the business's real modules.
6. **Wiring that breaks silently:** wrap the app once in `<TooltipProvider>`, render `<Toaster />` once, `<Sidebar>` only inside `<SidebarProvider>`, hash routes (there is no router package), add an import in the same save as the code that uses it, build dates from local parts (never `toISOString()` for "today").
7. **Safety:** never a password, key or token in code, variables or chat. Ask before sending, posting or deleting anything real. Publish only when asked.
8. **Public pages are findable (doc 32):** an app with any page people can open without signing in gets, by default and without being asked, a unique title, description, canonical address, robots rule, share tags and JSON-LD on every public route; `noindex` on sign-in, admin, member, personal-link, redirect and 404 pages; real `<a href>` links in every menu and the footer; a `/sitemap` page; and a public Description setting. It adds no data reads. Clean paths (not hash routes) on the custom domain; hash routes stay for signed-in work apps.

## 6. Done means

- [ ] Every screen in the plan exists, is reachable from the nav (or from its list screen), and opens without errors for each role that should see it.
- [ ] The shell is there: side menu, top bar with account menu, phone tab bar or menu sheet, a dashboard home.
- [ ] Every role's main journey was walked with `look_at_app` on desktop and mobile, and the issues it showed are fixed.
- [ ] Every data block has its four states; the compile check passes; every link passed `check_url`.
- [ ] The request budget holds (doc 29) and the review in doc 30 passed before any publish.
- [ ] If the app has any public page: the SEO and indexing steps of doc 32 are done and verified on the live custom domain (head tags, noindex, real links, `/sitemap`, public Description), and the platform gaps are named in `hand_over`.
- [ ] `hand_over` lists every planned feature as done or a named platform gap, every placeholder, every place custom code was used and why, and what the owner must do.

If any box is unchecked, the app is not done: build it now, or say plainly in `hand_over` what is missing and why.

## Where to go next

First prompt to paste: `core/02-first-prompt-template.md`. Planning: doc 04 and doc 20. Data: doc 05. Design: docs 08, 09 and 31 (industry look and feel). Sign-in and roles: doc 10. Publish: doc 15. Public pages and search: doc 32. Problems: doc 17. Speed and limits: docs 13, 29, 30. Member portals and phone apps: docs 23 to 26. Payments, staff and HR: doc 27. The appendix at the end holds the Ads Hub and Meta material (docs 06, 07, 18).

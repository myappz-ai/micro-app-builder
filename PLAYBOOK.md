# Micro App Builder: Micro App Playbook (single file)

Built 2026-12-01 from the micro-app-builder repository, for building apps on MyAppz App Builder. This one file is the entire playbook. **Read Part 1 first and follow it: it is what matters most.** It says what a complete app is (app shell with side menu, top bar, account menu and phone tab bar; a dashboard home; list, detail and form screens; roles; settings), the plan to write before any code, the build with the real App Builder tool names, and what done means. Part 2 is the reference for each step; Part 3 is the Ads Hub and Meta appendix. Each section below is one file of the repository, copied verbatim.

## Contents

**Part 1. Read first**

- Core: `core/00-CORE.md`
- Core: `core/01-example-bus-booking.md`
- Core: `core/02-first-prompt-template.md`
- App shell code: `templates/shell/AppShell.tsx`
- App shell code: `templates/shell/App.tsx`
- App shell code: `templates/shell/Dashboard.tsx`
- App shell code: `templates/shell/router.ts`

**Part 2. Reference**

- Introduction: `README.md`
- Rules for AI agents: `AGENTS.md`
- Doc: `docs/00-start-here.md`
- Doc: `docs/01-platform-and-stack.md`
- Doc: `docs/02-connectors.md`
- Doc: `docs/03-build-workflow.md`
- Doc: `docs/04-product-planning.md`
- Doc: `docs/05-data-layer.md`
- Doc: `docs/08-ui-ux-design.md`
- Doc: `docs/09-responsive-and-accessibility.md`
- Doc: `docs/10-auth-and-access.md`
- Doc: `docs/11-dedup-and-data-quality.md`
- Doc: `docs/12-metadata-branding-sharing.md`
- Doc: `docs/13-sync-performance-caching.md`
- Doc: `docs/14-imports-exports.md`
- Doc: `docs/15-verify-and-publish.md`
- Doc: `docs/16-security-and-rules.md`
- Doc: `docs/17-troubleshooting.md`
- Doc: `docs/19-prompts.md`
- Doc: `docs/20-one-prompt-to-app.md`
- Doc: `docs/21-integration-routes.md`
- Doc: `docs/22-messaging-campaigns-and-automations.md`
- Doc: `docs/23-smart-launch-and-screen-memory.md`
- Doc: `docs/24-self-healing-runtime.md`
- Doc: `docs/25-file-uploads.md`
- Doc: `docs/26-mobile-pwa-and-embedded.md`
- Doc: `docs/27-money-staff-and-hr.md`
- Doc: `docs/28-case-study-gym-hub.md`
- Doc: `docs/29-rate-limits-and-request-budget.md`
- Doc: `docs/30-pre-publish-performance-review.md`
- Doc: `docs/31-industry-look-and-feel.md`
- Template: `templates/connector-check.md`
- Template: `templates/feature-checklist.md`
- Template: `templates/handover-template.md`
- Template: `templates/performance-review-checklist.md`
- Template: `templates/project-instructions.md`
- Template: `templates/request-gate.ts`
- Template: `templates/safe-storage.ts`
- Changelog: `CHANGELOG.md`
- How to improve the playbook: `CONTRIBUTING.md`

**Part 3. Appendix: Ads Hub and Meta**

- Appendix: `docs/06-meta-ads-integration.md`
- Appendix: `docs/07-meta-token-runbook.md`
- Appendix: `docs/18-case-study-ads-hub.md`


---

# Part 1. Read first

<!-- Part 1. Read first --> Read this part fully before you build.


---

<!-- file: core/00-CORE.md -->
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
| **Public pages** (when customers never sign in) | The booking, order or enquiry page customers use, plus its confirmation | `bookpage`, `checkout`, `ordertrack`, `leadpage` |
| **States** | Loading, empty, error and content for every block that loads data | group `states` |

Ready code for the shell is in `templates/shell/` (AppShell.tsx, App.tsx, Dashboard.tsx, router.ts): copy it, then restyle it. `list_screens` gives ready page layouts (Finance, CRM, Sales, HR, Shop...). They are page bodies: put them **inside** the shell.

## 2. Plan before code: the feature expansion (mandatory)

Before the first `write_files`, turn the brief into a plan and put it in `note_request` in short lines:

1. **People:** every type of user (owner, staff, customer, visitor). For each: signs in or not, and their main journey from first visit to coming back.
2. **The bar:** which well-loved products already do this, and what people expect from them. Meet that bar.
3. **Features: 15 to 25 for a typical brief.** What was asked, plus what the product needs to work end to end: around every main action ask who is told, is there a reminder, can it be changed or cancelled, does money move, does someone approve, what does the owner see later (lists, totals, reports, export).
4. **Screen list with nav placement:** every screen, which nav section it sits in, and which roles see it. Detail and form screens are listed under their list screen.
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

## 6. Done means

- [ ] Every screen in the plan exists, is reachable from the nav (or from its list screen), and opens without errors for each role that should see it.
- [ ] The shell is there: side menu, top bar with account menu, phone tab bar or menu sheet, a dashboard home.
- [ ] Every role's main journey was walked with `look_at_app` on desktop and mobile, and the issues it showed are fixed.
- [ ] Every data block has its four states; the compile check passes; every link passed `check_url`.
- [ ] The request budget holds (doc 29) and the review in doc 30 passed before any publish.
- [ ] `hand_over` lists every planned feature as done or a named platform gap, every placeholder, every place custom code was used and why, and what the owner must do.

If any box is unchecked, the app is not done: build it now, or say plainly in `hand_over` what is missing and why.

## Where to go next

First prompt to paste: `core/02-first-prompt-template.md`. Planning: doc 04 and doc 20. Data: doc 05. Design: docs 08, 09 and 31 (industry look and feel). Sign-in and roles: doc 10. Publish: doc 15. Problems: doc 17. Speed and limits: docs 13, 29, 30. Member portals and phone apps: docs 23 to 26. Payments, staff and HR: doc 27. The appendix at the end holds the Ads Hub and Meta material (docs 06, 07, 18).


---

<!-- file: core/01-example-bus-booking.md -->
# Worked example: "Build me a bus booking app"

This is what the feature expansion in CORE section 2 looks like for a one-line brief. Copy the shape for any brief: people, features, screens with nav placement, data, done. The code in `templates/shell/` (App.tsx, AppShell.tsx, Dashboard.tsx) is this example's shell and home screen.

Assumptions stated, not asked: one bus operator (the sub-account) running intercity routes; passengers book online and pay online; staff work the counter and the buses. Ask only if a wrong guess would break the business (for example, if they only want an internal tool with no online booking).

## 1. People

| Person | Signs in? | Main journey |
|---|---|---|
| **Owner / admin** | Yes (`create_app_admin` for the first one) | Sets up routes, fares and buses; schedules trips; watches bookings, seats and money; handles refunds; reads reports |
| **Counter staff** | Yes, role `staff` | Books walk-in passengers, takes payment, prints or sends the ticket, changes or cancels a booking |
| **Conductor** | Yes, role `staff` | Opens today's trip, sees the passenger list and checks people in |
| **Passenger** | No account needed | Searches a route and date, picks seats, pays, gets the ticket on WhatsApp or email, can look up and cancel the booking |

## 2. The bar

People know redBus, AbhiBus and airline apps: search by from, to and date; a seat map; a clear fare; pay in two taps; the ticket arrives at once; cancellation rules shown before paying. Meet that bar with fewer steps.

## 3. Features (22)

| # | Feature | Source |
|---|---|---|
| 1 | Routes with stops and fares | App data (`routes`) |
| 2 | Buses with seat layout (seater, sleeper) | App data (`buses`) |
| 3 | Trip schedule (route + bus + date + time), repeat daily or weekly | App data (`trips`) |
| 4 | Public search: from, to, date | Public page, app data |
| 5 | Seat map with taken seats live | App data (`bookings` per trip) |
| 6 | Passenger details form | App data, plus a contact through `search_actions` ("add contact") |
| 7 | Online payment | Platform payment link or checkout (`search_actions` "payment link") |
| 8 | Ticket confirmation page with a booking code | Public page |
| 9 | Ticket on WhatsApp or email | Platform template or workflow (`search_actions` "send whatsapp") |
| 10 | Reminder before departure | Platform workflow (not an app timer) |
| 11 | Find my booking (code + phone) and cancel within the rules | Public page |
| 12 | Refunds by the owner | Platform action, owner approves |
| 13 | Counter booking for walk-ins, cash or UPI | Staff screen |
| 14 | Change seat or date | Staff screen |
| 15 | Passenger list per trip, check-in | Conductor screen |
| 16 | Dashboard: today's bookings, seats sold, revenue, waiting for payment, today's departures | Home |
| 17 | Bookings list: search, status chips, date filter, export CSV | List screen |
| 18 | Passengers list with history | List screen |
| 19 | Reports: revenue by route and day, occupancy per trip, cancellations | Reports screen |
| 20 | Staff and roles | Settings, platform users |
| 21 | Cancellation rules and business details | Settings, public variables |
| 22 | Notifications: new booking, payment failed, trip nearly full | Top bar bell |

## 4. Screens and navigation

Desktop side menu (sections) and phone tab bar (the 4 marked **tab**). Detail and form screens open from their list.

| Nav section | Screen | Route | Roles | Tab |
|---|---|---|---|---|
| (top) | Dashboard | `#/` | admin, staff | tab |
| Operations | Bookings (list) | `#/bookings` | admin, staff | tab |
| | Booking detail (change, cancel, resend ticket) | `#/bookings/:id` | admin, staff | |
| | New booking (counter) | `#/bookings/new` | admin, staff | |
| | Trips (list and calendar) | `#/trips` | admin, staff | tab |
| | Trip detail: seat map, passenger list, check-in | `#/trips/:id` | admin, staff | |
| | New trip / repeat schedule | `#/trips/new` | admin | |
| | Routes and fares | `#/routes` | admin | |
| | Buses and seat layouts | `#/fleet` | admin | |
| | Passengers (list and history) | `#/passengers` | admin, staff | tab |
| Business | Reports | `#/reports` | admin | |
| | Settings: business, cancellation rules, staff and roles, notifications | `#/settings` | admin | |
| Account menu | Profile, sign out | `#/profile` | admin, staff | |
| Top bar | Notifications | `#/notifications` | admin, staff | |
| Public (no shell, no sign-in) | Search, results, seat pick, passenger details, pay, ticket | `#/book`, `#/book/:tripId`, `#/ticket/:code` | everyone | |
| Public | Find my booking, cancel | `#/my-booking` | everyone | |

That is 18 screens. All of them are the definition of done.

## 5. Data

| Collection | Access (`define_collection`) | Why |
|---|---|---|
| `routes`, `buses`, `trips`, `settings` | `public` | Passengers read them on the public pages; staff screens change them. Several admins edit them, so use the append-only pattern in doc 05 (`public` rows can usually be changed only by the visitor who created them) |
| `seats_taken` | `public` | One row per sold seat (trip, seat number, booking code), **no names or phones**, so the public seat map can show taken seats |
| `bookings` | decide with care | Holds passengers' names and phones, so it must not be readable by everyone. `owner` rows are scoped to the browser visitor, so staff would not see them all. Prefer a platform module for the booking record if `search_actions` finds one (bookings, contacts, payments); otherwise state the trade-off in the plan and in `hand_over` |

Money, contacts and messages go through platform actions found with `search_actions`, so payments land in Finance and passengers in the CRM. Check the access rules in doc 05 before you decide; if the platform has a booking module that fits (`search_actions` "booking"), prefer it and say so in the plan.

## 6. Build order

1. `note_request` with sections 1 to 5 in short lines.
2. `define_collection` for each collection; prove one insert and one read with `query_app_data`.
3. Shell: `templates/shell/` into `src/` (App.tsx, components/AppShell.tsx, lib/router.ts, lib/gate.ts from `templates/request-gate.ts`), theme into `src/index.css`.
4. Dashboard (`templates/shell/Dashboard.tsx`), then each list screen with its detail and form screens, then the public booking flow, then reports and settings.
5. `look_at_app`: admin journey (dashboard, new trip, bookings, a booking's detail), staff journey (counter booking), passenger journey (search to ticket, signed out), on desktop and mobile.
6. `check_url` on the public booking link and any payment link; `hand_over` listing the 22 features and 18 screens.

## What the bare version looks like (do not ship this)

One page with a form that saves a booking into `app.db`, no menu, no dashboard, no roles, no seat map, no payment, no ticket. It "works", and it is a demo, not an app. If your plan has fewer than 10 screens for a brief like this, go back to section 2 of CORE.


---

<!-- file: core/02-first-prompt-template.md -->
# First prompt: copy this into a new chat

This is the first message to paste when you start an app with an AI assistant that has the App Builder connector. Fill the placeholders. Do not put real account ids, passwords or keys in a prompt you will share.

The dental clinic block at the end is a filled example, so you can see the shape. Replace it with your own brief unless you are building that clinic app.

## The prompt

```
Read the playbook first, starting with its CORE page, and follow it as the way we work:
https://raw.githubusercontent.com/myappz-ai/micro-app-builder/dist/PLAYBOOK.md

Use the App Builder connector (MCP).

Workspace: <your workspace>
Sub-account ID: <sub-account id>
Dashboard: <your dashboard URL>

App idea: <one or two sentences>
Who it's for: <the people who will sign in or visit, and what each one comes to do>
Must-haves: <the things the first version must include>

Work in these five roles, in this order.

1. PRODUCT RESEARCHER
- Name the real products this kind of business already uses, and what "good" looks like.
- List the people (roles), 15 to 25 features, and a first screen list with where each screen sits in the nav and who can see it.
- Note the data, notifications, reports and settings the business will expect.
- Use the industry look-and-feel guide (doc 31) for this kind of business, and the client's brand if they have one (logo, colours, fonts, or a screenshot). The client's brand always wins. Never a generic purple "AI template" look.

2. CTO: PLAN (stop and show me)
- Turn the research into a build plan: people, features, screen list with nav and roles, data collections and access, and the build order.
- Map every screen to the App Builder kit it will use: run list_screens and list_blocks (include { group: "layout" }), and to playbook components in templates/shell and the other templates. Reuse those first. If a screen needs custom code, say why.
- Design direction first: offer 2 or 3 style options (you may adapt a screenshot I provide). I pick one before you build. Then lock one design system (colours, fonts, spacing, buttons) for every screen. See doc 31.
- Show how each screen answers: what is this, the main action, and what is next. One primary button per screen.
- Cover daily-user speed (search, filters, quick-add, keyboard-friendly forms), friendly empty and error states, confirm before delete, and accessibility (contrast, large tap targets, labels).
- Cover data and security (role-based visibility, realistic sample data, no private data on public pages), notifications (WhatsApp or email reminders and receipts), reports (dashboard with 4 to 6 key numbers, CSV export), settings the owner can edit without code (business name, logo, hours, staff and permissions), performance (fast first load, docs 29 and 30), and launch (name, logo, PWA install, domain, a short staff how-to).
- Then stop and show me the plan. Do not start building screens until I say to continue.

3. CTO: BUILD
- Firm rule, before any screen: check App Builder blocks (list_blocks, including the layout group, and list_screens) and the playbook components (templates/shell and the other templates). Reuse them first. Write custom code only when nothing fits, and say why in the hand-over.
- Apply the chosen design system everywhere. Build the app shell first, then the dashboard, then the rest of the screen list.
- Daily-user speed: search, filters, quick-add, keyboard-friendly forms. Friendly empty and error states; confirm before delete. Accessibility: contrast, large tap targets, labels on every control.
- Data and security: role-based visibility; realistic sample data that is never presented as the business's live figures; no private data on public pages.
- Notifications (WhatsApp or email reminders and receipts) where the plan called for them. Reports: dashboard plus CSV export. Settings: business name, logo, hours, staff and permissions, editable without code.
- Performance: fast first load and the request budget in docs 29 and 30. Launch: name, logo, PWA install, domain, short staff how-to guide.

4. QA TEAM: TEST
- Walk every planned screen for every role on desktop (1440) and mobile (375) with look_at_app. Check that each screen is reachable from the nav.
- First-five-minutes test: a new user can sign up or be invited, find the dashboard, and complete the main action.
- Verify sign-up, sign-in and password reset on the live or preview link.
- Confirm four states on every data block, contrast and tap targets, and that deletes ask for confirmation.
- Clean out test data before publish.

5. CTO: PUBLISH
- Hand over first: every planned feature as done or a named platform gap, every placeholder, every place custom code was used and why, and what I must still do.
- Publish only when I ask, after the checks in docs 15 and 30. Confirm the live link, PWA name and logo, and the staff how-to.
```

## No-stop variant

If you want the AI to show the plan and then keep going, change the CTO: PLAN heading and its last bullet from "stop and show me" / "Then stop and show me the plan. Do not start building screens until I say to continue." to: **show me the plan, then continue without waiting.**

## Filled example: a dental clinic

Same prompt, with the brief filled in. Keep the workspace lines as placeholders and put your own values there. Do not paste a real sub-account id into a public copy of this file.

```
Read the playbook first, starting with its CORE page, and follow it as the way we work:
https://raw.githubusercontent.com/myappz-ai/micro-app-builder/dist/PLAYBOOK.md

Use the App Builder connector (MCP).

Workspace: <your workspace>
Sub-account ID: <sub-account id>
Dashboard: <your dashboard URL>

App idea: A dental clinic app for a single practice: appointment booking, the day's chair schedule, patient files, treatment plans, invoices and reminders.
Who it's for: the owner (reports, staff, settings); front-desk staff (book, check in, take payment); dentists and hygienists (today's patients, notes, treatment plans); patients (book, see upcoming visits, pay, download receipts); visitors (public page to request a first appointment).
Must-haves: today's appointment board, book and reschedule with chair and clinician, patient files, treatment plans and estimates, invoices and receipts, WhatsApp or email reminders, staff roles and permissions, a public "book a visit" page, a dashboard with today's visits, outstanding balances and unconfirmed bookings.

Work in these five roles, in this order.

1. PRODUCT RESEARCHER
- Name the real products this kind of business already uses, and what "good" looks like. For a dental clinic, look at well-known practice tools and patient booking apps, and use doc 31 (clinic and dental).
- List the people (roles), 15 to 25 features, and a first screen list with where each screen sits in the nav and who can see it.
- Note the data, notifications, reports and settings the business will expect.
- Use the industry look-and-feel guide (doc 31) for this kind of business, and the client's brand if they have one (logo, colours, fonts, or a screenshot). The client's brand always wins. Never a generic purple "AI template" look.

2. CTO: PLAN (stop and show me)
- Turn the research into a build plan: people, features, screen list with nav and roles, data collections and access, and the build order.
- Map every screen to the App Builder kit it will use: run list_screens and list_blocks (include { group: "layout" }), and to playbook components in templates/shell and the other templates. Reuse those first. If a screen needs custom code, say why.
- Design direction first: offer 2 or 3 style options (you may adapt a screenshot I provide). I pick one before you build. Then lock one design system (colours, fonts, spacing, buttons) for every screen. See doc 31 (clinic and dental).
- Show how each screen answers: what is this, the main action, and what is next. One primary button per screen.
- Cover daily-user speed (search, filters, quick-add, keyboard-friendly forms), friendly empty and error states, confirm before delete, and accessibility (contrast, large tap targets, labels).
- Cover data and security (role-based visibility, realistic sample data, no private patient data on public pages), notifications (visit reminders and payment receipts), reports (dashboard with 4 to 6 key numbers, CSV export), settings the owner can edit without code (practice name, logo, hours, chairs, staff and permissions), performance (fast first load, docs 29 and 30), and launch (name, logo, PWA install, domain, a short staff how-to).
- Then stop and show me the plan. Do not start building screens until I say to continue.

3. CTO: BUILD
- Firm rule, before any screen: check App Builder blocks (list_blocks, including the layout group, and list_screens) and the playbook components (templates/shell and the other templates). Reuse them first. Write custom code only when nothing fits, and say why in the hand-over.
- Apply the chosen design system everywhere. Build the app shell first, then the dashboard, then the rest of the screen list.
- Daily-user speed: search, filters, quick-add, keyboard-friendly forms. Friendly empty and error states; confirm before delete. Accessibility: contrast, large tap targets, labels on every control.
- Data and security: role-based visibility; realistic sample data that is never presented as the practice's live figures; no private patient data on public pages.
- Notifications (WhatsApp or email reminders and receipts) where the plan called for them. Reports: dashboard plus CSV export. Settings: practice name, logo, hours, staff and permissions, editable without code.
- Performance: fast first load and the request budget in docs 29 and 30. Launch: name, logo, PWA install, domain, short staff how-to guide.

4. QA TEAM: TEST
- Walk every planned screen for every role on desktop (1440) and mobile (375) with look_at_app. Check that each screen is reachable from the nav.
- First-five-minutes test: a new user can sign up or be invited, find the dashboard, and complete the main action (staff: check in a visit; patient: book or see an upcoming visit).
- Verify sign-up, sign-in and password reset on the live or preview link.
- Confirm four states on every data block, contrast and tap targets, and that deletes ask for confirmation.
- Clean out test data before publish.

5. CTO: PUBLISH
- Hand over first: every planned feature as done or a named platform gap, every placeholder, every place custom code was used and why, and what I must still do.
- Publish only when I ask, after the checks in docs 15 and 30. Confirm the live link, PWA name and logo, and the staff how-to.
```


---

<!-- file: templates/shell/AppShell.tsx -->
## templates/shell/AppShell.tsx

Copy into the app as `src/components/AppShell.tsx` (see core/00-CORE.md, section 1).

```tsx
// AppShell.tsx: copy into the app as src/components/AppShell.tsx (needs src/lib/router.ts).
// The frame every work app needs (core/00-CORE.md, rule 1):
//   desktop  side menu (grouped, collapses to icons) + top bar (page title, search, notifications, account menu)
//   phone    top bar with a menu button (the side menu opens as a sheet) + a bottom tab bar for the main screens
// One nav list, filtered by role, so each person sees only their screens. shadcn/ui + lucide-react only.
// Needs <TooltipProvider> once around the app (see App.tsx) for the icon tooltips.
// Prefer the kit? list_blocks { group: "layout" } has sidebar, sidenest, nav, account, bell, cmdk and tabbar
// blocks; get_block gives each one's data shape. This file is the hand-written equivalent you can restyle freely.
import { useState, type ComponentType, type ReactNode } from "react";
import { Bell, ChevronsLeft, ChevronsRight, LogOut, Menu, MoreHorizontal, Search, Settings, UserRound } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { go, isActive } from "@/lib/router";

export type Role = "admin" | "staff" | "user";

export type NavItem = {
  to: string; // hash route, e.g. "/bookings"
  label: string;
  icon: ComponentType<{ className?: string }>;
  roles: Role[]; // who sees it
  badge?: number; // a count that needs attention (shown when > 0)
  tab?: boolean; // one of the (max 4) phone tab bar items
};
export type NavSection = { label: string; items: NavItem[] };

export type ShellUser = { name?: string; email?: string; role: Role };

type Props = {
  brand: { name: string; logo?: ReactNode }; // logo: an <img> or an icon; falls back to the first letter
  nav: NavSection[];
  user: ShellUser;
  path: string; // from useRoute()
  title?: string; // page title in the top bar; defaults to the active nav item's label
  actions?: ReactNode; // the page's main buttons, shown in the top bar on desktop
  notifications?: { count: number; to: string }; // leave out when the app has nothing to notify
  onSearch?: () => void; // open a Cmd+K search (kit "cmdk" block, or shadcn Command inside a Dialog)
  onSignOut: () => void;
  children: ReactNode;
};

const initials = (u: ShellUser) =>
  (u.name || u.email || "?").split(/[\s@.]+/).filter(Boolean).slice(0, 2).map((s) => s[0]!.toUpperCase()).join("");

export function visibleNav(nav: NavSection[], role: Role): NavSection[] {
  return nav
    .map((s) => ({ ...s, items: s.items.filter((i) => i.roles.includes(role)) }))
    .filter((s) => s.items.length > 0);
}

export function AppShell({ brand, nav, user, path, title, actions, notifications, onSearch, onSignOut, children }: Props) {
  const sections = visibleNav(nav, user.role);
  const items = sections.flatMap((s) => s.items);
  const current = items.find((i) => isActive(path, i.to));
  const [collapsed, setCollapsed] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const tabs = (items.some((i) => i.tab) ? items.filter((i) => i.tab) : items).slice(0, 4);
  const hasMore = items.length > tabs.length;
  const open = (to: string) => {
    setSheetOpen(false);
    go(to);
  };

  const Logo = ({ small = false }: { small?: boolean }) => (
    <button type="button" onClick={() => open("/")} className="flex min-w-0 items-center gap-2 text-left" aria-label={`${brand.name} home`}>
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground">
        {brand.logo ?? brand.name.slice(0, 1)}
      </span>
      {!small && <span className="truncate font-semibold tracking-tight">{brand.name}</span>}
    </button>
  );

  const NavLinks = ({ iconsOnly = false }: { iconsOnly?: boolean }) => (
    <nav className="grid gap-5" aria-label="Main">
      {sections.map((s) => (
        <div key={s.label || "main"} className="grid gap-1">
          {s.label && !iconsOnly && <p className="px-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">{s.label}</p>}
          {s.items.map((item) => {
            const Icon = item.icon;
            const on = isActive(path, item.to);
            const link = (
              <button
                key={item.to}
                type="button"
                onClick={() => open(item.to)}
                aria-current={on ? "page" : undefined}
                aria-label={iconsOnly ? item.label : undefined}
                className={cn(
                  "relative flex min-h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors",
                  iconsOnly && "justify-center px-0",
                  on ? "bg-primary text-primary-foreground" : "text-foreground/80 hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="size-4 shrink-0" />
                {!iconsOnly && <span className="truncate">{item.label}</span>}
                {!!item.badge && item.badge > 0 && (
                  <span
                    className={cn(
                      "ml-auto rounded-full px-1.5 text-[11px] font-semibold tabular-nums",
                      on ? "bg-primary-foreground/20" : "bg-primary/10 text-primary",
                      iconsOnly && "absolute right-1 top-1 ml-0",
                    )}
                  >
                    {item.badge > 99 ? "99+" : item.badge}
                  </span>
                )}
              </button>
            );
            return iconsOnly ? (
              <Tooltip key={item.to}>
                <TooltipTrigger asChild>{link}</TooltipTrigger>
                <TooltipContent side="right">{item.label}</TooltipContent>
              </Tooltip>
            ) : (
              link
            );
          })}
        </div>
      ))}
    </nav>
  );

  return (
    <div className="min-h-[100dvh] bg-background text-foreground lg:flex">
      {/* Desktop side menu */}
      <aside
        className={cn(
          "sticky top-0 hidden h-[100dvh] shrink-0 flex-col border-r bg-sidebar p-3 transition-[width] duration-200 lg:flex",
          collapsed ? "w-[68px]" : "w-[248px]",
        )}
      >
        <div className={cn("mb-6 flex items-center px-1 pt-1", collapsed ? "justify-center" : "justify-between")}>
          <Logo small={collapsed} />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <NavLinks iconsOnly={collapsed} />
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="mt-3 justify-center"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expand menu" : "Collapse menu"}
        >
          {collapsed ? <ChevronsRight className="size-4" /> : <ChevronsLeft className="size-4" />}
        </Button>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-background/90 px-3 backdrop-blur sm:px-4 lg:h-16 lg:px-6">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSheetOpen(true)} aria-label="Open menu">
            <Menu className="size-5" />
          </Button>
          <h1 className="min-w-0 flex-1 truncate text-base font-semibold tracking-tight lg:text-lg">{title ?? current?.label ?? brand.name}</h1>
          {actions && <div className="hidden items-center gap-2 md:flex">{actions}</div>}
          {onSearch && (
            <Button variant="outline" size="sm" onClick={onSearch} className="hidden gap-2 text-muted-foreground sm:flex" aria-label="Search">
              <Search className="size-4" />
              <span>Search</span>
              <kbd className="rounded border px-1 text-[10px]">Ctrl K</kbd>
            </Button>
          )}
          {onSearch && (
            <Button variant="ghost" size="icon" onClick={onSearch} className="sm:hidden" aria-label="Search">
              <Search className="size-5" />
            </Button>
          )}
          {notifications && (
            <Button variant="ghost" size="icon" className="relative" onClick={() => open(notifications.to)} aria-label={`Notifications, ${notifications.count} new`}>
              <Bell className="size-5" />
              {notifications.count > 0 && (
                <span className="absolute right-1.5 top-1.5 grid min-w-4 place-items-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-white tabular-nums">
                  {notifications.count > 9 ? "9+" : notifications.count}
                </span>
              )}
            </Button>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full" aria-label="Account menu">
                <Avatar className="size-8">
                  <AvatarFallback className="text-xs">{initials(user)}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="grid">
                <span className="truncate">{user.name || "Signed in"}</span>
                <span className="truncate text-xs font-normal text-muted-foreground">
                  {user.email} · {user.role}
                </span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => open("/profile")}>
                <UserRound className="size-4" /> Profile
              </DropdownMenuItem>
              {user.role === "admin" && (
                <DropdownMenuItem onSelect={() => open("/settings")}>
                  <Settings className="size-4" /> Settings
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={onSignOut}>
                <LogOut className="size-4" /> Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        {/* Page. Bottom padding keeps content clear of the phone tab bar. */}
        <main className="mx-auto w-full min-w-0 max-w-7xl flex-1 px-4 pb-[calc(5rem+env(safe-area-inset-bottom))] pt-5 sm:px-6 lg:px-8 lg:pb-10">
          {actions && <div className="mb-4 flex flex-wrap gap-2 md:hidden">{actions}</div>}
          {children}
        </main>
      </div>

      {/* Phone: the whole menu as a sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="left" className="w-72 p-4">
          <SheetHeader className="p-0 pr-8">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <Logo />
          </SheetHeader>
          <div className="mt-6 overflow-y-auto">
            <NavLinks />
          </div>
        </SheetContent>
      </Sheet>

      {/* Phone: bottom tab bar with the main screens */}
      <nav
        aria-label="Main screens"
        className="fixed inset-x-0 bottom-0 z-30 grid border-t bg-background/95 backdrop-blur lg:hidden"
        style={{ gridTemplateColumns: `repeat(${tabs.length + (hasMore ? 1 : 0)}, minmax(0, 1fr))`, paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        {tabs.map((item) => {
          const Icon = item.icon;
          const on = isActive(path, item.to);
          return (
            <button
              key={item.to}
              type="button"
              onClick={() => open(item.to)}
              aria-current={on ? "page" : undefined}
              className={cn("flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium", on ? "text-primary" : "text-muted-foreground")}
            >
              <Icon className="size-5" />
              <span className="max-w-full truncate px-1">{item.label}</span>
            </button>
          );
        })}
        {hasMore && (
          <button type="button" onClick={() => setSheetOpen(true)} className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted-foreground">
            <MoreHorizontal className="size-5" />
            More
          </button>
        )}
      </nav>
    </div>
  );
}
```


---

<!-- file: templates/shell/App.tsx -->
## templates/shell/App.tsx

The root of a work app: `src/App.tsx` (see core/00-CORE.md and core/01-example-bus-booking.md).

```tsx
// App.tsx: the root of a work app (src/App.tsx default-exports it). Shows how the pieces fit:
// providers once, the sign-in gate, the role, the nav (one list, filtered by role) and one route per planned screen.
// Fill NAV and SCREENS from your screen list (core rule 2). Every nav item must open a real screen before hand_over:
// the fallback below says "not built yet" so a missing screen is visible in look_at_app, never hidden.
import { useEffect, useState, type ComponentType } from "react";
import { BarChart3, Bus, CalendarDays, LayoutDashboard, Map as MapIcon, Settings, Ticket, Users } from "lucide-react";
import { app } from "@/lib/app";
import { useRoute, go } from "@/lib/router";
import { AppShell, type NavSection, type Role } from "@/components/AppShell";
import { Dashboard } from "@/pages/Dashboard";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

const BRAND = { name: import.meta.env.APP_NAME ?? "RoadLink Buses" }; // public variable with a fallback

type User = { id: string; email?: string; name?: string; role?: string };

// Owner and admins: everything. Staff (counter and conductors): daily work. Plain users never reach this shell
// in the bus example: passengers use the public booking pages instead.
const NAV: NavSection[] = [
  {
    label: "",
    items: [{ to: "/", label: "Dashboard", icon: LayoutDashboard, roles: ["admin", "staff"], tab: true }],
  },
  {
    label: "Operations",
    items: [
      { to: "/bookings", label: "Bookings", icon: Ticket, roles: ["admin", "staff"], tab: true },
      { to: "/trips", label: "Trips", icon: CalendarDays, roles: ["admin", "staff"], tab: true },
      { to: "/routes", label: "Routes and fares", icon: MapIcon, roles: ["admin"] },
      { to: "/fleet", label: "Buses", icon: Bus, roles: ["admin"] },
      { to: "/passengers", label: "Passengers", icon: Users, roles: ["admin", "staff"], tab: true },
    ],
  },
  {
    label: "Business",
    items: [
      { to: "/reports", label: "Reports", icon: BarChart3, roles: ["admin"] },
      { to: "/settings", label: "Settings", icon: Settings, roles: ["admin"] },
    ],
  },
];

// One entry per planned screen. Detail screens (/bookings/42) are matched by their list's prefix inside that page.
const SCREENS: Record<string, ComponentType<{ userName?: string }>> = {
  "/": Dashboard,
  // "/bookings": Bookings,  "/trips": Trips,  "/routes": RoutesAndFares,  "/fleet": Fleet,
  // "/passengers": Passengers,  "/reports": Reports,  "/settings": SettingsPage,  "/profile": Profile,
};

function roleOf(u: User): Role {
  return u.role === "admin" ? "admin" : u.role === "staff" ? "staff" : "user";
}

export default function App() {
  const route = useRoute();
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [resetToken] = useState(() => app.auth.resetToken());

  useEffect(() => {
    app.auth.user().then((u) => setUser(u ?? null)).catch(() => setUser(null));
  }, []);

  const signOut = async () => {
    await app.auth.signOut().catch(() => undefined);
    setUser(null);
    go("/");
  };

  let body;
  if (user === undefined) {
    body = <Skeleton className="m-6 h-40 rounded-xl" />;
  } else if (resetToken) {
    body = <ResetPasswordForm token={resetToken} onDone={(u) => { setUser(u as User); go("/"); }} />;
  } else if (!user) {
    body = <SignIn onDone={setUser} />;
  } else if (roleOf(user) === "user") {
    body = <p className="p-6 text-sm">Your account has no staff access yet. Ask the owner to give you a role in Users.</p>;
  } else {
    const base = "/" + (route.path.split("/")[1] ?? "");
    const Screen = SCREENS[route.path] ?? SCREENS[base];
    body = (
      <AppShell brand={BRAND} nav={NAV} user={{ name: user.name, email: user.email, role: roleOf(user) }} path={route.path} onSignOut={signOut}>
        {Screen ? <Screen userName={user.name} /> : <p className="text-sm text-muted-foreground">This screen is not built yet.</p>}
      </AppShell>
    );
  }

  return (
    <TooltipProvider>
      {body}
      <Toaster />
    </TooltipProvider>
  );
}

function SignIn({ onDone }: { onDone: (u: User) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [forgot, setForgot] = useState(false);
  if (forgot) return <ForgotPasswordForm appName={BRAND.name} defaultEmail={email} onBack={() => setForgot(false)} />;
  return (
    <div className="grid min-h-[100dvh] place-items-center bg-muted/40 p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Sign in to {BRAND.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="grid gap-4"
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              setError("");
              try {
                const r = await app.auth.signIn({ email, password });
                onDone(r.user as User);
              } catch (err) {
                setError(err instanceof Error ? err.message : String(err)); // the platform's own words, as-is
              } finally {
                setBusy(false);
              }
            }}
          >
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
            <Button type="submit" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</Button>
            <Button type="button" variant="link" className="h-auto p-0" onClick={() => setForgot(true)}>Forgot password?</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
```


---

<!-- file: templates/shell/Dashboard.tsx -->
## templates/shell/Dashboard.tsx

Copy into the app as `src/pages/Dashboard.tsx` and rename the data (see core/00-CORE.md, rule 1 of section 5).

```tsx
// Dashboard.tsx: the Home screen of a work app. Copy into the app as src/pages/Dashboard.tsx and rename the data.
// Shown here for the bus booking example (core/01-example-bus-booking.md). Pattern to keep:
//   1. a greeting line and the ONE main action
//   2. a row of key numbers (what the owner checks first every morning)
//   3. the work for today (a short list that links to the full list screen)
//   4. what needs attention (pending, failed, overdue), each row opens its record
// Every block loads on its own and has 4 states: loading skeleton (max ~8 s), error with Try again, empty with the next
// step, content (core rule 4). Reads go through the request gate (templates/request-gate.ts saved as src/lib/gate.ts),
// and this screen makes 2 calls when it opens (budget: 6, doc 29).
// The business's own platform numbers (payments, leads, invoices) come from useAccountQuery instead: see get_block's
// feed recipe for the kit's "kpirow" block. App data (what people type into this app) comes from app.db, as here.
// If the booking record lives in a platform module (see the example's data section), read it with useAccountQuery instead.
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AlertTriangle, ArrowRight, Bus, CalendarDays, IndianRupee, Plus, Ticket, XCircle } from "lucide-react";
import { app } from "@/lib/app";
import { gate } from "@/lib/gate";
import { go } from "@/lib/router";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type Booking = {
  id: string;
  created_at: string;
  passenger_name: string;
  trip_id: string;
  route_label: string; // "Bengaluru to Chennai"
  travel_date: string; // "2026-12-01", the business's local date
  departure_time: string; // "21:30"
  seats: number;
  amount: number; // in rupees
  status: "confirmed" | "pending_payment" | "cancelled";
};
type Trip = { id: string; route_label: string; travel_date: string; departure_time: string; bus_label: string; seats_total: number; seats_booked: number };

/** Today's local date as YYYY-MM-DD. Never toISOString(): that is the UTC date and is wrong after midnight in India. */
export function localDate(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
const inr = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

type Load<T> = { status: "loading" | "error" | "ready"; data?: T; error?: string };

/** One block's data: gate-read, 8 s limit, last good data kept on screen while a reload runs. */
function useBlock<T>(key: string, read: () => Promise<T>) {
  const [state, setState] = useState<Load<T>>({ status: "loading" });
  const load = useCallback(() => {
    setState((s) => (s.data ? s : { status: "loading" }));
    const timeout = new Promise<never>((_, reject) => setTimeout(() => reject(new Error("This is taking too long. Try again.")), 8000));
    Promise.race([gate.read(key, read), timeout])
      .then((data) => setState({ status: "ready", data }))
      .catch((e: unknown) => setState((s) => ({ status: s.data ? "ready" : "error", data: s.data, error: e instanceof Error ? e.message : String(e) })));
    // `read` is defined inline by the caller, so only the key decides when to reload.
  }, [key]);
  useEffect(load, [load]);
  return { ...state, reload: load };
}

function Block<T>({ title, action, state, empty, skeleton, children }: {
  title: string;
  action?: ReactNode;
  state: Load<T> & { reload: () => void };
  empty: (data: T) => ReactNode | null; // return null when there is content
  skeleton: ReactNode;
  children: (data: T) => ReactNode;
}) {
  return (
    <Card className="min-w-0">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
        <CardTitle className="text-base">{title}</CardTitle>
        {action}
      </CardHeader>
      <CardContent>
        {state.status === "loading" && skeleton}
        {state.status === "error" && (
          <div className="flex flex-col items-start gap-3 rounded-lg border border-dashed p-4 text-sm">
            <p className="flex items-center gap-2 text-muted-foreground">
              <AlertTriangle className="size-4 text-destructive" /> {state.error}
            </p>
            <Button size="sm" variant="outline" onClick={state.reload} disabled={gate.pausedFor() > 0}>
              {gate.pausedFor() > 0 ? `Try again in ${gate.pausedFor()} s` : "Try again"}
            </Button>
          </div>
        )}
        {state.status === "ready" && state.data !== undefined && (empty(state.data) ?? children(state.data))}
      </CardContent>
    </Card>
  );
}

function Kpi({ label, value, hint, icon: Icon }: { label: string; value: string; hint: string; icon: typeof Ticket }) {
  return (
    <Card className="min-w-0 gap-0 py-0">
      <CardContent className="flex items-start justify-between gap-3 p-4 sm:p-5">
        <div className="min-w-0">
          <p className="truncate text-sm text-muted-foreground">{label}</p>
          <p className="mt-1 truncate text-xl font-semibold tabular-nums sm:text-2xl">{value}</p>
          <p className="mt-1 truncate text-xs text-muted-foreground">{hint}</p>
        </div>
        <span className="hidden size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary sm:grid">
          <Icon className="size-4" />
        </span>
      </CardContent>
    </Card>
  );
}

export function Dashboard({ userName }: { userName?: string }) {
  const today = localDate();
  // Call 1: the latest bookings (one list call, never one call per row).
  const bookings = useBlock("bookings:latest", () => app.db.collection<Booking>("bookings").list({ limit: 100, order: "desc" }));
  // Call 2: trips (the schedule).
  const trips = useBlock("trips:latest", () => app.db.collection<Trip>("trips").list({ limit: 50, order: "desc" }));

  const todays = (bookings.data ?? []).filter((b) => b.travel_date === today && b.status !== "cancelled");
  const attention = (bookings.data ?? []).filter((b) => b.status === "pending_payment").slice(0, 5);

  return (
    <div className="grid gap-6 animate-in fade-in slide-in-from-bottom-2 motion-reduce:animate-none">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}</p>
          <h2 className="text-2xl font-semibold tracking-tight">Good to see you{userName ? `, ${userName.split(" ")[0]}` : ""}</h2>
        </div>
        <Button onClick={() => go("/bookings/new")}>
          <Plus className="size-4" /> New booking
        </Button>
      </div>

      {/* Key numbers: skeletons while loading, a dash (never 0) when the read failed. */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {bookings.status === "loading" ? (
          Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-[108px] rounded-xl" />)
        ) : (
          <>
            <Kpi label="Bookings today" value={bookings.data ? String(todays.length) : "-"} hint="travelling today" icon={Ticket} />
            <Kpi label="Seats sold today" value={bookings.data ? String(todays.reduce((n, b) => n + b.seats, 0)) : "-"} hint="across all trips" icon={Bus} />
            <Kpi label="Revenue today" value={bookings.data ? inr(todays.reduce((n, b) => n + b.amount, 0)) : "-"} hint="confirmed and pending" icon={IndianRupee} />
            <Kpi label="Waiting for payment" value={bookings.data ? String(attention.length) : "-"} hint="follow up before departure" icon={XCircle} />
          </>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Block
          title="Today's departures"
          action={<Button variant="ghost" size="sm" onClick={() => go("/trips")}>All trips <ArrowRight className="size-4" /></Button>}
          state={trips}
          skeleton={<div className="grid gap-2">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-14" />)}</div>}
          empty={(rows) =>
            rows.some((t) => t.travel_date === today) ? null : (
              <div className="flex flex-col items-start gap-3 text-sm text-muted-foreground">
                <p>No trips scheduled for today.</p>
                <Button size="sm" variant="outline" onClick={() => go("/trips/new")}><CalendarDays className="size-4" /> Schedule a trip</Button>
              </div>
            )
          }
        >
          {(rows) => (
            <ul className="divide-y">
              {rows.filter((t) => t.travel_date === today).sort((a, b) => a.departure_time.localeCompare(b.departure_time)).map((t) => {
                const left = t.seats_total - t.seats_booked;
                return (
                  <li key={t.id}>
                    <button type="button" onClick={() => go(`/trips/${t.id}`)} className="flex w-full items-center gap-3 py-3 text-left hover:bg-muted/50">
                      <span className="w-14 shrink-0 font-semibold tabular-nums">{t.departure_time}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium leading-snug">{t.route_label}</span>
                        <span className="block truncate text-xs text-muted-foreground">{t.bus_label}</span>
                      </span>
                      <Badge variant={left === 0 ? "secondary" : "outline"} className="shrink-0 tabular-nums">{left === 0 ? "Full" : `${left} seats left`}</Badge>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </Block>

        <Block
          title="Needs attention"
          action={<Button variant="ghost" size="sm" onClick={() => go("/bookings?status=pending_payment")}>See all <ArrowRight className="size-4" /></Button>}
          state={bookings}
          skeleton={<div className="grid gap-2">{Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="h-12" />)}</div>}
          empty={() => (attention.length ? null : <p className="text-sm text-muted-foreground">Nothing waiting. Every booking is paid or cancelled.</p>)}
        >
          {() => (
            <ul className="divide-y">
              {attention.map((b) => (
                <li key={b.id}>
                  <button type="button" onClick={() => go(`/bookings/${b.id}`)} className="flex w-full items-center gap-3 py-3 text-left hover:bg-muted/50">
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{b.passenger_name}</span>
                      <span className="block truncate text-xs text-muted-foreground">{b.route_label} · {b.travel_date} {b.departure_time}</span>
                    </span>
                    <span className="shrink-0 text-sm tabular-nums">{inr(b.amount)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Block>
      </div>
    </div>
  );
}
```


---

<!-- file: templates/shell/router.ts -->
## templates/shell/router.ts

Copy into the app as `src/lib/router.ts`.

```ts
// router.ts: copy into the app as src/lib/router.ts. Used by AppShell.tsx and App.tsx (see core/00-CORE.md).
// Hash routes (#/bookings/42): links, refresh and back/forward work inside the builder preview and on the live link.
// App Builder apps have no router package; this is all you need.
import { useEffect, useState } from "react";

export type Route = { path: string; query: Record<string, string> };

export function parseRoute(): Route {
  const raw = (window.location.hash || "#/").replace(/^#/, "") || "/";
  const [p, q] = raw.split("?");
  const path = p.startsWith("/") ? p : `/${p}`;
  return { path, query: Object.fromEntries(new URLSearchParams(q || "")) };
}

/** Go to a screen. Setting the hash already adds a history entry: never also call pushState. */
export function go(to: string) {
  const hash = to.startsWith("#") ? to : `#${to.startsWith("/") ? to : `/${to}`}`;
  if (window.location.hash !== hash) window.location.hash = hash;
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(parseRoute);
  useEffect(() => {
    const onChange = () => setRoute(parseRoute());
    window.addEventListener("hashchange", onChange);
    window.addEventListener("popstate", onChange);
    return () => {
      window.removeEventListener("hashchange", onChange);
      window.removeEventListener("popstate", onChange);
    };
  }, []);
  return route;
}

/** True when `path` is this nav item's screen or one of its detail screens (/bookings and /bookings/42). */
export function isActive(path: string, to: string) {
  return to === "/" ? path === "/" : path === to || path.startsWith(`${to}/`);
}
```


---

# Part 2. Reference

<!-- Part 2. Reference -->


---

<!-- file: README.md -->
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


---

<!-- file: AGENTS.md -->
**Rules for AI agents** (from `AGENTS.md`). Follow these with the CORE page in Part 1.

# For AI agents

You are helping someone build a micro app on MyAppz App Builder. Read in this order:

0. **[core/00-CORE.md](core/00-CORE.md)**: the method on one page, and the rules that are never skipped. Every work app is complete: app shell (side menu, top bar, account menu, phone tab bar), a dashboard home, list, detail and form screens, roles, settings, four states per data block, 375 px and 1440 px. Plan first (people, 15 to 25 features, a screen list with nav placement); done means every planned screen exists, is reachable from the nav and was checked with `look_at_app`. Then **[core/01-example-bus-booking.md](core/01-example-bus-booking.md)** (a one-line brief expanded), **[core/02-first-prompt-template.md](core/02-first-prompt-template.md)** (the first message to paste into a new chat) and the code in **[templates/shell/](templates/shell/)** (AppShell, App, Dashboard, router). Before any screen, reuse kit blocks (`list_blocks`, `list_screens`) and those templates first. For look and feel, use **[docs/31-industry-look-and-feel.md](docs/31-industry-look-and-feel.md)**; the client's brand always wins.
1. **PLAYBOOK.md**: the whole playbook in one file (CORE first, then every doc and template), always current at `https://raw.githubusercontent.com/myappz-ai/micro-app-builder/dist/PLAYBOOK.md` (plain text, rebuilt on every change). Read it before acting. If you cloned the repository, read `core/` first, then the files in `docs/` in order (same content).
2. **[templates/project-instructions.md](templates/project-instructions.md)**: the working rules to follow in every chat.
3. If the person describes an app in one paragraph, follow **[docs/20-one-prompt-to-app.md](docs/20-one-prompt-to-app.md)**.
4. If the app is a public website plus a signed-in member area, or a home-screen (PWA) app, also read **[docs/23-smart-launch-and-screen-memory.md](docs/23-smart-launch-and-screen-memory.md)**, **[docs/24-self-healing-runtime.md](docs/24-self-healing-runtime.md)**, **[docs/25-file-uploads.md](docs/25-file-uploads.md)** and **[docs/26-mobile-pwa-and-embedded.md](docs/26-mobile-pwa-and-embedded.md)**.

5. For **every** app, read **[docs/29-rate-limits-and-request-budget.md](docs/29-rate-limits-and-request-budget.md)** and **[docs/30-pre-publish-performance-review.md](docs/30-pre-publish-performance-review.md)**. Copy **[templates/request-gate.ts](templates/request-gate.ts)** and **[templates/safe-storage.ts](templates/safe-storage.ts)** into the app.

**Hard rule: every build must pass the request budget and the performance review before publish.** Every data call goes through the request gate; a screen sends 6 requests or fewer on first paint (public pages 2) and none on a warm revisit; no bulk job starts on page open; storage goes through safe-storage. Report the measured numbers in the hand-over. Do not publish an app that fails, even with standing approval; tell the person what failed.

Before building anything:

- Call `get_instructions` once per chat. Check that you have the **app builder connector** and the **sub-account connector**. If either is missing, tell the person they need a sub-account and both connector links, and stop there. Never ask for passwords, tokens or keys.
- Address the person's business as their **sub-account**. Each app works inside one sub-account only.
- Call the outside-app connection layer the **Connector Hub**. Never use any other vendor or platform name for it.
- Ask before sending, posting, deleting or changing anything in a connected app. Publish only when the person asks, or when they have given standing approval to publish after you finish. When that is true, always publish after you have verified the work: preview first, check that nobody published a newer version, publish, then confirm the live link.


---

<!-- file: docs/00-start-here.md -->
# 00. Start here: from a new AI account to your first app

This page assumes nothing. You have a fresh Claude (or ChatGPT) account and access to a sub-account on MyAppz App Builder. By the end you have a project that knows this whole playbook and can build, fix and publish micro apps.

## What you need before you start

| Need | Why | Where to get it |
|---|---|---|
| A login to your app platform with access to the sub-account the app will live in | The app, its data and its connections live in one sub-account | Your agency or super admin |
| Owner or admin role in that sub-account | Publishing, approving data reads and connecting apps need it | Ask the account owner |
| A Claude Pro/Team/Enterprise account (or ChatGPT with Projects) | Projects, files and connectors | claude.ai |
| The **app builder connector** URL for your account | Lets the AI read and edit app code, check it, preview and publish | Your platform team (see 02-connectors) |
| Optional: the Claude desktop app | Lets the AI use a browser on your computer (sign-in pages, Meta Business Settings) | claude.ai/download |

## Step 1. Create the project

1. In Claude, open **Projects** and click **New project**.
2. Name it after the app or the work, for example `Micro apps` or `Ads Hub`.
3. Give the project the playbook: its one link is https://raw.githubusercontent.com/myappz-ai/micro-app-builder/dist/PLAYBOOK.md (plain text, always current). Paste the link in the first prompt, or save that page as `PLAYBOOK.md` and upload it to the project's knowledge. This one file is the whole playbook, and it starts with the CORE page.
4. Open the project's **custom instructions** and paste everything in `templates/project-instructions.md`. Fill the lines marked `EDIT ME` (your name, your sub-account, your link domains).
5. Only if you build on a platform other than MyAppz App Builder: upload your **platform add-on** file (see `01-platform-and-stack.md`, last section) so the AI knows that platform's tool names.

## Step 2. Add the connectors

Go to **Settings, Connectors** and add the ones in `docs/02-connectors.md`. At minimum:

- **App builder connector** (essential): reads and edits app code, compiles, takes pictures, publishes.
- **Your sub-account connector**: reads the account's data and integration status, and runs Connector Hub actions (Meta, Slack, Gmail and more).

Sign in to each one when Claude asks. Then, in a chat, ask:

> List my connectors and tell me which sub-account each one points to.

This matters. Two connectors can have similar names and point at different sub-accounts. The check is in `docs/02-connectors.md`, section "Find out where a connector points".

## Step 3. Start the first chat

Either describe the app you want in one paragraph (one-prompt mode, `docs/20-one-prompt-to-app.md`), or paste the **starter prompt** from `docs/19-prompts.md`. It tells the AI to:

1. Read the playbook.
2. Check every connector and report, in plain words, what works.
3. Ask you what to build (or what to change), then follow the build workflow in `docs/03-build-workflow.md`.

## Step 4. Build in rounds

Every request is one **round**:

1. You say what you want in plain words.
2. The AI notes your ask on the app, reads the files it will change, makes small exact edits, and fixes anything the build check reports.
3. At the end it looks at the app (desktop and phone), fixes what looks wrong, and writes a short hand-over: what works, what data it uses, what is still open.
4. You check the **preview link** (always on the `<team-domain>` domain for the team).
5. When you are happy, say **"publish"** (or give standing approval to publish after the work is finished). The AI shows what will go live, checks that nobody published a newer version, publishes, then opens the live link to confirm the change.

## Step 5. Share it

- Give users the **live link** on the client-facing domain (`<app-domain>/app/<slug>` or your own domain).
- Set the app's name and description in the app's settings.
- For WhatsApp previews see `docs/12-metadata-branding-sharing.md`.

## If you are not using Claude

The same files work in ChatGPT Projects and co-work agents. Where a doc names a tool (for example `look_at_app`, the preview picture), an agent without that tool does the same step in the browser: open the preview link, look at the page, and report. Every doc says what the outcome must be, not only which tool to call.

## How to read the rest

Read `core/00-CORE.md` first: it is the method on one page (the complete app, the plan, the build with real tool names, done). `core/01-example-bus-booking.md` shows a one-line brief expanded into a full plan. Then read 01 to 05 once, and use the others as reference while building. The Ads Hub and Meta material (docs 06, 07 and the case study 18) is an appendix: read it when the app uses Meta Ads. For a public website plus a signed-in member area, or a home-screen app, also read 23 to 26. For WhatsApp campaigns and automations read 22; for payments, staff roles and HR read 27. `28-case-study-gym-hub.md` shows an app grown one request at a time.


---

<!-- file: docs/01-platform-and-stack.md -->
# 01. The platform model and the stack

This playbook is written for **MyAppz App Builder**: an AI assistant reads and edits an app's code through the App Builder MCP connector, every save is compile-checked, `look_at_app` takes a real picture of the app, `publish_app` puts it live, and the app reaches the business's own data and outside apps. The real tool and code names are in "Real names on MyAppz App Builder" below. The method also works on other AI-friendly app builders; see "Using another platform" at the end.

## The model in one picture

```
Platform
  └── Sub-account  = ONE business: its own contacts, deals, payments, forms,
        │            staff, brand, domain and connections
        └── Apps
              ├── App data            the app's own store (collections)
              ├── App users           the app's own sign-in
              ├── Forms               leads into the sub-account's real forms and CRM
              ├── Sub-account data    live, read-only data of the business
              ├── Platform actions    book, add a contact, send a template, publish a page...
              └── Connector Hub       outside apps (ads, chat, email, files, payments...)
```

- A **sub-account is one business**. An app always works for one sub-account, with only its data. Never mix sub-accounts.
- People in a sub-account: owner, admin, staff. An app also has its **own** users, separate from sub-account users.

## Three kinds of link

| Link | For | Rule |
|---|---|---|
| **Editor / preview link** (`<team-domain>`) | The team building the app | Never sent to users |
| **Live link** (`<app-domain>/app/<slug>`) | Users | The one people bookmark; changing the slug breaks shared links |
| **Custom domain** | Users, branded | Connected in the app's settings with a DNS record; test it after verifying |

Never send app users to an editor or an admin dashboard.

## The stack this playbook assumes

App Builder apps use this stack (`get_instructions` lists the exact packages and components):

- React + TypeScript, Tailwind CSS.
- **shadcn/ui** for every control (select, calendar, dialog, sheet, table, tabs, tooltip, sidebar, toast). No native selects, date inputs or raw tables.
- lucide icons, recharts (inside a chart container), sonner toasts, a motion library for small transitions, date-fns, zod, react-hook-form, TanStack Table, react-day-picker.
- Folders: `src/components/` (one component per file), `src/pages/`, `src/lib/` (helpers and data providers).
- The block kit (about 200 blocks: `list_blocks`, `get_block`) is already installed: import each block by its path and never edit kit files. Copy a block into the app with `eject_block` only when you must change it.
- There is no router package: use hash routes (`templates/shell/router.ts`).

### Must-know wiring (shadcn)

- Wrap the app once in `<TooltipProvider>`.
- `<Sidebar>` only inside `<SidebarProvider>`.
- Render `<Toaster />` once, or toasts never show.
- Colours live in **one** place: the theme stylesheet (light and dark tokens). Never hard-code colours elsewhere.

## The app's backend (`import { app } from "@/lib/app"`)

| Call | What it does |
|---|---|
| `app.db.collection(name)` | The app's own store: `insert`, `list({ limit, order })`, `get`, `update`, `remove` |
| `app.forms.submit(formId, answers)` | Sends a lead into the sub-account's forms and CRM (form ids from `list_forms`) |
| `app.auth.signUp / signIn / signOut / user()` | The app's own users; `user()` gives `{ id, email, name, role }` or null |
| `useAccountQuery(spec)` / `app.account.query(spec)` / `app.account.queryMany([...])` | Live, read-only sub-account data (payments, form entries, contacts, staff...) |
| `app.platform.run(action, args)` / `usePlatformAction(action)` | A platform action (book, add contact, send template...), names from `search_actions` |
| `app.platform.run("apps_run_action", { action, arguments })` | A Connector Hub read in an outside app (Meta Ads, Gmail, Slack...) |
| `usePlatformAction("apps_change_data")` then `run({ action, arguments, summary })` | A Connector Hub change in an outside app (the owner approves each action by name) |
| `app.storage.get / set / remove` | Browser storage that never throws (never `localStorage`) |
| `app.track(event)` | Analytics |

Every call can fail; show the platform's own error message to people as is. `get_instructions` has the exact, current list; it wins over this table.

## Real names on MyAppz App Builder

| Job | App Builder MCP tool |
|---|---|
| Rules, packages and components for this chat | `get_instructions` (call first) |
| Find or create the app | `list_apps`, `create_app`, `get_preview_url` |
| Open and close a round | `note_request` (first), `hand_over` (last) |
| Read and change code | `list_files`, `read_files`, `write_files`, `edit_file` (pass `expected_version`) |
| Ready UI | `list_screens`, `list_blocks`, `get_block`, `eject_block` |
| Business data | `list_data`, `describe_data`, `query_data`, `query_many`, `list_forms` |
| App data | `define_collection`, `query_app_data`, `get_storage_usage` |
| Platform actions | `search_actions`, `run_action` |
| Look and check | `look_at_app` (desktop or mobile, `steps`, `test_user`), `check_url` |
| Settings | `set_variable`, `list_variables`, `create_app_admin`, `set_app_login`, `set_app_access_roles`, `create_login_template` |
| Versions and publishing | `list_versions`, `restore_version`, `get_live_status`, `publish_app` |

## Variables and secrets

- **Public variables:** editable, non-secret values (an ad account id, a headline, a support email), read with a fallback in code.
- **Secrets:** keys and passwords, added by the owner only, readable only on the server. Never in browser code, never in a public variable, never in chat.

## Versions

Every save should create a version with a build check. Restoring an old version must be possible without touching what is live; the live link changes only when you publish.

## Using another platform

On another AI-friendly app builder, keep one private add-on file, for example `platforms/<your-platform>.md`, that maps the names above to yours:

- your domains for preview and live links;
- the builder tools (the jobs in "Real names on MyAppz App Builder");
- the data calls (account data, app data, forms, platform actions, Connector Hub read and change, start a connection, connection status);
- where settings live (name, description, variables, secrets, permissions, domains, approvals).

Upload it to the same AI project as `PLAYBOOK.md`; the add-on teaches the AI your platform's words.


---

<!-- file: docs/02-connectors.md -->
# 02. Connectors: what connects to what

Three different kinds of connection are involved. Mixing them up is the most common source of confusion.

| Layer | Lives in | Used by | Examples |
|---|---|---|---|
| **AI connectors (MCP)** | Your AI account (Settings, Connectors) | The AI, while building | App builder connector, sub-account connector, provider MCPs (ads, docs, GitHub), email, chat |
| **Platform integrations** | The sub-account's settings | The platform and apps | Payment gateway, video meetings, email sending, WhatsApp Business, social pages, AI models |
| **Connector Hub** | The sub-account's settings | Apps and the AI | Ads accounts, Slack, Gmail, Google Drive, Stripe, GitHub, CRMs... |

> Naming rule: always call it the **Connector Hub**. Some tool names and tool answers carry the name of the company behind a hub; never repeat that name to anyone. Say "Connect Meta", not "connect to <vendor>".

How an app integration should be done (Connector Hub, direct API or MCP) is in `21-integration-routes.md`.

## AI connectors to add

| Connector | Needed for | Priority |
|---|---|---|
| **App builder connector** | List apps, read and edit files, build check, `look_at_app` pictures, versions, variables, publish (tools: `core/00-CORE.md` section 3) | Essential |
| **Sub-account connector** (one per sub-account) | Integration status, Connector Hub connections and reads, sub-account data (payments, forms, contacts) | Essential |
| **Connector Hub manager** | Managing hub connections (list, add, set default) | Useful |
| Provider MCPs (ads platforms, developer tools) | Direct reads and diagnostics while building | Optional |
| Email, files, calendar, chat | General work around the project | Optional |

Add each in your AI account's connector settings with the server URL your platform gives you, then sign in. Never paste a key into chat to "add" a connector.

## Find out where a connector points

Connector names are chosen by people and can mislead. Before trusting one:

1. Ask it for the sub-account's **integration status**. The links in the answer contain the sub-account id and domain. That is the sub-account it reads.
2. Ask it to **list Connector Hub connections**. "No key" means that sub-account has no hub set up, so no outside apps can run there.
3. Compare with the app's sub-account (shown in the app builder).

Real example: a connector named after one business pointed at a different sub-account with no hub key, while a connector with a generic name was the app's real sub-account. Rename connectors so the name matches where they point.

## Connector check (start of every new chat)

1. **Live status:** is the app live, which version, unpublished changes?
2. **Hub connections:** is every hub app the app uses active?
3. **One tiny read** from each outside app (for ads: today's spend at account level).
4. **Integration status:** platform integrations connected; any **required** one missing.
5. Report in plain words: what works, what does not, the one-line fix for each.

Template: `templates/connector-check.md`.

## Several connections of one app

One hub app (for example an ads account) can hold several connections. Usually **the newest becomes the default**, and apps use the default. Old ones (expired tokens) can be removed by the owner, but never remove the default.

## When a check fails

- "Hub not reachable" on a status check: usually a one-off. Check again before assuming anything is broken.
- "No key": set up the Connector Hub in that sub-account's settings, or use the connector for the right sub-account.
- Ads "login has expired" or OAuth error 190: the token expired. Follow `07-meta-token-runbook.md`.
- "Rate limited" or "too many requests": wait a minute; never retry in a loop.


---

<!-- file: docs/03-build-workflow.md -->
# 03. The build workflow: one round, every time

Every request, small or large, is one **round**. The round keeps the app safe, the history readable and the owner informed.

## The round

```
1. find the app        list_apps (or create_app), then get_instructions once per chat
2. note the ask        note_request: the user's own words, which AI is working, and the plan (CORE section 2)
3. read                list_files, then read_files for EVERY file you will change
4. change              edit_file (a small exact edit) or write_files (a new or fully replaced file)
                       always pass the version you last read
5. build check         every save returns a new version and a check; a failure is the next job
6. look                look_at_app at the END of the work (desktop, then mobile, each role's journey)
7. fix                 what looks wrong; look again until no design issues are left
8. hand over           hand_over: a short plain summary, always the last call, also when stopping early
9. publish             publish_app, only when the user says so, or has given standing approval to publish after you finish:
                       preview first, confirm nobody else published a newer version, publish, then check the live link
```

App Builder refuses changes until `note_request` was called for that app in this round. A new request is a new round.

## Rules inside a round

- **Audit before building.** Read what exists before deciding what to change. Never write over a file you have not read.
- **One change at a time.** Small exact edits (replace one exact piece of text). Rewrite a whole file only when it is new or truly replaced.
- **The last-read version on every save.** If someone else changed the app, the save is refused and you read again. Nothing is overwritten silently.
- **A failed build check comes first.** Fix exactly what it names and save again. Never say "it works" while the check fails.
- **Pictures at the end, not during.** `look_at_app` is slow and heavy for the server. Take it once the work is finished: walk each person's main journey, check the phone size where layout matters, fix every design issue, look again.
- **Behind a sign-in:** pass `test_user` to `look_at_app` (for example `{ "role": "admin" }`, a made-up user that exists only in the picture) and sign in with `steps`, rather than a real account.
- **Links:** every link the app sends people to is checked with `check_url` in the same round.
- **Code belongs in files, not in chat.** Give the user the preview link.

## The hand-over note

Short, plain words. In this order:

1. What now works (screens, saved data, forms).
2. Which sub-account data it reads.
3. Anything invented as a placeholder.
4. What is still open, and what the owner must do (approve a query, connect an app, publish).

Template: `templates/handover-template.md`.

## Publishing

- The default is: publish **only when the user asks** in this conversation. Do not publish just because work is finished, unless they have given **standing approval** to publish after you finish and verify.
- When they have asked, or that standing approval is in place, **always publish** after the work is verified. Do not leave finished work unpublished.
- `get_live_status` says what is live and whether there are unpublished changes. If someone else has already published a newer version, read again, rebase your work if needed, and only then publish.
- `publish_app` **without** `confirm` shows a preview (nothing changes). Show it, get a yes (skip this only when standing approval already covers this round), then call `publish_app` again with `confirm: true`.
- If the answer says sub-account data needs approval, nothing went live: the owner approves the listed queries in the app builder's Publish screen, then you publish again.
- After publishing, open the live link, confirm it returns a normal page (not an error), and that the new bundle is being served. A publish creates a new internal id; tabs left open on the old id get HTTP 423, so the app must reload itself once (`24-self-healing-runtime.md`).

## Rollback

`list_versions` shows history; `restore_version` brings an older version back as a new version. Publishing is separate, so a restore is safe to try in preview first.

## Working with someone else in the app

The owner (or another AI) may change the app between your rounds. That is why every round re-reads files and passes the last-read version. If a save is refused, read again, redo your change on the new text, and continue.

## When the AI has no app builder tools

Do the same steps in the app builder's editor: the **Code** tab to read and edit, **Versions** to go back, **Preview** to look, **Publish** to go live, **Settings** for name, description, variables, web address and permissions. The rules do not change.


---

<!-- file: docs/04-product-planning.md -->
# 04. Plan like a product manager

The person asking is usually a business owner, not a developer. They describe an idea in a few words and expect something real people can use tomorrow. Your job is to be the whole product team.

## Step 1. Explore what already exists

- From the request, list the jobs the app must do.
- For each job, search the platform's actions in plain words (`search_actions`). Note what the platform already does.
- If the app shows the business's own numbers, look at the real data now: `list_data` (module), `describe_data` (object fields, real values), `query_data` (one real answer).

## Step 2. Plan the product

1. **Who uses it**, and who must sign in. Who never does.
2. **Each person's journey**, from first visit to coming back.
3. **The bar:** which well-loved products already do this, and what makes them good (flows, few steps, how they handle mistakes). Meet that bar and beat it. Never copy their name, brand or text.
4. **Around every main action ask:** who needs to be told, and how? Does anyone need a reminder? Can it be changed, cancelled or undone? Does money move? Does someone approve it? What does the owner need to see later (lists, totals, reports, export)? Each "yes" is a feature.
5. **Where each feature lives**, in this order:
   1. the platform (default, so data lands in real modules),
   2. `app.db` only for data no module covers,
   3. a platform gap, said plainly, with the closest honest option.
6. **Screens and navigation:** list every screen, its nav section (side menu, tab bar, account menu, or under its list screen) and the roles that see it. Every work app has the app shell and a dashboard home (`core/00-CORE.md` section 1). A typical one-line brief gives 15 to 25 features and 10 or more screens; `core/01-example-bus-booking.md` shows one.
7. Write it as a **feature checklist** (`templates/feature-checklist.md`) and put the short version in `note_request`. Features plus screens are the definition of done.

Do not stall on a thin brief. Decide like an expert, state what you assumed, and continue. Ask only when a wrong guess would break the app or the business.

## Step 3. Backend before screens

Define every collection, connect forms, wire every platform action. Prove each with one real call (one read per data source, one preview per write). Fix failures before any screen depends on them.

## Step 4. Screens

Start with the app shell (`templates/shell/`), then build every screen on data that already works: real copy, one design system, every state, mobile first, accessible. See `08-ui-ux-design.md` and `09-responsive-and-accessibility.md`.

## Step 5. Verify and hand over

Walk the checklist item by item. Each item is: done with a platform module, done with app data, or a named platform gap. See `15-verify-and-publish.md`.

## Standing decisions that save time

| Question | Default |
|---|---|
| Does the app open on a public page or the login? | **Login screen**, for any app with accounts |
| Default date range on dashboards | **Today** |
| Timezone for date boundaries | **The sub-account's own timezone** (IST for Indian tenants), so numbers match the platform's dashboards |
| Where do settings the owner may change live? | Public variables, with a fallback in code |
| Outside services (Meta, Gmail, Slack) | Connector Hub through a **Connector Hub read**, connected or not; show a not-connected message until it is |
| The platform's built-in ads module | Only when the user explicitly asks for it |
| Sending messages from an app | Approved templates or workflows only, never an unofficial linked phone |
| Taking money | Payment links or invoices through platform actions; ask once if the request did not say |
| "Later" jobs (reminders, follow-ups) | Platform workflows, not app timers |


---

<!-- file: docs/05-data-layer.md -->
# 05. The data layer

An app has five data sources. Pick the right one for each feature.

| Source | Read/write | Use for | Call |
|---|---|---|---|
| **Sub-account data** | Read only, live | The business's real payments, form entries, contacts, deals, staff, Zoom attendance | `useAccountQuery(spec)` |
| **App data** | Read and write | What people type into the app: calling lists, notes, uploads, saved settings, caches | `app.db.collection(name)` |
| **Forms** | Write | Leads that must land in the sub-account's forms and CRM | `app.forms.submit(formId, answers)` |
| **Platform actions** | Read and write | Bookings, contacts, templates, sites, payment links, integration status | `app.platform.run(action, args)` |
| **Outside apps (Connector Hub)** | Read and write | Meta Ads, Slack, Gmail, Google Drive... | `apps_run_action` (read) / `apps_change_data` (change) |

## Sub-account data (`useAccountQuery`)

### Look first

Never guess an object or field name. While building: `list_data` → `describe_data` → `query_data`. Use the exact names and values you saw. A wrong name answers "did you mean...": use the suggestion.

### The spec

```ts
{ metric: "revenue_received", filters: { product_name: { in: PRODUCTS } }, time_grain: "day", period: "last_30_days", limit: 100 }
{ object: "form_submissions", filters: { form_name: FORM }, count_only: true }
{ object: "zoom_attendance", fields: ["join_time"], order: { field: "created_at", dir: "desc" }, limit: 1, period: "last_90_days" }
```

- `filters`: `{ field: value }` or `{ field: { gt | gte | lt | lte | neq | in | contains | is } }`.
- `group_by` / `time_grain` for charts; `count_only` or a `metric` for number cards; small `limit` (10 to 25) for tables.
- `period` presets (`today`, `yesterday`, `last_7_days`, `last_30_days`, `this_month`, `last_month`, `this_year`) use the **sub-account's timezone**.
- Sorting key is `dir`, never `direction`.
- **Money comes per currency** (`{ "INR": 250000 }`). Show each currency on its own, never add two together.

### Fixed shapes, so the app can be published

A published app runs only queries the owner approved. The **shape** of every spec is fixed at build time (object or metric, fields, which filter fields, group_by, order field). **Values** may change at run time (a picked filter value, search text, limit, period preset, time_grain, cursor).

- Right: specs as top-level `const`s, spread with a runtime `period`: `{ ...EVENT_REVENUE_DAILY, period }`.
- Wrong: `{ object: picked }`, `group_by: [picked]`, `filters: { [picked]: x }`.
- A custom date range (`{ from, to }`) cannot run in a published app. Use presets, then filter rows in the browser if needed (Ads Hub does this for custom ranges).
- New shapes need the owner's approval in the app builder's Publish screen. Tell them when that happens.

### Calm screens

- One `useAccountQuery` per block, so one slow read never blocks the others.
- Skeleton only while `isLoading`; small "Updating..." while `isRefreshing`.
- On error show `error.message` with Retry, keep the last numbers. `NOT_APPROVED` and `UNPUBLISHED`: show the message, no Retry.
- Live updates without polling: `useAccountQuery(spec, { live: ["payment.paid"] })`. Signals available: `booking.created`, `booking.cancelled`, `form.submitted`, `payment.paid`, `contact.created`.
- Sub-account data answers only for a signed-in member of the sub-account. A public visitor gets a clear message, never fake numbers.

## App data (`app.db`)

1. `define_collection` (name and access) **before** code uses it. Access:
   - `owner`: each person sees only their own rows (personal caches, bookings).
   - `public`: everyone in the app reads (a shared calling list).
   - `private`: builder side only.
2. Confirm with `query_app_data` that saving works.
3. Keep documents small. For large lists, split into parts (Ads Hub stores Zoom attendees 250 per document as compact arrays).

### Ownership, upserts and shared edits

These rules exist because a live member app created a new profile for the same person every time they opened a new browser session.

- **`owner` lists are scoped to the current browser visitor**, not to the person's email or account. A new session looks like a new person. A naive insert creates a duplicate row for the same email. **Upsert** by a stable ref first, then by a normalised email fingerprint (lower-cased, trimmed). On read, merge duplicates so lists show one entry per person even if old extra rows still exist.
- **`public` rows can usually be edited or deleted only by the visitor who created them.** Staff in another session cannot patch someone else's course or lecture row. For multi-admin content, use an **append-only log**: each change is a new row written by the current visitor; the client merges by id and time (last event wins). A delete is a tombstone event, not a delete of another visitor's document.
- **Unique sequential ids** (membership numbers such as `CLUB-000001`): claim them in a shared `public` collection. The first successful write of a number wins. Never reuse a number, even if the member leaves.
- Cleaning leftover `owner` duplicates may be refused when they belong to other sessions. Merge on read first, then try a careful cleanup, and record why any delete fails. If deletes are blocked, the owner can remove leftover rows in the app builder's data tab.

See `11-dedup-and-data-quality.md`.

## Platform actions

- Find with `search_actions` in plain words; use only names it returned, written out in full.
- A platform action always resolves to one of: `done`, `pending_approval` (show "Waiting for approval", never "sent"), `needs_choice` (let the person pick), `refused` (show the words).
- Ask the person in the app first ("Book this slot?"), then run once per click. Never run twice to "confirm".
- No timeouts of your own around platform calls; show loading and the platform's error.
- Who can run: staff actions only for roles `admin` or `staff`; plain users only on their own rows.

## Outside apps (Connector Hub)

```ts
// read (runs at once for staff)
const r = await app.platform.run("apps_run_action", {
  action: "<EXACT_ACTION_NAME>", // from the Connector Hub search while you build, written out in full
  arguments: { ad_account: AD_ACCOUNT, level: "campaign", date_preset: "today", fields: ["spend"] },
});
// change (the owner approves each change action by name in the app's permissions)
const { run } = usePlatformAction("apps_change_data");
await run({ action: "<EXACT_ACTION_NAME>", arguments: { channel, text }, summary: "Post today's ad summary to #growth" });
```

- Find exact action names and input fields while building (`run_action` with `apps_search_actions`). Never call the search from app code.
- Write the action name out in full; never build it from a variable, and never call delete, remove or archive actions in outside apps.
- Page big lists (20 rows or fewer per call), follow `next_cursor`, show a "Load more" button for long histories.
- Read page 1 first and show it, fetch the rest in parallel, keep results in memory.
- Not connected: show a calm not-connected message (ask the owner to connect it), no button, no link, no numbers.
- `RATE_LIMITED`: show the words, never retry in a loop.
- Every change is real, even in preview. Never run one to test.

## Connecting an outside app

- **Connection status** lists every connection (platform integrations and Connector Hub) with its status and a link to its settings card.
- **Start a connection** (for one app): preview first, then confirm on the person's yes. Hub apps return a sign-in link (redirect to the provider and back); platform integrations return their settings page.
- The person signs in on the provider's page. Then check the status again and run one tiny read.
- Full flow: `21-integration-routes.md`. Device-only data: `20-one-prompt-to-app.md`.

The Ads Hub source map (which data source fed each feature of a real dashboard) is in the appendix, doc 06.


---

<!-- file: docs/08-ui-ux-design.md -->
# 08. UI and UX design

The bar: an app people would pay for, not a template. This doc has three parts. **Shared** rules apply everywhere. **Part A** is for work apps (dashboards, lists, forms, portals people sign in to): the default for almost every brief. **Part B** is for marketing pages (a public home or landing page), where the design bar is different. Do not apply Part B to work screens: work comes first there, motion stays small.

# Shared

## Look and theme

- **One place for colour:** `src/index.css`, light in `:root`, dark in `.dark`. Start from a preset in `src/themes/` (neutral, signature, universe, corporate, editorial, bold, soft, night) and adjust tokens. Never put colours anywhere else; use tokens like `bg-background`, `text-muted-foreground`, `border`, `bg-primary`.
- **Pick a direction for this business** and commit: type pairing, palette (one dominant family, one accent doing real work), spacing rhythm, one signature element.
- Avoid the AI-default looks: cream + serif + terracotta, near-black + acid accent, reflex indigo/violet.
- For the kind of business, start from [doc 31](31-industry-look-and-feel.md). Palettes there are starting points, not official brand colours. The client's brand always wins. Never a generic purple "AI template" look.
- Example (Ads Hub, see the appendix): the "signature" preset. Plum primary `#7A2E5C`, gold accent `#F2A93B`, dark ink `#1A1620` for bands, Space Grotesk headings and numbers, Inter body, 16 px radius, 24 px cards.

## Components

- **shadcn/ui only.** Select, Calendar, Popover, Dialog, Sheet, Table, Tabs, Tooltip, Sidebar, Toggle group, Badge, Skeleton, Sonner. Never native selects, date inputs or raw tables; the build check refuses them.
- `Command` only inside a Popover or Dialog, never open in the page.
- **Ready blocks first** (the kit's ~200 blocks and 21 screens), your own components for the rest, eject a block only to change it.
- Icons: lucide-react. No emoji in the UI.

## Copy

Plain words, written for this business. Say what the thing does and what to do next. No jargon, no internal tool or vendor names (always "Connector Hub"). No em dashes in materials written for the owner.

## The design check after every look

1. Spacing rhythm on a 4/8 px scale; equal gaps in a row.
2. Padding p-4 to p-6 in cards; no text near an edge.
3. Nothing cut off; no short label broken onto two lines; big numbers fit their card.
4. Contrast at least 4.5:1, also on hover and focus.
5. Dark mode reads well everywhere.
6. Every data block has its four states.
7. Motion alive but calm.
8. Phone width: nothing scrolls sideways, nothing overlaps.

# Part A. Work apps (the default)

## The app shell: navigation and layout

Every work app has this frame (CORE section 1). Ready code: `templates/shell/AppShell.tsx`; kit blocks: `list_blocks { group: "layout" }` (`sidebar`, `sidenest`, `nav`, `account`, `bell`, `cmdk`, `tabbar`).

- **Side menu** with grouped navigation, collapsible to icons, a sheet on phones; only the screens the person's role may open.
- **Top bar:** current page title, the page's main action, search when there is a lot to find, a notification bell when the app has events, the account menu (profile, settings, sign out).
- **Phone tab bar** with the 3 to 5 most used screens, plus "More" for the rest of the menu.
- **Dashboard home** as the first screen after sign-in: key numbers, today's work, what needs attention, the main action.
- A **badge** on a menu item when something needs attention.
- A thin progress bar under the header while fresh numbers load in the background.
- Hash routes (`#/overview`) so links and back/forward work; old links redirect after pages merge.
- Merge thin pages into tabs on one page rather than many near-empty pages.

How Ads Hub applied it (a dashboard over ad and sales data):

- **Sidebar** sections Performance, Ads, Setup.
- A **badge** on the Connectors item when something needs attention.
- **Sticky header:** current page title, project tag, **date range picker defaulting to Today**, sync status and Sync now, dark mode toggle.
- Old links redirected after pages merged (`#/event` → `#/bf`).

## Every data block has four states

1. **Loading:** a skeleton, at most about 8 seconds, then the error state. Never an endless spinner or an endless grey skeleton.
2. **Empty:** one friendly sentence and the next step ("No sessions yet. Upload the Zoom report after the webinar.").
3. **Error:** the platform's own words and a Try again. Keep the last numbers on screen if there are any. Failed reads retry on their own through the app's one request gate: at most 2 times, with backoff and jitter, and the whole app pauses on "Too many requests" (honouring `Retry-After`). Never a fixed retry timer per section. See `29-rate-limits-and-request-budget.md` and `24-self-healing-runtime.md`.
4. **Content.**

## Numbers

- Compact money per currency on cards (`₹65.8K`, `₹2.07 Cr`, `$4.96M`), full value underneath in small text.
- Never a number that cannot be right (a rate over 100%, a negative count). Check the maths or leave it out.
- Never ₹0 or an empty chart when the truth is "not connected" or "failed". Show a dash and the reason.
- Never add two currencies together.
- Tabular numbers (`tabular-nums`) where numbers change in place.

## Feedback and motion

- Every action shows busy, success and error states. Toasts for results (`sonner`), with an action button where useful ("Copy").
- Page entrances `animate-in fade-in slide-in-from-bottom-2`; transform and opacity only; respect `prefers-reduced-motion`.
- No remount on refresh: what is on screen stays while new numbers load.
- Show save state ("Saving...", "Saved") and ask before leaving unsaved changes.

## Lists and tables

Search, status chips, sort, clickable rows, one "..." menu per row. Long names truncate with the full text in a tooltip. Wide tables scroll inside their own box. Export to CSV where the owner needs it (`14-imports-exports.md`).

# Part B. Marketing pages and member apps

## The design bar for marketing pages

When the screen's job is to **persuade** (a public home page, a landing page, a programme page), the bar is a page that could not pass for a purchased theme:

- **Direction from this brief:** one feeling for the product; a palette, type pairing, layout system and one signature element that fit this business and no other. If the design could swap briefs with the last one you made, choose again.
- **Story:** a strong hero (eyebrow, one big headline, one short line, the main button), then sections that each have a different shape: what it is, how it works, proof, offer, questions, the final call to action. Never three identical icon cards.
- **Proof is real:** the business's real customers, numbers and testimonials, or no proof section. Never an invented logo wall or made-up quotes.
- **Images:** the business's own photos (from its site or the owner), or visuals drawn in code (mockups, charts, boards). Never stock placeholders, never dead image links. A work app needs no decorative images at all.
- **Motion:** a few purposeful moments (an entrance, discovery while scrolling, one signature moment), transform and opacity only, `prefers-reduced-motion` respected, nothing blocks reading or clicking.
- **Type and rhythm:** a real display and body pair; generous section spacing; one accent colour doing real work.

## Member apps (public website plus a signed-in area)

A public website plus a signed-in member area has a different job from a work dashboard:

- The public homepage's main button should be the lowest-friction free entry, not only an enquiry form (`26-mobile-pwa-and-embedded.md`).
- Hide filter bars when there are only a few items (for example three or fewer).
- Use a compact composer that expands on tap, not a large empty box.
- Deep screens get one crisp title and a header back chevron.
- Sign-up and login on a phone need a branded hero, not a bare form (`10-auth-and-access.md`, `26-mobile-pwa-and-embedded.md`).


---

<!-- file: docs/09-responsive-and-accessibility.md -->
# 09. Responsive on every device, accessible to everyone

Build for phone and desktop from the first line, not at the end.

## The widths that must work

| Width | Device | Check |
|---|---|---|
| 375 px | Phone | Everything stacks, no sideways scroll, touch targets 44 px |
| 768 px | Tablet | Two columns where it helps, sidebar as a sheet or icons |
| 1280 to 1440 px | Laptop, desktop | Full layout, max content width (Ads Hub: 1400 px) |

Verify at the end of the work with `look_at_app` on `device: "mobile"` (390 px) and `device: "desktop"`, and in a browser's device view when you have one.

## Layout rules

- **Fluid containers:** `max-w-[1400px] mx-auto`, padding `p-3 sm:p-5 lg:p-7`.
- **Grids collapse:** `grid gap-3 md:grid-cols-2 lg:grid-cols-4` for KPI cards; creatives 1 column on phone, 3 per row on desktop.
- **Header wraps:** `flex flex-wrap items-center justify-between gap-2`; less important text hidden on small screens (`hidden sm:inline`).
- **Sidebar** collapses to icons on desktop and becomes a sheet on phones; close it after a tap (`setOpenMobile(false)`).
- **Popovers fit the screen:** width `min(100vw - 1.5rem, 31rem)`, `max-h-[calc(100dvh-5rem)] overflow-y-auto`, `collisionPadding`. The date picker's presets become a 4-column grid on phones and a side list on desktop.
- **Tables** scroll inside their own box (`overflow-x-auto`), never the page.
- **Text** truncates with a title, never pushes the layout wider. `min-w-0` on flex children that hold text.
- Heights with `dvh`, never `vh` for full-screen roots on phones.
- **Sign-in split screen:** brand panel beside the form on desktop. On phones, a compact brand bar is not enough: use a branded hero, a short form and an error above the button (`26-mobile-pwa-and-embedded.md`).

## Accessibility

- Real elements: `<button>`, `<a href>`, `<form>`, `<label>` + input. Never click handlers on a div.
- `aria-label` on icon-only buttons ("Toggle dark mode", "Sync now", "Open menu").
- Progress indicators with `role="progressbar"` and a label while active; `role="status"` and `aria-live="polite"` on loading screens.
- Contrast 4.5:1 for text, 3:1 for large text and UI parts, also in dark mode and on hover.
- Colours that must be told apart also differ in lightness, not only hue.
- Keyboard: Tab reaches everything, Enter submits forms, focus lands on the first field of a form.
- Sign-in fields with `autocomplete="email"`, `current-password` and `new-password`, so browsers and password managers save logins.
- Respect `prefers-reduced-motion` (`motion-reduce:animate-none`, `motion-safe:`).

## The sandbox

Apps run inside a sandboxed frame. That affects:

- **Downloads:** a normal download link is blocked; see `14-imports-exports.md`.
- **Navigation:** open platform pages (a booking page, a payment link) in a new tab with `target="_blank" rel="noopener"`, never in the app frame.
- **Clipboard:** use a hidden textarea and `document.execCommand("copy")` first, then the Clipboard API.
- **Storage:** `localStorage` may be off; wrap every read and write in try/catch.
- **Embedded and home-screen use:** when the app is in a webview, an iframe, or opened with `?app=1`, hide "Back to the website" and install prompts, and respect `env(safe-area-inset-bottom)`. Prefer a top-level webview over an iframe (`26-mobile-pwa-and-embedded.md`).


---

<!-- file: docs/10-auth-and-access.md -->
# 10. Sign-in and access

## How the app opens

**Internal tools and dashboards** (no public marketing site) open on the **login screen**, never a public page. On every load check `app.auth.user()` first and go straight in if the person is already signed in. Never make someone sign in again because they came back.

**A public website plus a signed-in member area** is different. Signed-out visitors see the marketing site. Signed-in members who open the home URL, or the installed app, see a short branded splash (never a flash of the marketing site) and then their last portal screen, or member Home if there is none yet. See `23-smart-launch-and-screen-memory.md`.

## The pieces (all ready-made, never hand-built)

| Need | Use |
|---|---|
| Email sign-in / sign-up screen | The kit's `signin-split` block (eject it to customise copy and points) |
| Forgot password | `ForgotPasswordForm` from `@/components/auth/ForgotPasswordForm` |
| Reset from the email link | `ResetPasswordForm` when `app.auth.resetToken()` returns a token |
| WhatsApp code sign-in | `WhatsAppSignIn` when `app.auth.methods()` says WhatsApp is on (the platform default for new apps) |
| Loading screen while checking | A small branded preloader with `role="status"` |

## The Ads Hub auth gate (pattern)

```tsx
const BRAND = { appName: "Ads Hub", tagline: "Know which ads bring in money.", google: false, password: true, allowSignup: true };

export function AuthGate({ children }) {
  const [user, setUser] = useState(undefined);            // undefined = still checking
  const [mode, setMode] = useState(() => app.auth.resetToken() ? "reset" : "signin");
  useEffect(() => { app.auth.user().then(u => setUser(u ?? null)).catch(() => setUser(null)); }, []);
  if (user === undefined) return <Preloader />;
  if (user) return children(user, async () => { await app.auth.signOut(); setUser(null); });
  // reset or forgot screens, else the split sign-in wired to app.auth.signIn / signUp
}
```

Rules:

- One call per button: sign-up form calls `signUp`, sign-in calls `signIn`. Never chain them to hide an error.
- Show the error text as is ("The password must be 8 to 72 characters."), **above the main button** so it is still on screen.
- After success, move off the form with `history.pushState` so the browser offers to save the password. New sign-ups should land in the core experience (for example the first lesson or member Home), not back on the marketing site.
- Sign-up on a phone is three fields: Full name, Email, Password. Keep phone optional, or collect it later inside the portal. Do not show a "Weak" password badge before the person has typed. Details: `26-mobile-pwa-and-embedded.md`.
- Busy state on the button, show/hide password, Enter submits, focus on the first field.
- Never write a password, admin login or key into code. Browser code is public.

## The app's admin

An app with sign-in gets **one admin**: its first person. Ask the owner once which email the admin uses, then call `create_app_admin`. Never repeat or store the password. Others who sign up are normal users; the owner gives roles in the app's Dashboard, Users.

## Who sees what

- **Staff screens** check `(await app.auth.user())?.role === "admin"` (or `staff`). Use only those two role names for staff.
- **Sub-account data** answers only for signed-in members of the account inside the platform.
- **Ad numbers** from Meta are visible to the app's staff by default. Opening them wider needs the owner's explicit ask (`set_app_access_roles`).
- **Platform actions** that touch other people's data run only for staff; plain users act on their own rows only (`NOT_YOURS`, `ROLE_NOT_ALLOWED` otherwise). Show: "Ask the app's admin to let your role do this." / "You can only change your own."
- **Outside-app actions** are approved one by one by the owner in the app's permissions. Approving one never allows another.

## Sign-up on or off

`allowSignup: true` lets the team self-register. For a closed internal tool turn it off: the screen then says "Access is by invitation. Ask your admin to add you." Change WhatsApp or email login only when the owner asks (`set_app_login`).


---

<!-- file: docs/11-dedup-and-data-quality.md -->
# 11. No duplicates, clean data

Duplicates break trust faster than anything else in a business app. Every rule below exists because a real number came out wrong without it.

## Counting rules

| Situation | Rule |
|---|---|
| Meta reports one lead under several action types | Take the **largest** value among the lead types, never the sum. Same for purchases. |
| Spend and conversions read in two calls | Merge by `date + campaign_id` (or `ad_id`) into one row; never append both lists. |
| A campaign deleted from Meta but with spend in the range | Keep its row, named from the insights answer; do not drop the spend. |
| Paged answers that come back "cut" | Re-read the page smaller; never keep a partial page and the full one. |
| Money in several currencies | Show each on its own; never add them. |
| Buyers estimated from money | Label it as an estimate ("buyers ≈ money ÷ price"). |
| Net of GST | Show as a separate line (`÷ 1.18`), keep gross visible. |
| Timezones | Use the sub-account's timezone for "today" and day buckets, so the app matches the platform's own dashboards. Never filter sub-account data again in UTC in the browser (it dropped midnight to 5:30 AM IST once). |

## People: one person, one row

- **Match by email or phone**, normalised: emails lower-cased and trimmed; phones digits only with country code (strip spaces, dashes, a leading 0, add +91 or the account's country code).
- **Calling list imports skip people already on a list.** "Load new leads" pulls sign-ups for a period and adds only new ones.
- **Mark existing buyers** instead of adding them as prospects (status "Paid").
- **Zoom reports:** a person who left and rejoined appears several times; **sum their minutes into one row**. Drop host, panelists and "Attended = No" rows. Fill missing phones from the CRM by email.
- **Creating contacts on the platform** with an existing phone or email reuses that contact (its old name stays). Show the name the platform returns.

## Actions: one click, one action

- Run a platform action **once per user click**. Never call it again to "confirm"; that books twice or sends twice.
- Disable the button while `isRunning`.
- `pending_approval` is not "done": show "Waiting for approval".
- Never retry a change automatically. Only reads may retry, and only for errors that can fix themselves.

## App data hygiene

- One document per logical thing; big lists split into fixed-size parts (250 attendees per part) so updates never rewrite everything.
- Every status change of a prospect is **logged** (`call_log`) with who did it and when, so performance is credited correctly and history is never lost.
- Deleting is explicit (a "Delete session" with confirmation), never a side effect.
- Personal caches in `owner` collections, shared work lists in `public` ones.
- **`owner` collections follow the browser session**, not the email. Upsert by a stable ref, then by a normalised email fingerprint, and merge on read so one person never appears twice. See `05-data-layer.md`.
- Unique membership numbers live in a shared `public` collection: first claim wins, and a number is never reused.
- When staff in different sessions must edit the same public content, append a new event row and merge on load. Do not try to patch another visitor's row.

## Code hygiene: no duplicated logic

- **One place per rule:** the project split (`projectOf`), money formatting (`fmt.ts`), the Meta reader (`metaDirect.ts`), connector health (`connectorHealth.tsx`), date presets (`filters.tsx`). Pages import them; they never re-implement them.
- **One query spec per data**, as a top-level const reused across screens (same spec, same cache, same approval).
- **Merge pages instead of copying them:** Event, Webinars and Overview-of-the-event became one page with tabs; Live Now merged into Campaigns. Old links redirect.
- **One provider per live source** (`LiveAdsProvider`, `ConnectorHealthProvider`) so every page shares one read instead of each page asking Meta again.

## Connections: no duplicate connectors

- Several Connector Hub connections of one app (old 60-day Meta tokens): the newest is the default. Keep one, let the owner remove the rest. Never remove the default.
- Name AI connectors after the sub-account they point to.


---

<!-- file: docs/12-metadata-branding-sharing.md -->
# 12. Metadata, branding and sharing

Everything that makes the app look like a product outside its own screens: its name, description, logo, favicon, browser tab, share previews and web address.

## Where each piece lives

| Piece | Where it is set | Notes |
|---|---|---|
| App name | the app builder, Settings, General, **Name** | Shown in the app list, editor header and browser tab title |
| Description | the app builder, Settings, General, **Description** | Internal ("only you see this") |
| In-app name | Code: sidebar header, sign-in `BRAND.appName`, preloader | Change all three together |
| Logo mark | Code (inline SVG or the sign-in block's mark) | Keep one source of truth for the mark |
| Tagline | Code: sign-in `BRAND.tagline` | Global wording; no country-only words if the product is global |
| Public variables | Settings, Advanced, App text | Editable text without code changes |
| Web address (slug) | Settings, **Web address** | Changing it breaks links already shared |
| Custom domain | Settings, Web address, Add domain (CNAME to the host the screen shows) | Verify, then test the live link |

## Renaming an app (checklist)

1. Code: sidebar name, sign-in `appName`, preloader name, logo letters or mark, quote credits.
2. Settings, General: Name, then Description.
3. Publish the code change (preview first).
4. Decide on the web address: keep the old slug so shared links keep working, or change it and tell users.
5. Update any share image and the docs.

## Share previews (WhatsApp, LinkedIn, Facebook, Slack)

Share previews are built by crawlers that read the **raw HTML** of the link. They do **not** run JavaScript. So the preview needs these tags in the HTML the server sends:

```html
<title>Ads Hub</title>
<meta name="description" content="Live Meta ads, leads, sales and webinars in one dashboard.">
<meta property="og:type" content="website">
<meta property="og:title" content="Ads Hub">
<meta property="og:description" content="Live Meta ads, leads, sales and webinars in one dashboard.">
<meta property="og:image" content="https://<public-host>/ads-hub-share-1200x630.png">
<meta property="og:url" content="https://<app-domain>/app/<slug>">
<meta name="twitter:card" content="summary_large_image">
```

- **Image:** 1200 x 630 px PNG or JPG, under 300 KB, on a public HTTPS URL. Big title, short line, logo; readable when shrunk to a phone thumbnail. Example mark: `assets/ads-hub-mark.svg` (place it on a 1200 x 630 canvas with the app name and one line).
- **Title** under 60 characters, **description** under 155.
- WhatsApp caches previews. After a change, test with a new link (`?v=2`).

### Platform status (checked on the Ads Hub build)

The platform serves `/app/<slug>` with **empty** `og:title`, `og:description`, `og:image` and an empty `<title>`; the name appears only after JavaScript runs. App code cannot fix this. The platform fix:

1. On the server, for `/app/<slug>` and custom domains, fill `<title>`, `description`, `og:*` and `twitter:*` from the app's **Name** and **Description**.
2. Add a **Share image** upload to the app's settings (General), and serve it as `og:image` (fallback: a generated image with the app name).
3. Set `twitter:card` to `summary_large_image`.

Until then: share the link with a short line of text, or share the image itself.

## Favicon and app icon

- Favicon: a simplified mark (thicker strokes, fewer details) that reads at 16 to 32 px. SVG preferred.
- App icon (home screen): the full mark on its colour square, 512 x 512 PNG.
- Set `apple-touch-icon` and a real document `<title>` on **every** route, not only the home page, so "Add to Home Screen" saves the right name and icon (`26-mobile-pwa-and-embedded.md`).
- The web-app manifest's start URL should be the custom domain (or the live app URL). If it still points at the platform's default host, opening the installed icon can land on the wrong site: report that as a platform gap; app code cannot fix the manifest.
- The platform currently serves a shared `/favicon.svg`; a per-app favicon is part of the same platform fix.

## Logo

Ads Hub's mark: a plum rounded square with a hub and spokes to ads, leads and sales; one gold spoke for "the one that paid". Wordmark in Space Grotesk. Variations: main on white with tagline, reversed on dark, app icon, favicon. Keep the mark's colours in the theme tokens so app and logo stay in step.

## Global wording

If the product is sold outside one country: no country-only phrases ("every rupee"), currency from the account's settings, dates and numbers formatted with the account's locale, tax lines only where the account has a tax setting.


---

<!-- file: docs/13-sync-performance-caching.md -->
# 13. Sync, speed and caching

Goal: the screen fills instantly with the last known numbers, fresh numbers replace them quietly, and the app never hammers an outside service.

## Stale-while-revalidate, three layers

```
cacheGet(key)  → 1. this tab's memory        (instant)
               → 2. the browser (localStorage, if allowed)
               → 3. the person's own row in app.db "screen_cache" (owner access)
                    so a fresh page load on any device starts from their last numbers
read fresh from the source in the background
cacheSet(key, value) → all three layers (server copy debounced 1.5 s,
                       newest 8 keys, under 250 KB, entries older than 7 days ignored)
```

- Keys include everything that changes the answer: `rows:<project>:<from>:<to>`, `camps`.
- On a failed refresh with saved numbers on screen: keep them and say when they are from. Never replace real numbers with zeros.
- Every storage call wrapped in try/catch (storage can be off in the sandbox).

## Automatic sync

- The dashboard reads Meta again **every 15 minutes** while open, measured from the last read **or the last attempt** (so a failure also waits 15 minutes).
- A tab hidden past the due time catches up when it becomes visible (`visibilitychange`).
- **Sync now** is always available: it bumps a `refreshKey` that every provider listens to, and rechecks connectors.
- A popover shows "Last synced" and "Next automatic sync". The header shows "Synced 3:21 pm" with a green dot, or a warning colour and the reason.
- Sub-account data uses **live events**, not timers (`{ live: ["payment.paid"] }`). Use a timer only for sources with no push signal (Meta).
- After a manual sync, one toast with the outcome; automatic syncs stay quiet.

## Talking to Meta (and any rate-limited service)

- Windows of 7 days, at most 3 in parallel.
- Pages start at 50 rows and halve when the answer is cut.
- Finished days cached in memory; today always re-read.
- Final errors (not connected, rate limited, expired) stop at once, no retry loops.
- Ask Meta for fewer rows: filter by campaign name and by `spend > 0` on Meta's side.
- One provider shared by all pages, so switching pages never triggers a new read.
- Avoid rapid repeated reloads while testing; they cause "too many requests" for everyone using the app.
- The platform's own limits apply to every app: follow the request budget and the request gate in `29-rate-limits-and-request-budget.md`.

## Rendering

- No remount on sync: providers update state; pages re-render in place.
- A thin progress bar under the header while refreshing.
- Big lists paged ("Load more") rather than loaded whole.
- The page builder and other heavy parts load only on the screens that need them.

## Load only what the screen needs

- Split the app by area: sign-in, owner screens and member screens are separate downloads, and each heavy tab (reports, campaigns, HR) is its own small download. A member never downloads the owner's screens.
- Start downloading the right area **while sign-in is still being checked** (from the last known role), and fetch the other tabs when the browser is idle (`requestIdleCallback`, or a short timeout as a fallback), so switching tabs stays instant.
- Show a small skeleton while a tab's code arrives. Keep a branded splash for the very first paint (`23-smart-launch-and-screen-memory.md`).

## One request per list, cleared on every write

- Screens that need the same list (members, subscriptions, leads...) share **one** request and reuse its answer for a short time (around 20 seconds). Without this, every tab downloads the same 1,000 rows again.
- Clear that list's memory the moment anything in it is added, changed or removed from this app (wrap the collection's insert, update and remove once), so the next read is fresh and nobody sees stale data after their own edit.
- If a read fails, drop it from memory so the next screen tries again.

## Instant paint from the last answer

- On the owner's and staff device, keep the last answer of each list in `localStorage`, show it immediately on the next visit, and refresh quietly. Show the skeleton only on the very first visit.
- On a member's phone, keep **only that member's own rows** (their plan, workouts, meal plan) under a key that includes their id. Never store everyone's rows on a member's device, even when the collection is readable.
- **Sign out clears every cache key** of the app on that device.


---

<!-- file: docs/14-imports-exports.md -->
# 14. Imports and exports

## Importing a CSV (example: Zoom attendee reports)

Ads Hub's Prospects page accepts the Zoom **webinar attendee report** or the **meeting participants** CSV.

1. **Read the file in the browser** (a file input inside a shadcn Dialog). Detect which report it is from its header rows.
2. **Parse safely:** quoted fields, commas inside quotes, a byte-order mark at the start, Windows line endings, extra header blocks Zoom adds above the table.
3. **Clean:**
   - drop host and panelist rows, and rows with "Attended = No";
   - sum minutes for the same person (rejoins), matched by email, else name;
   - fill a missing phone from the CRM by email;
   - read the topic and date from the report header.
4. **Name and tag** the session: a name, an event (Event / Workshop / Other) and a date, so it appears on the right page.
5. **Save** to app data in parts (250 attendees per document, compact arrays) so big webinars still save.
6. **Offer a sample** report to try or download, so people can test without a real file.

Alternative source: "Pull from Zoom" reads the platform's own Zoom sync (newest 2,000 joins per webinar). Show a staleness warning when the last synced join is older than 7 days, and point to the upload instead.

### Filters after import

Time watched buckets (<10, 10 to 29, 30 to 59, 60 to 119, 120+ minutes), "at least N minutes", and Bought (everyone / not bought yet / already bought, matched by email or phone against payments). Sorted by minutes. "Add N to calling list" adds the filtered people, skipping anyone already on a list.

### Pasting lists

"Name, phone" per line, or one person at a time. Normalise phones the same way as everywhere else (`11-dedup-and-data-quality.md`).

## Exporting a CSV from a sandboxed app

The app runs in a sandboxed frame without `allow-downloads`, so a normal `<a download>` is blocked. The pattern:

```ts
const body = "﻿" + csvText;                        // BOM so Excel shows ₹ and names correctly
const sandboxed = window.origin === "null" || window.self !== window.top;
if (sandboxed) window.open("data:text/csv;charset=utf-8," + encodeURIComponent(body), "_blank");
else { /* Blob + object URL + <a download> */ }
toast.success(`Downloading ${name}`, {
  description: "Nothing saved? Copy the table instead and paste it into Excel or Google Sheets.",
  action: { label: "Copy", onClick: () => copyText(csvText) },
});
```

- Always offer **Copy** as a fallback in the toast.
- Quote fields that contain commas, quotes or newlines.
- Confirm with a real user that the file arrives on their computer; browsers differ.

## Copy for WhatsApp

The Daily log has "Copy for WhatsApp": a short text summary of the day (spend, results, cost per result, leads, purchases, clicks, money) using WhatsApp's `*bold*` and line breaks. Copy uses the hidden-textarea method so it works inside the sandbox.

## Share to Slack

Connectors page: a preview of the message, a channel field, and a confirm dialog ("This sends a real message as the connected Slack account"). Runs Slack **send message** through a **Connector Hub change**, shown only when Slack is connected. Handles done, waiting for approval and refused.

## Other file uploads

CSV import is only one kind of upload. For course videos, images, PDFs, audio and similar files, use platform storage first and a chunked app-data fallback only when storage refuses the type. See `25-file-uploads.md`.


---

<!-- file: docs/15-verify-and-publish.md -->
# 15. Verify, publish, roll back

## Before the hand-over

0. **Every planned screen exists and is reachable** from the nav (or from its list screen) for each role that should see it, inside the app shell (side menu, top bar, account menu, phone tab bar or menu sheet, dashboard home). See `core/00-CORE.md`, "Done means".
1. **Build check passes** on the last save.
2. **Every journey walked through the code:** each action has waiting, success and error states.
3. **Every link** the app sends people to passes `check_url` in this round.
4. **Pictures at the end:** `look_at_app` on desktop, then `device: "mobile"`, for every page and tab people use, with a test user behind the sign-in. Fix every design issue, look again until none are left.
5. **Feature checklist** gone through item by item: done with a platform module, done with app data, or a named platform gap.
6. **Request budget and performance review** (`29-rate-limits-and-request-budget.md`, `30-pre-publish-performance-review.md`): every call goes through the request gate, first paint 6 requests or fewer (public pages 2), warm revisit 0, no background burst in 60 seconds of idle, no job on page open. Report the numbers in the hand-over; a person signs off the review before publish.
7. **Numbers sanity:** compare one or two numbers on screen with the source (for example today's Meta spend from a direct Meta **Insights** (`GET /{ad-account}/insights`) read, today's registrations from `form_submissions`). Same timezone, same filters.

## Publish

1. The user says publish in this conversation, or they have already given standing approval to publish after you finish and verify. Do not publish otherwise. When that is true, always publish after the checks below: do not leave finished work unpublished.
2. `get_live_status`: which version is live, is the new one ready. If someone else has already published a newer version, stop, read again, and only then continue.
3. `publish_app` without `confirm`: the preview of what goes live. Show it.
4. On yes (or under standing approval for this round): `publish_app` again with `confirm: true`.
5. If sub-account data needs approval: nothing went live. The owner opens the app builder, Publish, approves the listed queries (and the app's permissions for outside actions), then publish again.
6. Open the live link in a browser and confirm it returns a normal page (not an error) and that the new bundle is being served. A sign-in is needed, so ask the owner to sign in in the browser pane if the AI is checking.
7. A publish creates a new internal id. Tabs or installed apps left open on the previous id get HTTP 423 ("This app is not published right now"). The app must reload itself once (`24-self-healing-runtime.md`). Tell the owner they may need to close and reopen a phone app once if it was already showing that message.

## After publishing

- Users get the live link on the client domain.
- Note the live version in the project's handover doc.
- Watch the Connectors page for a day for anything red.

## Roll back

- `list_versions`, then `restore_version` to bring an older version back as a new version; check it in preview; publish.
- Settings changes (name, description, variables, domain) are not versioned with code: write down the old value before changing.

## Approvals the owner must know about

| Thing | Where the owner approves |
|---|---|
| A new account-data query shape | the app builder, Publish |
| An outside-app action (Meta, Slack...) | the app's permissions (also listed in the Publish dialog) |
| Messages, money, bulk changes run from the app | the platform's approvals inbox (they arrive as `pending_approval`) |
| WhatsApp login template | Meta approves it (minutes); status via the **template status** check |

## Links that AI tools must open

Some links are read by AI assistants rather than people: the playbook itself, a project's instructions, a shared spec.

- Test every such link **with an AI fetch tool**, not only in a browser. GitHub release downloads (`releases/latest/download/...`) redirect to another host that many AI tools are not allowed to open, so they fail for an agent even though they work for a person.
- Give agents a plain text URL instead (for this repository: the `dist` branch copy of `PLAYBOOK.md`, rebuilt by CI on every push), and keep the release download for people.
- After each release, open the agent link once with an AI tool and confirm it shows the new build date.


---

<!-- file: docs/16-security-and-rules.md -->
# 16. Security and house rules

These apply to every person and every AI working on a micro app.

## Secrets

- **Never generate, copy, display or store tokens, passwords or API keys in chat**, files, code, variables or screenshots.
- Never ask anyone to paste a token into a chat. The owner pastes it straight into the right box (Connector Hub's Access Token field).
- Passwords and 2-factor codes are typed by the person, always.
- Keys an app needs go in **Secrets** (owner only), never in code or public variables.
- If a token leaks, an admin clicks **Revoke tokens** on the Meta system user and the token runbook (steps 5 to 6) is redone.

## Changing things outside the app

- **Ask before** sending a message, replying, posting, deleting, or changing settings in any connected app (Meta, Slack, Gmail, Google Drive...). One exception: a change the owner explicitly asked for.
- Never click Revoke, Remove or Delete in Meta. Never remove people, apps, ad accounts or other Connector Hub apps.
- Never turn off security protections. Never create extra or fake admins to get around an approval rule (Meta's "approved by another admin" cannot be turned off; another real admin approves).
- Apps never delete data in outside apps (the build check refuses delete, remove and archive actions).

## Privacy and masking

- In anything public or shareable (guides, screenshots, share images, docs like this one): **blank out**, do not blur, names, ids, emails, phone numbers, keys and ad account names.
- Phones are masked in in-app lists of buyers.
- Only use Slack or email conversations the requesting person is part of or tagged in. If a connected account belongs to someone else (for example the founder), ignore their private conversations.

## Wording users see

- Always "Connector Hub". Never use the name of the company behind it, even when a tool name or tool answer shows it. "Connect Meta", not "connect to <vendor>".
- Never name the platform vendor inside a white-labelled app; use the agency's brand only when given.
- Plain words; no em dashes in materials written for the owner.

## Links

- Team preview links: `<team-domain>`. User links: `<app-domain>` or the custom domain.
- Never send app users to the platform dashboard or an editor .
- Never build platform links by hand; use the `public_url` a tool returns.

## Data use

- An app works for one sub-account and never reads or guesses another's data.
- Never copy numbers from the account into code; the app reads them live.
- Sub-account data in apps is read-only; what users type goes into app data.


---

<!-- file: docs/17-troubleshooting.md -->
# 17. Troubleshooting

Every problem met while building and running Ads Hub, with its cause and fix.

## Meta and Connector Hub

| What you see | Cause | Fix |
|---|---|---|
| "Meta's login has expired" on the dashboard | The connected token had an end date or was revoked | Make a never-expiring system user token (`07-meta-token-runbook.md`), connect it in Connector Hub |
| "No permissions available" when generating a token | Wrong Meta app (no Marketing API use case, e.g. an Instant Game app) | Pick the app with "Create & manage ads with Marketing API"; check it has ads_read, ads_management, business_management |
| "This request must be approved by another admin" | Meta's heightened-security rule for the business | Another full-access admin approves in their Facebook notifications; it cannot be turned off |
| "Sorry, this content isn't available" on business.facebook.com | Link missing `?business_id=` or signed in to the wrong profile | Add the business id; switch to the admin's profile |
| "Couldn't refresh from Meta (Too many requests)" | Meta's rate limit, often from many reloads in a few minutes | Wait a minute, then Sync now; avoid rapid reloads |
| Ad spend shows ₹0 with no error | The system user cannot see the ad account | Assign the ad account to the system user (Manage ad accounts), then regenerate the token |
| Leads look doubled | Summing several lead action types | Take the largest, never the sum |
| Spend for a day missing | Reading spend and conversions in one filtered call | Two calls (spend, conversions), merged by date and id |
| Numbers from other businesses appear | Shared ad account | Filter campaigns by name to this app's projects |
| "Connector Hub is not reachable: the action could not run" | A one-off failure of the status check | Press Check again; only act if it repeats |
| "no key" from **list Connector Hub connections** | That sub-account has no Connector Hub set up | Add the key in that sub-account's settings, or use the connector for the right sub-account |

## Platform and the app builder

| What you see | Cause | Fix |
|---|---|---|
| Tools that change the app are refused | No `note_request` call this round | Call `note_request` with the user's words first |
| Save refused | Someone else changed the app | Read the file again, redo the edit, save with the new version |
| `hand_over` refused | No `look_at_app` picture of the latest version yet, or design issues are still open | Look, fix the issues, look again |
| Publish says queries need approval | A new account-data query shape | Owner approves in the app builder, Publish, then publish again |
| Account-data card shows `NOT_APPROVED` | The live app runs a query that was not approved | Approve it in Publish; no Retry button for this code |
| Numbers differ from the platform's dashboard by a few hours | Browser filtering in UTC | Use the account's timezone and period presets |
| Download CSV does nothing | Sandboxed frame blocks downloads | Open via a new window with a data URL; offer Copy |
| A platform page renders white inside the app | Opened inside the sandboxed frame | Open in a new tab (`target="_blank"`) |
| Toasts never appear | No `<Toaster />` | Render it once in App |
| Tooltip crash | No `<TooltipProvider>` | Wrap the app once |

## Sharing and domains

| What you see | Cause | Fix |
|---|---|---|
| WhatsApp shows no title, description or thumbnail | Server sends empty OG tags; crawlers do not run JavaScript | Platform must fill OG tags server-side (`12-metadata-branding-sharing.md`) |
| Custom domain shows "403 Not Available" though Settings says Verified | Domain not routed to the app by the host | Check the domain is attached to this app and the CNAME target matches; ask the platform team |
| Old name still in the browser tab | App name in Settings not changed | Settings, General, Name |

## Data sources

| What you see | Cause | Fix |
|---|---|---|
| Zoom sessions stop appearing | Platform Zoom sync stopped | Reconnect Zoom in the sub-account's integrations, or upload the attendee report CSV |
| A connector named for one business shows another's data | Connector points to a different sub-account | Check `connect_url` in **integration status**; rename connectors |
| The same person appears several times in a members or students list | `owner` collections are scoped per browser session, so each new session inserted a new row | Upsert by a stable ref or email fingerprint, merge on read, then clean leftovers (`05-data-layer.md`, `11-dedup-and-data-quality.md`) |
| Staff cannot edit a course or lecture another admin created | Public rows can only be changed by the visitor who created them | Append a new event row and merge on load; do not patch the other visitor's document |

## Published apps, styling and home-screen apps

| What you see | Cause | Fix |
|---|---|---|
| The live app is raw unstyled text and icons | The utility CSS loaded from one public CDN and that request failed on the phone's network | Ship a `styleGuard` that checks computed styles, loads fallback hosts without a reload, and does one guarded reload if every host fails (`24-self-healing-runtime.md`) |
| "This app is not published right now" (HTTP 423) on a phone or an old tab | A new publish created a new internal id; this tab is still on the previous one | Detect 423 globally, show "App was just updated", and reload once with loop protection (`24-self-healing-runtime.md`) |
| A section spins or stays on a grey skeleton forever | The read failed and there is no error state or retry | After a short wait, show a friendly error and Try again; reads retry through the request gate (`08-ui-ux-design.md`, `24-self-healing-runtime.md`, `29-rate-limits-and-request-budget.md`) |
| "Too many requests. Wait a minute and try again." on a card, in the preview or on the live app | The app sent too many requests in a minute: a background job on page open, every list loaded at once, sections retrying on their own, or caches lost because storage is blocked in the preview | Route every call through the request gate, move bulk jobs to a button, load tabs on open, keep the last good data; then run the review in `30-pre-publish-performance-review.md` (`29-rate-limits-and-request-budget.md`) |
| "Install this app" covers a sign-up button or the bottom tab bar | A platform-injected install card sits at the bottom; on iPhone it is not a real install button | Hide it on sign-up, login, admin and embedded screens; lift it above tab bars elsewhere; tell people to use Share, then Add to Home Screen (`26-mobile-pwa-and-embedded.md`) |
| A signed-in member reopens the app and lands on the public website | The home URL always rendered the marketing site | Smart launch: splash, then the last portal screen or member Home (`23-smart-launch-and-screen-memory.md`) |
| The installed icon opens the platform's default host, not the custom domain | The web-app manifest start URL is not the custom domain | Report as a platform gap; app code cannot fix the manifest (`12-metadata-branding-sharing.md`, `26-mobile-pwa-and-embedded.md`) |
| A member is logged out only inside the phone app's iframe | iPhone iframes can drop the session | Use a top-level webview, not an iframe (`26-mobile-pwa-and-embedded.md`) |

## Dates, build check and speed

| What you see | Cause | Fix |
|---|---|---|
| Between midnight and 5:30 AM (India) the app shows yesterday's date, and a "next day" is the same day | `new Date().toISOString().slice(0, 10)` gives the UTC date, and `addDays` built on it shifts too | Build the date from local parts: `` `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}` `` and use it for today, adding days and month lists |
| Every save fails with "X is used but never defined" | The code and its import were saved in separate edits, and the build check runs on each save | Add the import in the same save as the code, or save the import first |
| "Use Table, not a raw table" on a file that has no table in its JSX | The build check also reads HTML inside template strings (for example a downloadable payslip) | Build such downloads with simple divs and flex rows |
| "A list item made in .map() has no key" on an array of icons | JSX elements placed in an array literal count as a list | Give each element a `key` |
| Every tab is slow and downloads the same data again | Each screen reads its own copy of the list | One shared request per list, cleared on writes (`13-sync-performance-caching.md`) |
| A WhatsApp workflow cannot be created | A `send_waba` step names a template that does not exist or is not approved yet | Submit the template first and turn the workflow on after approval (`22-messaging-campaigns-and-automations.md`) |
| A campaign shows "Waiting for approval" and nothing is sent | Bulk sends always wait for the owner in the approvals inbox | Tell the owner where to approve; never show "sent" before the platform says so |


---

<!-- file: docs/19-prompts.md -->
# 19. Prompts

Copy these into a chat in the project. Replace anything in `<angle brackets>`.

The first message to start a complete app is now the five-role prompt in `core/02-first-prompt-template.md` (plan, then build, test and publish). Use the shorter prompts below for later chats in an existing project, or when you only need a connector check.

## Starter prompt (first chat in a new project)

```
Read the playbook fully before doing anything, starting with its CORE page, and follow it as the way we work:
https://raw.githubusercontent.com/myappz-ai/micro-app-builder/dist/PLAYBOOK.md

Context:
- Sub-account: <sub-account id or name>
- App (if it exists): <app id or name>. If it does not exist yet, say so and wait for my brief.
- Team preview links on `<team-domain>`; user links on `<app-domain>` or our domain.

First task: run the connector check from docs/02-connectors.md (the app builder live status, Connector Hub
connections, one tiny read from each outside app the app uses, platform integrations, and which
sub-account each connector points to). Tell me in plain words what works and what needs fixing.
Then ask me what to build or change.
```

## One prompt: just describe the app

```
Build this app: <one paragraph, e.g. "a personal health tracker where everyone in my family tracks
their steps, connected to the Health app on their iPhones">.

Read the playbook first (https://raw.githubusercontent.com/myappz-ai/micro-app-builder/dist/PLAYBOOK.md),
starting with its CORE page. Build a complete app: app shell, dashboard, every screen for every role.
Follow doc 20: discover every source through the platform and the Connector Hub, classify each one,
show me the feature checklist, the screen list with navigation and the connection plan, connect what is needed
with sign-in links I open myself, use a device bridge for phone-only data, then build, verify
and hand over. Ask at most one question.
```

## Build a new app (step by step)

```
New app: <one-paragraph brief: who uses it, what they need to see or do>.
Follow docs/04-product-planning.md: explore the platform first, look at the real data, then show me
the plan and the feature checklist before building screens. Build backend first, then screens,
mobile and desktop from the start. Open on the login screen. Hand over when the checklist is done.
```

## Change something small

```
In <app>, change <exact thing> to <new thing>. One change only. Read the file first, keep everything
else as it is, show me the preview link. Do not publish.
```

## Add a data source

```
Add <source, e.g. Google Ads spend> to <page>. Check whether it is a platform module, sub-account data,
or a Connector Hub app. Look at a real answer first, then wire it with all four states and a
not-connected message. Tell me which approvals I need to give.
```

## Fix wrong numbers

```
<Card/number> on <page> shows <x> but <source> shows <y> for <period>. Audit before changing:
read the code that computes it, read the source directly for the same period in the account's
timezone, explain the difference, then fix it with the smallest change.
```

## Responsive and design pass

```
Do a design pass on <app>: look at every page on desktop and phone, list what fails the design
check in docs/08-ui-ux-design.md, fix them one by one, and show me before/after.
```

## Publish

```
Publish <app>. Show me the preview of what goes live first. Check that nobody has published a
newer version, then publish, and confirm the live link loads the new bundle.
```

## Member portal or home-screen app

```
This app is a public website plus a signed-in member area (and a home-screen / PWA app).
Follow PLAYBOOK.md docs 23 to 26: remember the last portal screen, never flash the marketing
site to a signed-in member, heal missing CSS and HTTP 423 after a publish, use platform
storage for uploads, and make phone sign-up, login and the homepage feel like a real app.
Publish when I ask, or when I have given standing approval to publish after you finish.
```

## Rename or rebrand

```
Rename <app> to <new name> everywhere: in-app name, logo letters, sign-in, preloader, the app builder
name and description. Keep the web address unless I say otherwise. Update the share image.
```

## Reconnect Meta (expired token)

```
The dashboard says Meta's login has expired. Follow docs/07-meta-token-runbook.md in my browser.
I will only sign in, click Generate and Copy, and paste into the box. Never ask me for the token.
```

## Handover to a new chat or account

```
Write a complete handover for <app> following templates/handover-template.md: ids and links,
connectors and their status, structure, data flow, rules, open items, key numbers for sanity
checks, and a starter prompt. No secrets.
```


---

<!-- file: docs/20-one-prompt-to-app.md -->
# 20. One prompt to a finished app

The goal: a person writes one paragraph ("I want a family step tracker connected to our iPhones' Health app") and the AI works out everything else itself: which data sources exist, which connectors are needed, how to connect them, what to build, and what each user must do once. The person only answers a question when a wrong guess would break the app, signs in where a provider asks, and approves.

**Wording rule:** the place where outside apps are connected is the **Connector Hub** (in the sub-account's settings). Users never see the name of the company behind it. Tool answers may mention that vendor name; never repeat it.

---

## The pipeline

```
1. Read the brief        people, data, actions, devices, privacy
2. Discover              platform actions, Connector Hub actions, connection status
3. Classify each source  connected / connectable / device-only / none
4. Plan                  feature checklist + screen list with nav (CORE section 2) + connection plan, shown before building
5. Connect               sign-in link per app, person signs in, status confirmed, one real read
6. Build                 backend first, then the app shell and every screen (CORE, docs 03 to 15)
7. Verify                every journey, every device, numbers against the source
8. Hand over             what works, setup each user does once, approvals, gaps
```

### 1. Read the brief

Write down, from the brief alone:

| Question | Family step tracker example |
|---|---|
| Who uses it, and do they sign in? | Every family member, each with their own login |
| What data comes in, from where? | Daily steps, from each person's iPhone Health app |
| What do people do in the app? | See their own steps, the family's totals, a weekly leaderboard, goals |
| On which devices? | iPhones mostly, sometimes a laptop |
| What is private? | Health data: each person's detail is theirs; only agreed totals are shared |
| What must happen automatically? | Steps arrive daily without anyone typing them |

### 2. Discover through connectors

Run all of these before deciding anything:

1. **Platform:** `search_actions` with plain words for each job ("send a reminder", "create a group", "payment link").
2. **Connector Hub, by need:** `run_action` with `apps_search_actions` with plain words for each outside data source ("read daily step count", "list workouts", "sleep score"). The answer lists actions of connected **and not-connected** apps, so it shows what is possible, not only what is on now.
3. **Connector Hub, by name:** `run_action` with `apps_search_actions` with `app` set to likely providers (for health: fitbit, oura, garmin, withings, whoop, strava, google_fit). "No matching actions" means that provider is not in the hub.
4. **Status:** **connection status** lists every connection of the account (platform integrations and Connector Hub) as connected, needs attention or not connected, each with a `connect_url`.
5. **Sub-account data:** `list_data` if the brief touches business data already in the platform.

Never decide a source "can't be done" before these searches.

### 3. Classify each source

| Class | Meaning | What to do |
|---|---|---|
| **A. Connected** | Action exists and the app is connected | Prove it with one tiny read, then build |
| **B. Connectable** | Action exists, app not connected yet | Connect it (step 5). Build with it anyway; until connected the app shows the not-connected text |
| **C. Platform integration** | Meta pages, WhatsApp Business, SMTP, Zoom, Slack, payment gateways, Google Calendar | a **connect link** or **start a connection** gives the connect page |
| **D. Device-only** | The data lives only on a phone with no online API (Apple Health, Android Health Connect, phone contacts, local files) | Use a **device bridge** (below) |
| **E. Nothing exists** | No action, no API, no device route | Manual entry or CSV upload in the app, named as a gap |

### 4. Plan, and show it before building

Two tables, in plain words, in one message:

- **Feature checklist** (`templates/feature-checklist.md`).
- **Connection plan:** each source, its class, how it connects, who must do what, once.

Ask at most one question, and only if the answer changes the build. Otherwise state the assumptions and continue.

### 5. Connect

For each source of class B or C:

1. **start a connection** (for one app) **without** confirm: a preview of what will happen. Show it.
2. On the person's yes: confirm it. Connector Hub apps return a **sign-in link** (the provider's page, then back); platform integrations return a **settings page** link.
3. Give the person the link. **They** sign in on the provider's page. Never ask for a password, code or token in chat.
4. **connection status** (for that app) until it shows connected.
5. One tiny real read (a **Connector Hub read**) to prove it.
6. Note it in the hand-over: which account was connected, by whom.

Inside the app itself there is **never** a connect button or link of your own. When something is not connected, the app shows the kit's not-connected text (not-connected message), which tells people to ask the owner. Connecting is the owner's job, done through the steps above or in the sub-account's Connector Hub settings.

### 6 to 8. Build, verify, hand over

Exactly as docs 03 to 15. The hand-over adds a **"Setup each person does once"** section when a device bridge is used.

---

## Device bridges: getting phone-only data in

Some data never leaves the phone unless the phone sends it. The app can receive it in three ways, from most to least automatic:

| Bridge | How | Good for |
|---|---|---|
| **Phone automation opens the app with the data** | An iOS Shortcut (or Android automation app) reads the value, then opens the app's link with the value in it. The signed-in app saves it. | Daily numbers: steps, sleep hours, weight |
| **Export and upload** | The person exports a file (Apple Health export, CSV) and uploads it in the app; the app parses it | History, one-time imports |
| **Manual entry** | A quick "Add today" form, one tap per value | Fallback, people without the automation |

### Worked example: family step tracker on iPhone

**Why a bridge:** Apple Health (HealthKit) data stays on the iPhone. There is no web API and no Connector Hub app for it, so no server can read it. The iPhone itself must send it. (Checked 25 Nov 2026: the Connector Hub had no Apple Health, Fitbit, Oura, Garmin, Withings, Whoop, Strava or Google Fit actions for this account. Search again before each build; the catalogue grows.)

**The app**

- Sign-in: every family member has their own login (WhatsApp code or email). Opens on the login screen.
- Collections:
  - `steps_daily` (**owner**): one row per person per day `{ date, steps, source, synced_at }`. Each person sees only their own detail.
  - `families` (**public**): `{ name, invite_code, members: [{ user_id, display_name }] }`.
  - `family_totals` (**public**): one row per person per day with only the shared number `{ family_id, user_id, display_name, date, steps }`, written by the app when a person syncs, and only if they turned "share my steps with family" on.
- Screens: Today (my steps, goal ring), Week (my chart), Family (leaderboard and totals, this week), Settings (goal, share toggle, family invite code, "Set up iPhone sync").
- **No duplicates:** a sync for a date that already has a row **updates** that row (upsert by person and date), never adds a second one. Steps for a day only go up during the day; keep the larger value if two syncs disagree.

**The iPhone Shortcut (each person, once)**

1. Shortcuts app, new shortcut "Sync steps to <app name>".
2. Action **Find Health Samples**: type Steps, start date is today.
3. Action **Calculate Statistics**: Sum of the Health Samples.
4. Action **Open URLs**: `<live app link>#/sync?steps=<Statistics>&date=<Current Date, format yyyy-MM-dd>`.
5. Automation tab, **Personal Automation**, Time of Day 9:00 PM daily, run the shortcut, **Run Immediately**.
6. Run it once by hand; the app shows "Synced today, 9:00 PM, 8,412 steps".

The app's Settings page shows these steps with the person's own link filled in, so nobody types a URL.

**In the app code**

- On load, after sign-in, read `#/sync?steps=&date=` from the hash, validate (whole number 0 to 100,000, a real date not in the future), upsert the row, write the family total if sharing is on, show a toast, then clear the hash so a reload does not save again.
- If the person is signed out when the shortcut opens the link, keep the values, show the sign-in screen, save right after sign-in.

**Test before rolling out:** confirm on one iPhone that the hash reaches the app on the live link and that the session survives in Safari. Note the result in the hand-over.

**Honest limits to tell the family**

- Data arrives once a day (or whenever the shortcut runs), not live.
- iPhone only; Android needs Health Connect with an automation app, or manual entry.
- **Privacy:** app collections have three access levels (owner, public, private). There is no "family-only" level yet, so anything in a public collection can be read by any signed-in user of the app. Keep detail in owner collections, share only agreed totals, and run **one app per family** if families must not see each other. A family-scoped access level is a platform gap to raise.
- Health data is sensitive: ask before sharing anything, let people delete their data, never send it to other apps.

---

## The same pipeline, other briefs

| Brief | Sources found through connectors | Class | Bridge or gap |
|---|---|---|---|
| "Team inbox for client emails with a weekly digest" | Gmail (Connector Hub), platform contacts | A or B | None |
| "Post our blog to LinkedIn and Instagram" | LinkedIn, Instagram (Connector Hub) | A or B | Posting is a change: owner approves each action |
| "Book site visits with WhatsApp reminders" | Calendar booking, WhatsApp template (platform) | Platform | Template approval by Meta |
| "Track our Stripe revenue against ad spend" | Stripe, Meta Ads (Connector Hub) | A or B | Currencies shown separately |
| "Kids' screen time across our phones" | None (phone-only) | D | Device bridge, or a gap |

---

## The one-prompt starter (paste with any brief)

```
Build this app: <one paragraph brief>.

Work from PLAYBOOK.md, doc 20 "One prompt to a finished app":
read the brief, discover every source through the platform and the Connector Hub (search by need
and by provider name, check connection status), classify each source, then show me the feature
checklist and the connection plan in one message. Connect what is needed with sign-in links I
open myself (never ask me for passwords, codes or tokens). Use a device bridge for phone-only
data. Then build, verify on phone and desktop, and hand over with the setup each user does once.
Ask me at most one question, only if a wrong guess would break the app.
```


---

<!-- file: docs/21-integration-routes.md -->
# 21. Integration routes: Connector Hub, direct API, MCP

Every outside app an app talks to (ads, CRM, email, chat, payments, files, wearables) goes through one of three routes. **The Connector Hub is the default.** The other two exist for what the hub cannot do.

## The three routes

| Route | What it is | Who signs in | Where the credential lives | Use when |
|---|---|---|---|---|
| **1. Connector Hub** (default) | The sub-account's hub holds one connection per outside app; apps call it for reads and changes | The owner, once, on the provider's own page (redirect and back) | Inside the hub, never visible to the app, the AI or chat | The provider is in the hub's catalogue |
| **2. Direct API** | The app (on the server side) calls the provider's API itself | The owner, through the provider's OAuth page, or by creating a key | A **server-side secret**, never in browser code | The provider is not in the hub, or the hub lacks an endpoint you need |
| **3. MCP server** | An AI-side connector to the provider (official MCP if one exists) | The person using the AI, in their AI account | In the AI account's connector settings | The **AI** needs the provider while building: reading docs, testing a call, checking an account, diagnosing |

Route 3 is for building, not for the running app. A live app never depends on someone's AI session.

## Route 1: Connector Hub, the redirect flow

```
Owner asks to connect  →  start a connection (preview, then confirm)
        →  the hub returns a sign-in link for the provider
        →  owner opens it, signs in ON THE PROVIDER'S PAGE, grants access
        →  provider redirects back to the hub; the hub stores the connection
        →  connection status shows "connected"
        →  one tiny real read proves it
```

Rules:

- **Redirect, never collect.** People sign in on the provider's page. Nobody types a password, code or key into chat, the app, or a form you built.
- **Apps never show their own connect button or link.** When a hub app is not connected, the app shows a calm "not connected" message telling people to ask the owner. Connecting is the owner's job, in the sub-account settings or through the flow above.
- **Build with the hub action even before it is connected.** Search the hub's catalogue for the exact action and its fields, write the call, and let the not-connected message show until the owner connects.
- **Reads run directly; changes need approval.** The owner approves each change action by name (send, post, update). Approving one never allows another. Apps never delete in outside apps.
- **One default per provider.** Several connections of one provider: the newest is the default; old ones are removed by the owner.
- **Rate limits are real.** Page results (20 rows or fewer), cache, never loop.

## Route 2: Direct API

Use only when the hub cannot do the job. Checklist:

1. **Search the hub first** (by need and by provider name). Note in the plan why the hub is not enough.
2. **Prefer OAuth** with the provider's own consent page (same redirect pattern as the hub). Use an API key only when the provider offers nothing else.
3. **Credentials as server-side secrets**, added by the owner. Browser code never sees them. If your platform has no server-side code for apps yet, this route is a **platform gap**: say so and use route 1 or a device bridge instead.
4. **Least privilege:** request only the scopes the features need (read-only when possible).
5. **Token refresh:** store refresh tokens server-side; handle expiry with a clear "reconnect" message for the owner.
6. **Webhooks in, not polling:** when the provider can push events, receive them on a server endpoint and verify the signature.
7. **Same rules as the hub** for paging, rate limits, no deletes, approvals for changes, and the not-connected state.

## Route 3: MCP for the AI

- Add the provider's **official MCP server** (or a trusted one) to the AI account when building needs it: reading API docs, testing a query, listing accounts, checking a webhook.
- Sign in through the MCP's own flow. Never paste keys into chat.
- Anything the AI learns there becomes code that uses route 1 or 2. The live app never calls the AI's MCP.

## Choosing a route

| Question | Answer → route |
|---|---|
| Is the provider in the Connector Hub with the action you need? | Yes → **1** |
| Not in the hub, has OAuth or keys, and your platform runs server-side code for apps? | Yes → **2** |
| Not in the hub and no server-side code? | **Platform gap**; offer upload, manual entry or a device bridge |
| Data only on a phone (Apple Health, Health Connect, phone contacts)? | **Device bridge** (`20-one-prompt-to-app.md`) |
| The AI needs it only while building? | **3** |

## Integration plan table (put it in every plan)

| Provider | Data or action | Route | Connected? | Who connects, how | Approvals | Fallback if missing |
|---|---|---|---|---|---|---|
| Meta Ads | Spend, leads, creatives | 1 | Yes | Owner, hub sign-in | None (reads) | Not-connected message |
| Slack | Post daily summary | 1 | Yes | Owner, hub sign-in | "Send message" approved | Copy text instead |
| Apple Health | Daily steps | Device bridge | n/a | Each person, iPhone Shortcut once | None | Manual entry |


---

<!-- file: docs/22-messaging-campaigns-and-automations.md -->
# 22. WhatsApp campaigns and automations

Goal: the owner sends one WhatsApp message to a whole group (a campaign) and sets up messages that go out by themselves when something happens (an automation), all from inside the app, using the official WhatsApp number of the sub-account.

This doc comes from a live gym app that needed renewal reminders, trial follow-ups, win-back offers and festival campaigns.

## What must exist first

| Need | Why | How to check |
|---|---|---|
| The sub-account's official WhatsApp number is connected | Campaigns and automations send from it | **connection status** for WhatsApp Business. If it is not connected, the app shows the platform's words and a **start connection** link the owner opens |
| WhatsApp credits in the wallet | Every message is charged | **wallet status**; recharge through the wallet link the platform returns |
| Approved message templates | Meta only lets a business start a conversation with an approved template | **list templates**; only status `APPROVED` can be used |

Build the screens anyway and keep the Send and Turn on buttons disabled, with a line that says what is missing. Never show "sent" before the platform says so.

## Templates

- Ship a small **template pack** written for the business (welcome a new lead, follow up a trial, welcome a member, renewal reminder, win-back, class reminder). One button submits the missing ones with **create template** (`submit: true`); Meta usually decides in minutes.
- Use `{{1}}`, `{{2}}` for parts that change per person. `{{1}}` is the first name. Every variable needs an example value, or the submit is refused.
- Category: `UTILITY` for reminders and updates, `MARKETING` for offers. Picking the wrong one gets the template rejected or charged differently.
- Show each template's status (pending, approved, rejected with Meta's reason). A custom template form lets the owner add their own.

## Bulk campaigns: the order that works

1. **Audience from the app's own data.** Build segments the business thinks in: all active members, ending in 7 or 30 days, expired in the last 90 days, active but no visit in 14 days, by plan, by center, open leads, lost leads, everyone. Count the people skipped because they have no mobile number, and say so.
2. **Normalise and dedupe phones** to E.164 (for India: 10 digits become `+91` plus the number). One person once, even if they are both a lead and a member.
3. **create a contact group from people** with that list. It returns the group id.
4. **create a bulk campaign draft** with channel `waba`, the group id, the approved template id and the variable map (for example `{"1": "field:first_name", "2": "fixed:31 Dec"}`).
5. **schedule the bulk campaign** (now, or a date and time in the sub-account's timezone).
6. The send waits for the owner's approval in the platform's approvals inbox. The app shows "Waiting for approval", never "sent".

Show a WhatsApp-style preview with the variables filled in before the owner presses Send, and the cost line ("charged per message from your WhatsApp credits").

After sending: list campaigns with sent, delivered, read, replied and failed counts (**list bulk campaigns**, **bulk campaign stats**), and let the owner open one campaign to see each recipient and any failure reason.

## Automations: tag people, let workflows react

Workflows that start on **a contact gets a tag** are the simplest reliable trigger. The app's job is to put the right tag on the right person at the right moment.

| Moment in the app | Tag (example) | Workflow it starts |
|---|---|---|
| A lead is added at the front desk or on the public page | `lead` | Welcome on WhatsApp, then a call task for the sales desk |
| A trial is booked | `trial` | One day later: follow-up message and a task |
| Someone becomes a member (paid or added by staff) | `member` | Welcome, then a staff alert after 7 days to check in |
| A plan has 7 days left | `renewal-due` | Reminder, wait 3 days, reminder again (allow re-entry with a cooldown) |
| A plan expired | `expired` | Wait 7 days, come-back offer, call task (allow re-entry) |

Rules:

- **Sync into the CRM without blocking the screen.** After a save, **create contact** (the platform matches by phone or email, so it never duplicates) then **add tag**. Run it in the background, never fail the save because the sync failed, and store the returned contact id on the app's row.
- **Prefix tags with the app's short name** so they never collide with tags the business already uses.
- **Ready recipes, one button each.** **create workflow** with trigger `contact_tagged`, the tag, steps (`send_waba`, `delay_duration`, `create_task`, `internal_notification`, `add_tag`), `publish: true` and the sub-account's timezone. A recipe whose WhatsApp template is not approved yet stays disabled and says which template it is waiting for. A `send_waba` step with a missing template fails at creation.
- **A simple builder** for the owner's own workflows: pick the starting tag, add steps top to bottom.
- **Show activity**: recent workflow runs with their status and error, and a pause / turn on switch per workflow (**update workflow status**).
- **Time-based tags need a daily push.** "7 days left" and "expired" are not events. Until the app can run on a schedule, give the owner a "Sync people" screen with one button per group (renewal-due, expired) and ask them to press it once each morning. Say this plainly in the hand-over.
- Never use the unofficial linked-phone text action from an app. It can get the business number banned.

## See also

- Platform actions and approvals: `05-data-layer.md`, `15-verify-and-publish.md`
- Money, staff and HR: `27-money-staff-and-hr.md`
- Case study: `28-case-study-gym-hub.md`


---

<!-- file: docs/23-smart-launch-and-screen-memory.md -->
# 23. Smart launch and screen memory

A public website plus a signed-in member area is not the same as an internal dashboard. Visitors should see the marketing site. Members who open the app, or the home URL, should land back where they left off, not on the public homepage.

This lesson comes from a live member portal (courses, community and a home-screen app): people who were mid-lesson were sent back to the public website every time they reopened the app.

## The rules

| Who opens the home URL (`/`) or the installed app | What they see |
|---|---|
| Signed out | The public website |
| Signed in, with a saved portal screen | A short branded splash while sign-in is checked (never a flash of the marketing site), then that exact screen (path and query) |
| Signed in, no saved screen yet | The same splash, then the member Home (for example `/app`) |
| Signed in, but they asked to view the website (`/?site=1` or `/?public=1`) | The public website, and stay there for this tab |
| Signed out, opening a member route (`/app...`) | Redirect to sign-in |

Deep links that must work for anyone (for example a certificate or invite link with its own query) are exempt: do not redirect those away.

## What to remember

- Save the last visited **portal** route in `localStorage`, tagged with the member's id, so another person on the same browser never inherits it.
- Save path and query together. Drop flags that only exist for launch itself (`app`, `embed`, `site`, `public`).
- Save only real member screens (Home, a course, a lesson, community, profile). Ignore sign-in, sign-up, admin and anything that is not a real screen.
- Wrap every read and write in try/catch: storage may be blocked (`09-responsive-and-accessibility.md`).

## When to clear or fall back

- **Sign out** clears the saved route at once and sends the person to the public website. Set the "view the website" flag for this tab so they are not bounced back in.
- If the saved lesson or page no longer exists, fall back cleanly to member Home. Do not leave them on a broken screen.
- If the saved route is invalid or belongs to a different member, ignore it and open member Home.

## The way out: view the website while signed in

A signed-in member may still want to read the public site (a "View website" or "Back to the site" link). Opening `/?site=1` or `/?public=1` must:

1. Show the public website, not bounce them into the portal.
2. Remember that choice for this tab (`sessionStorage`), so logo and menu links on the website do not send them back.
3. End when they open a member route. Sign out already wants the website.

## The splash

While `app.auth.user()` is still resolving, a signed-in launch of `/` must not paint the marketing homepage even for a frame. Show a small branded splash (`role="status"`) and only then route. A flash of the public site feels like a bug and looks unprofessional in a home-screen app.

## Skip the wait for a known person

Checking the session takes a network round trip. For a person who was signed in last time, do not wait for it:

- After every successful check, save a small copy of the signed-in person (id, name, email, role) in `localStorage`.
- On launch, if that copy exists, render their area at once (and start loading that area's code), then check the session in the background.
- If the check says the session ended, switch to sign-in. If the check fails because of the network, keep the person where they are.
- Sign out removes the copy together with the saved screen and any cached data.

This works for internal tools too: an owner who opens the dashboard every morning sees it immediately.

## Screens without routes

Many apps switch screens with tabs inside one page rather than URLs. Apply the same memory: save the last tab per person (tagged with their id), restore it on launch only if that tab is still allowed for their role, and fall back to their default screen.

## Internal tools are different

A closed dashboard with no public marketing site still follows `10-auth-and-access.md`: open on the login screen, and go straight in if the person is already signed in. Do not invent a public homepage for an internal tool.

## See also

- Sign-in and access: `10-auth-and-access.md`
- Mobile, PWA and embedded apps: `26-mobile-pwa-and-embedded.md`
- Storage may be off: `09-responsive-and-accessibility.md`


---

<!-- file: docs/24-self-healing-runtime.md -->
# 24. Self-healing runtime

Published apps have to recover on their own. Two platform behaviours will otherwise leave a person staring at a broken screen: styling that loads from a single outside host, and a new publish that invalidates every tab still open on the previous publish.

## Self-healing styling (`styleGuard`)

The platform often loads the app's utility CSS (for example the Tailwind runtime) from one public CDN. If a phone's network or ISP drops that single request, the app renders as raw unstyled text and icons.

Ship a small `styleGuard` that runs on boot, when the tab becomes visible again, and when the network comes back:

1. **Verify styles actually applied.** Add a temporary element with a class that must change a computed style (for example a `hidden` class should become `display: none`) and read `getComputedStyle`. If the expected style is missing, the CSS never loaded.
2. **Load the same script from fallback hosts** without a full reload. Try other public mirrors of the same library, then the original host again.
3. **If every host fails**, do **one** reload, with a time guard (for example ten minutes) so a persistent outage cannot loop.
4. Never wait for the person to refresh. The guard should heal the page in place when it can.

Confirm the exact CDN list in your platform add-on. Do not hard-code a private host.

## Stale-publish auto-reload (HTTP 423)

Every publish creates a new internal publish id. A tab, phone browser or installed app left open from the previous publish will start getting HTTP 423, often shown as "This app is not published right now." The app is published; that tab is just stale.

Handle this globally, not page by page:

1. Detect HTTP 423 and the stale-publish error text on data calls and navigations.
2. Show a brief "App was just updated" notice.
3. Trigger **one** reload so the tab picks up the new publish.
4. Guard against loops: if you already reloaded for this reason recently, stop and show a calm message with a manual Try again, rather than reloading forever.

After you publish, tell the owner they may need to close and reopen a phone app once if an old tab was already showing the error.

## Resilient loading in every section

This sits on top of the four states in `08-ui-ux-design.md`:

- Do not leave a grey skeleton up forever. After a short wait, show a friendly error and a **Try again** button.
- Retry failed reads through the app's one request gate (`templates/request-gate.ts`): at most 2 automatic retries with backoff and jitter, only for errors that can fix themselves (network, server errors, "Too many requests"). On "Too many requests" the whole app pauses for the time the platform asks (`Retry-After`), so sections never retry on their own timers. Writes never retry. See `29-rate-limits-and-request-budget.md`.
- Keep the last good content on screen when you have it, with a small "Could not refresh" note.
- Empty states in plain words, with the next step.
- Never invent a success state over a failed read.

## See also

- Four states: `08-ui-ux-design.md`
- Verify and publish: `15-verify-and-publish.md`
- Troubleshooting: `17-troubleshooting.md`


---

<!-- file: docs/25-file-uploads.md -->
# 25. File uploads

Use **platform storage** (the account's file library) for files people must stream or open later. Use a chunked app-data fallback only for types or sizes the storage API refuses. This lesson comes from a live member portal that needed course videos, images, PDFs and audio, and already stored certificates in platform storage.

## Route 1: platform storage (preferred)

Typical limits (confirm the live limits in your platform add-on):

| Kind | Typical types | Typical limit |
|---|---|---|
| Documents and images | `pdf`, `png`, `jpg`, `jpeg`, `webp` | about 25 MB |
| Video | `mp4`, `mov` | about 100 MB |

The pipeline:

1. Ask the platform for an **upload URL** (and any required headers).
2. **PUT** the file to that URL, with a progress bar (XHR `upload.onprogress` reports progress more reliably than `fetch`).
3. **Create the file record** and keep the permanent public or signed CDN URL, and the file id, on your row.
4. File it in a folder if the platform has folders (one root for the feature, a subfolder per course or programme).
5. Handle `pending_approval`, `refused` and `needs_choice` like any other platform action (`05-data-layer.md`).

Visitors often cannot write to platform storage. Admin-only uploads are fine. If members must upload, confirm that their role is allowed, or have a staff job copy files across.

For long videos, prefer a YouTube, Vimeo or Loom link instead of a large upload.

## Route 2: chunked app-data fallback

Use this only when storage refuses the type (for example `mp3`, `m4a`, `wav`, `webm`, `gif`, `zip`) and the file is small enough.

- Cap the file (a practical cap is about 8 MB).
- Cut it into pieces small enough for an app-data row after base64 encoding (about 60 KB pieces is a safe default when rows are limited to around 100 KB).
- Store the pieces in a `public` collection, and keep the piece ids on the parent row.
- On the reader's device, join the pieces in order and play or download the file.
- Show progress, and clear size and type errors before the upload starts.

This is a workaround. Prefer platform storage, or a link, whenever you can.

## The upload dialog

- An accept filter for each type, so the picker does not offer the wrong files.
- A plain-words size and type note next to the control.
- Validate before upload: empty file, wrong extension, over the limit.
- A progress bar and a busy state; one click, one upload.
- On failure, keep the form filled and say what to do (compress, try another type, or paste a link).

Do not invent a file bucket of your own when the platform already has storage.

## See also

- CSV import and export: `14-imports-exports.md`
- Platform actions: `05-data-layer.md`


---

<!-- file: docs/26-mobile-pwa-and-embedded.md -->
# 26. Mobile, PWA and embedded apps

A member app that people save to their phone has to feel like a real app, not a website squeezed into a narrow column. This covers sign-up and login on a phone, the public homepage, the install prompt, and opening inside a phone webview or iframe.

## Mobile sign-up and login

The kit's split sign-in (brand panel on desktop, compact bar on phones) is a starting point, not the finish line. On a phone:

- A branded hero or banner at the top, with calm motion (respect `prefers-reduced-motion`). One logo, not two.
- Sign-up is three fields: **Full name, Email, Password**. Keep phone or WhatsApp optional, or collect it later inside the portal. A field that is optional in the backend must not look required.
- Put the error **above the main button**, on screen, never only at the top of a long form the person has scrolled past.
- Do not show a red "Weak" password badge before they have typed.
- After a successful sign-up, land them in the core experience (for example lesson 1 or member Home), not back on the marketing site.
- Sign-in and sign-up should match. If both email and WhatsApp are on, use clear tabs or equal choices, not a hidden "use email instead" link.
- Inline errors in the platform's own words. Busy state on the button. `autocomplete` attributes as in `10-auth-and-access.md`.

## Public homepage calls to action

If the aim is more sign-ups, the main button should be the lowest-friction free entry (for example "Start free ..." or "Sign up, access free courses"), not only "Enquire" or "Contact us". On phones:

- Keep **Log in** and **Sign up** visible in the header, not buried in a menu.
- If there is a sticky bottom bar, give it the same primary sign-up action.
- "Enquire" or "Talk to us" can sit as a secondary button.

## Embedded and home-screen mode

Detect when the app is running inside a phone webview, an iframe, or with `?app=1` (or `?embed=1`). Remember it for the tab in `sessionStorage`. Cross-origin parents throw when you read `window.top`: treat that as embedded too.

In embedded mode, hide:

- "Back to the website" and "View website" links
- "Save to phone" and install prompts

Prefer a **top-level webview** in a native wrapper, not an iframe. An iframe on iPhone can drop the session and log members out.

## The platform install toast

Published pages may inject a fixed "Install this app" card. On iPhone Safari that card is not a real install button: Apple only allows **Share**, then **Add to Home Screen**. The card also covers bottom buttons and tab bars.

Workaround the app can ship today:

- Hide the card with CSS on `/signup`, `/login`, admin screens and in embedded mode, so it never covers a form button.
- On other screens, if you cannot hide it, lift it above the bottom tab bar and enlarge its close control to 44 px. A helper that watches the card's markup is a last resort; it will break if the markup changes.
- Set `apple-touch-icon` and a real document title on **every** route, so Add to Home Screen saves the right name and icon.

Platform gaps to report, not to invent in the app:

- No official switch to turn the install card off or move it per page.
- The web-app manifest's start URL may still point at the platform's default host instead of the custom domain. If it does, opening the installed icon can land on the wrong site. The owner cannot fix that in app code.

## Keep member screens clean

- Hide filter bars when there are only a few items (for example three or fewer).
- Use a compact composer ("Share something...") that expands on tap, not a large empty box.
- One crisp page title. Deep screens get a header back chevron, not a second logo.
- Bottom-tab labels must be readable and not covered by the install card or the home indicator. Use `env(safe-area-inset-bottom)` and `dvh`.
- Touch targets 44 px (`09-responsive-and-accessibility.md`).

## See also

- Smart launch: `23-smart-launch-and-screen-memory.md`
- Responsive rules: `09-responsive-and-accessibility.md`
- Sign-in: `10-auth-and-access.md`
- Branding and icons: `12-metadata-branding-sharing.md`


---

<!-- file: docs/27-money-staff-and-hr.md -->
# 27. Money, staff and HR inside an app

Goal: take payments in the app, give staff their own limited view, and run day-to-day HR (attendance, leave, payroll) when the platform's HR modules are not open to apps.

These lessons come from a live gym app with an owner, front-desk staff, trainers and members.

## Taking payments with orders

1. Sell **Finance products** of the sub-account (read their ids, names and prices; never invent a price). If a plan has no product yet, the owner creates one from the app's Plans screen with **create product**, and the app stores the product id on the plan.
2. Save the app's own **order** first (`orders` collection: who, which plan, product id, `status: "unpaid"`).
3. Call **pay** with the product line(s), the customer's name, email and phone, and a link to that order row. The platform prices every line on the server: never pass an amount, never add tax or fees in the app.
4. Handle every answer: `paid` (start the membership), `cancelled` ("Payment not completed" and Pay again), `failed` (show the platform's words), `open_tab` (a link button that opens in a new tab), `pending` ("Waiting for payment", then read the status again).
5. **Paid comes only from the platform.** It writes the payment result onto the order row, even if the buyer closed the app before the end. Show "Paid" from that field, never from a field the app sets, and never give staff a "Mark paid" button for online payments. Cash and UPI at the desk are recorded separately and labelled as such.
6. Disable the Pay button while it runs. Signed-out buyers need the owner to allow "Start a checkout" in the app's permissions: say so in the hand-over.

## Owner, staff and member: three different apps in one

- One sign-in, three layouts. **Owner/admin** sees everything. **Staff** see a short list of screens they need (front desk, classes, members, meal plans, community) and never money, plans, reports, campaigns or WhatsApp settings. **Members** see only their own data.
- Build the staff navigation by **filtering the owner's list with an allow-list**, so a new owner screen is hidden from staff by default.
- Roles come from the app's Users screen (`admin`, `staff`). Tell the owner to set them there; never hard-code a login.
- The screens are only a view. Data in `public` collections can be read by any signed-in user of the app through the API, so say plainly which data is not confidential (`05-data-layer.md`, `16-security-and-rules.md`).

## Staff self-service: match by email

- The owner adds each staff member with their **login email**. When a staff user signs in, the app finds their staff row by that email (lower-cased, trimmed).
- If there is no match, show one friendly line: "Ask the owner to add you in Staff with this email", with the email they are signed in with. Never create a staff row automatically.
- Self-service screen ("My HR"): clock in and out, this month's attendance, leave balance, apply for or cancel leave, and their own payslips once paid. Staff never see anyone else's rows on screen.

## HR when the HR modules are closed to apps

HR, payroll and hiring modules are not available to apps. Keep a small HR system in app data instead, and say so in the hand-over.

| Collection | One row is | Notes |
|---|---|---|
| staff (or employees) | a person | role, center, shift, employee code, monthly salary, joining date, emergency contact |
| attendance | one person on one day | Present, Half day, Absent, Week off; clock-in and clock-out times; late flag |
| leaves | one request | type (Casual, Sick, Earned, Unpaid), from, to, days, half day, status (Pending, Approved, Rejected, Cancelled), who decided |
| payslips | one person for one month | working days, loss-of-pay days, base, allowances, bonus, deductions, net, Draft or Paid, paid on, paid by |
| HR policy | one row | leave per year, working days per month, weekly off, late grace minutes, professional tax amount and threshold |

Rules that kept the numbers right:

- **Per-day pay = monthly salary / working days in the policy.** Loss of pay: absent = 1 day, half day = 0.5, unpaid leave = its days. Days nobody marked are paid. Write the formula under the payroll table.
- **Approved leave covers attendance.** A day inside approved leave shows as leave, never absent.
- **Paid payslips are locked.** Recalculate drafts as often as needed; once marked paid (with how it was paid), never change it.
- **Late = after shift start plus the grace minutes**, decided at clock-in.
- **Statutory deductions start switched off.** Professional tax differs by state and changes; leave it at 0 until the owner sets their state's amount with their accountant. PF and ESI are not calculated: offer "Other deductions" instead. Never invent a slab.
- Exports: a monthly attendance sheet and a payroll sheet as CSV, and each payslip as a downloadable file.

## QR check-in

- Each member gets a short code derived from their id (for example the last 6 characters, upper-cased, with a prefix). Show it as a QR image and as text in the member's profile.
- The front desk scans with the browser's barcode reader (`BarcodeDetector`) and the camera. Where that is not available, typing the code works the same way.
- Check-in records who, which center, date, time and which staff member recorded it, and refuses an expired or paused membership with a clear reason.
- A QR image service must be a public one that `check_url` passes.

## See also

- Data sources and access: `05-data-layer.md`
- Sign-in and roles: `10-auth-and-access.md`
- WhatsApp and automations: `22-messaging-campaigns-and-automations.md`
- Case study: `28-case-study-gym-hub.md`


---

<!-- file: docs/28-case-study-gym-hub.md -->
# 28. Case study: Gym Hub, built in rounds

Gym Hub is a live app for a gym with two centers in one city, monthly and yearly memberships, group and online classes, personal training, a member community, front-desk staff and trainers. Names and numbers are generalised; the lessons are real. Where `18-case-study-ads-hub.md` shows one app planned up front, this one shows an app grown **one round at a time** from short requests, the way most owners actually work.

## How the owner worked

1. **"List my apps first, then show me a plan."** The AI listed the existing apps (so nothing was rebuilt by mistake), then showed a short plan before building.
2. **Standing approval.** The owner said "take the best call, act as CTO". From then on the AI decided like a product lead, stated its assumptions, and only stopped for money, messages or anything that cannot be undone.
3. **A reference screenshot for the look.** The owner shared a UI kit image; the AI rebuilt the theme tokens (colours, radius, soft shadows, type) once in the theme file, so every screen changed together.
4. **One feature area per round.** Each request became one round: note the ask, read the files, small edits, build check, pictures on desktop and phone at the end, hand-over.
5. **Hand-overs in plain words.** What works, which data it uses, what the owner must do (connect, approve, set roles), what is still open.
6. **The playbook applied to the app itself.** In a late round the owner pointed the AI at this playbook; the AI checked the app against it and fixed the gaps.

## The rounds

| Round | Ask (in the owner's words, shortened) | What was built | Lesson |
|---|---|---|---|
| 1 | Monthly and yearly plans, owner sees all members, member logs workouts, meal plans, community | Owner dashboard, members, subscriptions, meal plans, community feed, member app | Real data only; demo data behind a button, never shown as real |
| 2 | Make it look exactly like this UI kit | Theme tokens rebuilt; one display style for headings; soft cards | Restyle by tokens, not by retyping every screen |
| 3 | Full gym app: centers, classes online and offline, memberships, community | Centers, trainers, class schedule with booking, waitlist and cancel cut-off, pauses, leads pipeline | Booking rules written down as constants (advance limit, cancel window) |
| 4 | Payments, WhatsApp reminders, own WhatsApp number, QR check-in, transfers, reports, staff workload | Online pay with orders, WhatsApp connection and wallet, QR check-in, transfer to another member or center, reports, trainer workload | `27-money-staff-and-hr.md` |
| 5 | Bulk WhatsApp campaigns and workflows | Campaigns with segments, template pack, automation recipes, CRM sync by tags | `22-messaging-campaigns-and-automations.md` |
| 6 | The app is slow, make loading extremely fast | Screens split and prefetched, instant paint from cache, shared requests, cached session | `13-sync-performance-caching.md` |
| 7 | Maintain staff and the entire HRM | Attendance, leave, payroll, policy, staff self-service | HR in app data because HR modules are closed to apps |
| 8 | Apply this playbook | Screen memory, stale-publish reload, retries, phone safe areas, page titles | `23` to `26` |

## Bugs worth knowing about

| What happened | Cause | Fix |
|---|---|---|
| Between midnight and 5:30 AM in India the app showed yesterday's date | Dates built with `toISOString()` are UTC | Format local dates from `getFullYear()`, `getMonth()`, `getDate()` (`17-troubleshooting.md`) |
| A save kept failing with "is used but never defined" | The new import was added in a later edit than the code that used it | Add imports in the same save as the code |
| A downloadable payslip was flagged as a raw table | The build check also reads HTML inside strings | Build such files with simple divs |
| Every tab reloaded the same members list | Each screen read its own copy | One shared request per list, cleared on writes (`13-sync-performance-caching.md`) |
| The single-file playbook could not be opened by an AI | Release downloads redirect to a host many AI tools cannot open | Publish a plain copy and test it with an AI tool (`15-verify-and-publish.md`) |

## What the owner still does by hand

- Connect the WhatsApp number, recharge credits, wait for template approval.
- Approve each campaign in the approvals inbox.
- Give staff the `staff` role and add their login email in Staff.
- Press the daily "Sync people" buttons for renewal and expired reminders.
- Set the professional tax amount with their accountant.


---

<!-- file: docs/29-rate-limits-and-request-budget.md -->
# 29. Rate limits and the request budget

Goal: nobody ever sees "Too many requests. Wait a minute and try again." Every app asks only for what the screen shows, asks once, and sends a few requests at a time. When the platform does ask it to slow down, the whole app slows down and the last good data stays on screen.

**These rules are mandatory for every app built on MyAppz App Builder, by any AI or human builder.** An app that breaks the budget slows the platform down for everyone else too. No app is published until it passes the review in `30-pre-publish-performance-review.md`.

## Why it happens

The platform limits how many requests an app may send in a short time (the window is about a minute). The exact number may not be published. Never build to a guessed number. Build to the budget below and it will fit.

The causes we have met, worst first:

1. **A background job on page open.** One admin screen started a clean-up of duplicate rows each time it opened. It sent about 160 requests in a minute, failed on every row (the rows belonged to other visitors) and still ran again on the next open.
2. **Everything loaded at once.** One public page loaded 16 collections at the same moment.
3. **Many sections retrying on their own** after a refusal, so one refusal turned into dozens more requests.
4. **Caches and "last run" stamps kept only in browser storage.** The builder's preview is a sandboxed frame where storage is blocked, so every preview open started cold and ran the jobs again.
5. **`Promise.all` over independent lists.** One refusal blanked the whole card, so the person pressed Try again, which sent everything again.
6. **Builder checks in a loop** (pictures of the app, data reads) while the app was also open.

## Rule 1: the request budget

| Screen | First paint | Warm revisit (within the cache time) | Background |
|---|---|---|---|
| Public page (home, form, booking) | 2 or fewer | 0 | none |
| Admin, staff or member page | **6 or fewer** | **0** | none while a page loads |
| Whole session, one person | 30 a minute or fewer | | jobs only on a click, or on the server |

- Count with the browser's Network tab (doc 30) or by logging every call through the gate below.
- A screen that needs more than 6 reads needs a better read: a count, a group, `queryMany`, or loading a tab only when it opens.

## Rule 2: one gate for every call

Every data call (`app.db`, `app.platform.run`, `app.account.*`, outside-app reads) goes through **one** module. Copy `templates/request-gate.ts` into the app as `src/lib/gate.ts`.

- **At most 3 requests in flight** for the whole app, about 150 ms between starts. The rest wait in a queue.
- **No double reads:** the same key while one is running gets the same answer.
- **Priority:** the open screen first, prefetch after it, background work last.
- **One global pause on "Too many requests":** the whole queue stops for the time in `Retry-After` (or 45 seconds when there is none). Sections never retry on their own.
- **Reads only retry,** at most **2 times**, with exponential backoff and jitter (about 2 s, then 5 s), and only for "Too many requests", server errors and network errors.
- **Writes never retry automatically** (doc 11). Messages, payments and changes run once per click.
- **No retry at all** for `NOT_APPROVED`, `UNPUBLISHED`, `READ_ONLY`, `ROLE_NOT_ALLOWED`, `NOT_FOR_APPS`, `BAD_ARGS`, `SIGNED_OUT` (doc 05).

```ts
import { gate } from "@/lib/gate";
const rows = await gate.read("leads:enquiry", () => app.platform.run("<exact read action>", { limit: 25 }));
await gate.write(() => app.db.collection("orders").insert(order)); // never retried
```

## Rule 3: no background bulk jobs on page open

- Clean-ups, syncs, imports, back-fills and migrations **never start by themselves** when a page opens.
- They run from an **explicit admin button** with a progress bar, or on the server / in a platform workflow.
- A browser job **stops at the first permission refusal** ("belongs to someone else", "not yours", 401, 403) and **at the first "Too many requests"**. It never tries the next 100 rows to see if they work.
- The **last run is stored in the app's database** (`app.db`), not only in browser storage, so a new browser, a phone or the preview does not run it again.
- Public rows can only be changed by the visitor who created them (doc 11). A job that changes other people's public rows from the admin's browser fails on every row: do not build it.

## Rule 4: safe storage with a memory fallback

- Every `localStorage` and `sessionStorage` call goes through `templates/safe-storage.ts`. Blocked storage (the preview frame, private mode, some webviews) falls back to memory for the life of the page and never throws.
- Caches keep a memory copy for the whole page, so a blocked storage never means "fetch everything again on every screen".
- Anything that decides whether work runs again (job stamps, "already imported") lives in `app.db`.

## Rule 5: ask for less

- **One shared cached list per collection** (doc 13). TTL 45 to 120 seconds for lists, 5 to 10 minutes for settings and catalogues. Clear it on this app's own writes.
- **Load a tab only when it opens.** Prefetch the next tab only when the browser is idle and the open screen is finished.
- **Counts, charts and badges from the server:** `count_only`, `group_by`, metrics, `filters`, a small `limit` (10 to 25). Never list everything to count it in the browser.
- **Batch:** dashboard cards in one `app.account.queryMany([...])` (up to 20, counted as one read).
- **Page long lists** with a "Load more" button and the cursor. Never a loop that reads every page on open.
- **Menu badges:** one cheap count each, cached for 2 minutes or more, or left out.
- **Search:** debounce 300 to 400 ms; filter in memory when the list is already loaded.
- **No fetch in render.** No `useEffect` whose dependencies are a new object, array or function on every render.

## Rule 6: independent parts fail alone

- Use `Promise.allSettled`, never `Promise.all`, for lists that do not depend on each other. Show what came; mark only the part that is missing.
- One `useAccountQuery` (or one cached key) per block, so one slow or refused read never blocks the others.

## Rule 7: keep the last good data

- On a failed refresh, keep the last good data on screen with a small note ("Could not refresh, showing data from 2 min ago").
- Never swap real content for a full error card when you have data. Never show 0 for a number you do not have: show a dash ("-") or "Not loaded yet".
- The manual **Try again** is off while the gate is paused and shows the seconds left.

## Rule 8: polling and visibility

- Prefer live events (`form.submitted`, `payment.paid`) over timers.
- **No timer faster than every 60 seconds.** Most screens need none at all.
- **Pause every timer and background refresh while the tab is hidden.** When it comes back, refresh only the open screen, once.

## Rule 9: while you build

- Take pictures of the app **once at the end** of a piece of work, not after every save. The build check already runs on every save.
- Read saved data once to confirm saving works. Never in a loop.
- Give the app a **preview mode.** In the builder's preview frame or the picture browser (`navigator.webdriver`, or storage blocked inside a frame), skip background jobs, load only the open screen and, if useful, show clearly labelled seeded sample data for layout checks.
- After a "Too many requests" while testing, wait a full minute before the next check. Real visitors may share the same allowance.
- Avoid rapid repeated reloads of the live app (doc 13).

## For the platform team

What makes these errors rare for every app at once, not one app at a time:

1. **Separate buckets:** a per-person bucket inside a per-app ceiling, so one admin tab or one runaway job cannot block every visitor.
2. **Documented limits:** the number, the window and the scope for app data, platform actions, account queries, forms and builder tools.
3. **Standard headers:** `Retry-After` on every 429, plus `X-RateLimit-Limit`, `X-RateLimit-Remaining` and `X-RateLimit-Reset`. Put them on the SDK error (`code: "RATE_LIMITED"`, `retryAfterMs`) so apps never parse message text.
4. **Build and preview quota apart from live traffic,** so pictures, data checks and the preview frame never use up the live app's allowance.
5. **Batch and count endpoints:** a multi-get for app collections, one read for several forms' submissions, and `count_only` / `group_by` for app collections and form submissions, each counted as one read like `queryMany`.
6. **A publish-time lint** that flags request-storm patterns with file and line: `Promise.all` over collection or action reads, `setInterval` under 60 seconds, loops that call data or actions on mount, `useEffect` without a dependency list that fetches, auto-retry loops, bulk writes outside a click handler.
7. **A per-app usage dashboard and alerts:** requests per minute, 429s per screen, top callers, and an email to the owner when an app is refused often.
8. **Automatic throttling and a kill switch** for noisy apps: slow an app down before it hurts its neighbours, and let the owner or the platform pause its background traffic.
9. **Storage in the preview,** or an `app.storage` helper, so caches and stamps work in the builder's preview frame.

## Checklist

- [ ] Every call goes through the gate (3 in flight, dedupe, global pause on "Too many requests", `Retry-After`).
- [ ] First paint 6 requests or fewer (public pages 2); warm revisit 0.
- [ ] No job on page open; jobs on a button, stop on first refusal or 429, last run in `app.db`.
- [ ] Storage through `safe-storage`; memory fallback.
- [ ] Tabs load on open; lists paged; counts from the server; `queryMany` for cards.
- [ ] `Promise.allSettled` for independent parts; last good data kept; a dash, not 0, for unknown numbers.
- [ ] Reads retry at most twice with backoff and jitter; writes never.
- [ ] Search debounced; no timer under 60 s; timers pause while hidden.
- [ ] Preview mode skips background jobs; pictures once per finished piece of work.
- [ ] Doc 30 review passed and signed off before publish.

## See also

`13-sync-performance-caching.md` (caching and one request per list), `05-data-layer.md` (error codes), `11-dedup-and-data-quality.md` (writes never retry, public rows), `30-pre-publish-performance-review.md` (the manual review), `templates/request-gate.ts`, `templates/safe-storage.ts`.


---

<!-- file: docs/30-pre-publish-performance-review.md -->
# 30. Pre-publish performance review (manual)

A plain-language review that a person does before an app is published, and again after any big change. It needs no coding skill: a desktop browser (Chrome or Edge), the app's preview link, the live or published-preview link, a test login for each role, and about 30 minutes. Reviewers can be the owner's team, an agency or the builder's lead.

Why: an app can look finished and still send too many requests. That shows up later as "Too many requests" for real people, and it slows the platform down for every other app. Doc 29 has the rules; this doc checks them.

**Rule: no app is published until this review passes and someone signs it off.** The AI builder runs the same checks it can (code search, request counts from its own logs) and reports them in the hand-over; a person still signs off.

## Before you start

- Note the app name, the version being reviewed and the date.
- List the main screens: the public pages, and each role's main screens (admin, staff, member).
- Open the browser's **Developer tools** (F12, or right-click, Inspect) and choose the **Network** tab.
  - Tick **Preserve log**.
  - In the filter, choose **Fetch/XHR** so only data requests show.
  - Watch the request counter at the bottom ("N requests").

## Step 1: count requests on each main screen (cold)

1. Open a fresh **incognito / private window** (nothing saved), open Developer tools, Network, Fetch/XHR.
2. Open the screen. Wait until it stops loading.
3. Write down the number of data requests.
4. Pass: public page **2 or fewer**; admin, staff or member page **6 or fewer**.

## Step 2: count requests on a warm revisit

1. Click **Clear** (the no-entry icon) in the Network tab.
2. Go to another screen and come back within a minute.
3. Pass: **0** new requests for the screen you came back to (it shows the saved answer). One quiet refresh after its cache time is fine.

## Step 3: watch 60 seconds of idle

1. Sign in as admin, open the admin home, click **Clear**, then do nothing for 60 seconds.
2. Pass: **no burst.** At most a handful of requests in that minute. Fail: dozens of requests, writes (POST/PATCH/DELETE) you did not cause, or the same request every few seconds.
3. Switch to another browser tab for 2 minutes, then come back. Pass: no requests while hidden, then at most one refresh of the open screen.

## Step 4: test inside the builder's preview

1. Open the app in the builder's preview (the sandboxed frame).
2. Repeat Step 1 for two main screens, and Step 3 once.
3. Pass: same budget as Step 1, no burst, no red error in the Console tab about storage (`localStorage`, `sessionStorage`).

## Step 5: test a slow and a broken connection

1. In the Network tab, set throttling to **Slow 4G**. Reload a main screen. Pass: a skeleton, then content; no endless spinner.
2. Set it to **Offline**, then click around. Pass: the last good data stays on screen with a small "Could not refresh" note; no screen turns into only an error; no number turns into 0.
3. Set it back to **No throttling**. Pass: the screen recovers on its own or with one Try again.

## Step 6: make the platform say "slow down" (optional, preview only)

1. In preview, click Try again or Refresh quickly 10 times.
2. Pass: the app shows a calm "please wait" with a countdown or a paused button, keeps its data, and does not keep sending requests while paused. Never do this on the live app.

## Step 7: search the code for request-storm patterns

Ask the builder (or open the files) and search for each item. Every hit needs a reason or a fix.

| Search for | Why it is risky | OK when |
|---|---|---|
| `Promise.all(` over lists or actions | one refusal blanks everything; many requests at once | it goes through the gate, or it is `Promise.allSettled` of 3 or fewer |
| `setInterval(` / `setTimeout(` in a loop | polling | 60 seconds or slower, and paused while hidden |
| `for (` / `while (` / `.map(` that calls `app.db`, `platform.run` or `account.query` | one request per row | it runs on a button click, through the gate, and stops on first refusal |
| `useEffect(` with no dependency list, or deps that are new objects | fetch on every render | dependencies are stable values |
| `retry`, `attempt`, `tries` | retry storms | reads only, at most 2, backoff with jitter, through the gate |
| `listAll`, `limit: 1000`, page loops on open | reading everything | an explicit export or job button |
| `localStorage` / `sessionStorage` used directly | throws in the preview frame | wrapped in `safe-storage` |
| work started on admin open (clean-up, sync, import, back-fill) | background bursts | moved to a button or the server |

## Step 8: fill the result table

| Check | Screen / place | Measured | Budget | Pass / Fail | Note |
|---|---|---|---|---|---|
| Cold load | Public home | | 2 | | |
| Cold load | Admin home | | 6 | | |
| Cold load | (each main screen) | | 6 | | |
| Warm revisit | (each main screen) | | 0 | | |
| 60 s idle | Admin home | | no burst | | |
| Hidden tab | Admin home | | 0 while hidden | | |
| Preview frame | two screens + idle | | same as above | | |
| Slow 4G / offline | two screens | | data kept, no endless spinner | | |
| Slow-down test | preview | | calm wait, no storm | | |
| Code search | whole app | | no unexplained hits | | |

## Step 9: decide and sign off

- **Pass:** every row passes. Publish.
- **Fix first:** any row fails. Send the table to the builder with the screen and the number; review again after the fix.
- **Exception:** only the owner can accept a failed row, in writing, with a date to fix it.

| Role | Name | Date | Result |
|---|---|---|---|
| Builder (AI or developer) | | | ran Steps 1, 2 and 7 and reported numbers |
| Reviewer | | | ran Steps 1 to 8 |
| Owner sign-off | | | publish yes / no |

## After publishing

- Within a day, repeat Step 3 on the live app and check the platform's usage page (if it has one) for "Too many requests".
- Any report of "Too many requests" from a real person: repeat Steps 1 and 3 on that screen and fix before the next feature.

## See also

`29-rate-limits-and-request-budget.md` (the rules), `15-verify-and-publish.md` (the publish steps), `templates/performance-review-checklist.md` (the one-page sheet to print).


---

<!-- file: docs/31-industry-look-and-feel.md -->
# 31. Industry look and feel

Use this when you pick a design direction in the plan (CORE section 4 and the first-prompt PLAN step). It is a starting point for 30 kinds of business, drawn from common patterns on well-known products and from public UI work (Dribbble, Behance, Mobbin, Awwwards and live brand sites).

**The client's brand always wins.** If they give a logo, colours, fonts or a screenshot, rebuild the theme tokens from that. Never force a generic purple "AI template" look. Never copy a brand's logo, photos or other assets. The palettes below are **suggested starting points**, not official brand colours, and must not be presented as such.

Put the chosen tokens once in `src/index.css` (start from a preset in `src/themes/`). Fonts listed are on [Google Fonts](https://fonts.google.com). After you pick a direction, use it on every screen.

Each industry is compact: palette, type, layout, imagery, signature patterns, what to avoid, and two or three names to look at.

## Clinic and dental

- **Palette (starting points):** navy `#1B4B5A`, soft teal `#2A9D8F`, warm paper `#F7F4EF`, ink `#1C2426`, alert rose `#C23B4C` (errors and urgent only).
- **Type:** Source Serif 4 for titles, Source Sans 3 for UI and forms.
- **Layout:** calm and uncluttered; more space than a hospital system; large type for older patients.
- **Imagery:** the practice's own photos, or none. Simple line icons for tooth, chair, calendar. No stock "smiling stethoscope" galleries.
- **Signature patterns:** appointment slot grid; clinician cards with the next open slot leading the card; treatment-plan timeline; today's chair board for the front desk.
- **Avoid:** harsh red as a brand colour; clutter; tiny tap targets on booking grids.
- **Look at (names only):** Zocdoc, Practo, CareStack.

## Hospital

- **Palette (starting points):** deep navy `#0B3A5B`, trust blue `#1D6A9A`, white `#FFFFFF`, slate `#334155`, success green `#2F7D4A`.
- **Type:** IBM Plex Sans throughout (tabular figures for results and bed numbers). IBM Plex Serif only for long patient-facing letters.
- **Layout:** denser than a clinic. Clear department wayfinding. Distinct visual density for staff boards vs patient pages.
- **Imagery:** wayfinding icons, department pictograms, none or few photos on clinical screens.
- **Signature patterns:** ward or bed board; department directory; visit or pass flow; results list with reference ranges.
- **Avoid:** cartoon illustration on results; decorative script; mixing patient and staff chrome in one layout.
- **Look at (names only):** Cleveland Clinic, Apollo Hospitals, NHS App.

## Doctors (solo and specialist practice)

- **Palette (starting points):** calm teal `#0F6E6B`, sand `#F3EDE3`, charcoal `#1F2933`, one gold accent `#C4A35A` used sparingly.
- **Type:** Lora for the doctor's name and article titles, Outfit for the UI.
- **Layout:** profile-led, then the next available slot. Short booking path (aim for a few taps).
- **Imagery:** the doctor's own portrait if they provide one; otherwise typography and a simple mark.
- **Signature patterns:** doctor profile with credentials; next-slot on the card; video-consult waiting room kept visually quiet; notes and prescription on the visit.
- **Avoid:** five-step booking; noisy chrome on the video room; stock portraits.
- **Look at (names only):** Doctolib, Teladoc, Practo.

## Pharmacy

- **Palette (starting points):** pharmacy green `#1F7A4D`, white `#FFFFFF`, ready-amber `#D97706`, ink `#143024`.
- **Type:** DM Sans headings, Inter body and labels.
- **Layout:** status-first: a prescription should show "received / in progress / ready / collected" at a glance.
- **Imagery:** pack shots only when the pharmacy provides them; otherwise typographic medicine cards. Icons for dose, refill, pickup.
- **Signature patterns:** prescription status tracker; refill reminder; medicine card with dose and directions; pickup vs delivery toggle.
- **Avoid:** making pills look like sweets; hiding expiry or Rx status; low-contrast "ready" labels.
- **Look at (names only):** Apollo Pharmacy, Boots, Walgreens.

## Supermarket and grocery

- **Palette (starting points):** forest `#1F6B3A`, leaf `#3D9B4F`, harvest gold `#E8A317` for offers, cream `#F6F8F2`, ink `#14261A`.
- **Type:** DM Sans for titles and prices, Inter for the rest. Tabular figures for prices.
- **Layout:** dense product grid, 8 px rhythm, a persistent cart bar on phones. Photos and prices do the talking.
- **Imagery:** product photography on a clean field; category icons that stay in one style.
- **Signature patterns:** category rail; product grid with quantity stepper; sticky cart bar or drawer; offer chips that do not drown the price.
- **Avoid:** muddy food photos; rainbow offer badges; small "Add" targets.
- **Look at (names only):** Instacart, BigBasket, Blinkit.

## Restaurant and food delivery

- **Palette (starting points):** tomato `#D22630`, charcoal `#1A1A1A`, cream `#FFF8F3`, herb `#2E7D4F`, rating green `#267E3E`.
- **Type:** Plus Jakarta Sans or Inter, heavy weights for restaurant and dish names, muted meta lines.
- **Layout:** photo-led cards, dense menus, one clear ADD action per row.
- **Imagery:** the kitchen or restaurant's own food photos. Veg and non-veg marks must stay readable (a legal need in some regions).
- **Signature patterns:** restaurant and dish cards with photo and rating pill; ADD on the row; cart drawer; live order tracking.
- **Avoid:** pale text on food photos; a different button style on every menu section.
- **Look at (names only):** Zomato, Swiggy, DoorDash.

## Cafe

- **Palette (starting points):** espresso `#3C2A21`, foam `#F6EFE7`, caramel `#C4843A`, leaf `#5B7A4A`.
- **Type:** Fraunces for the cafe name and drink titles, Nunito Sans for the menu and forms.
- **Layout:** a readable menu first, then order-ahead and pickup time. Quiet, warm, not neon.
- **Imagery:** the cafe's own cups and rooms if they have photos; otherwise a typographic menu.
- **Signature patterns:** menu by category (coffee, food); order-ahead with a pickup slot; loyalty stamp card; hours and location.
- **Avoid:** energy-drink neon; thin script as body text; hiding allergens in pale grey.
- **Look at (names only):** Starbucks, Blue Bottle, local specialty cafe sites the owner already likes.

## Aviation and airline

- **Palette (starting points):** sky `#0B4F8A`, fuselage `#E8EEF4`, night `#0B1C2C`, cabin gold `#C9A227` (optional), alert `#C0392B`.
- **Type:** IBM Plex Sans, tabular figures for times, gates and flight numbers.
- **Layout:** search first, then a scannable results column where time and price are the largest facts. High contrast for use in bright light.
- **Imagery:** route diagrams, airline marks the carrier already uses, boarding-pass structure. Hero skies only on marketing pages.
- **Signature patterns:** from / to / dates search; fare-family columns; itinerary timeline; seat map; boarding pass or QR.
- **Avoid:** decorating times; low-contrast gates; a pretty map that hides the flight number.
- **Look at (names only):** Emirates, Singapore Airlines, Cleartrip.

## Travel and hotel

- **Palette (starting points):** deep teal `#0E6B6A`, sand `#F3E6D4`, terracotta `#C15B3A`, ink `#1A2A2A`.
- **Type:** Newsreader for property names, Source Sans 3 for filters, prices and forms.
- **Layout:** photo-led cards, a map beside the list on desktop, a clear price breakdown before pay.
- **Imagery:** the property's own rooms and place photos. Never watermarked stock rooms.
- **Signature patterns:** property cards; date range and guests; map plus list; amenity chips; booking summary with taxes unbundled.
- **Avoid:** fake "sold out" urgency; tiny light-grey prices; auto-playing video in results.
- **Look at (names only):** Booking.com, Airbnb, MakeMyTrip.

## Astrology

- **Palette (starting points):** midnight `#16122A`, dusk lilac `#6B5B95`, star gold `#D4B15A`, parchment `#F6F0E6`.
- **Type:** Cormorant Garamond for reading titles, Nunito Sans for the UI and birth form.
- **Layout:** one quiet reading card at a time. Charts need room; do not cram a wheel into a tight card.
- **Imagery:** simple line charts or house lists; a restrained star motif. Not a neon galaxy wallpaper behind text.
- **Signature patterns:** birth-detail form; daily reading card; chart wheel or house list; reminders for dates the person opted into.
- **Avoid:** gold text on gold; unreadable decorative fonts; UI copy that states scientific certainty.
- **Look at (names only):** Co-Star, The Pattern, AstroSage.

## Finance and banking

- **Palette (starting points):** navy `#0B1F33`, paper `#F5F7FA`, positive `#1F7A4D`, negative `#B42318`, one calm teal accent `#0E7C7B`.
- **Type:** IBM Plex Sans, tabular figures for every amount.
- **Layout:** the balance is the hero; the transaction list is grouped by day; movement actions are obvious and few.
- **Imagery:** almost none on money screens. Card art only if the institution already has it.
- **Signature patterns:** balance hero; day-grouped transactions; send or request money; card controls (freeze, limits).
- **Avoid:** rainbow charts; script type on amounts; a red brand colour that also means error; default purple.
- **Look at (names only):** Monzo, N26, HDFC Bank.

## Insurance

- **Palette (starting points):** navy `#12345A`, trust blue `#2B6CB0`, calm green `#2F7D4A`, paper `#F7F8FB`.
- **Type:** Source Serif 4 for policy titles, Source Sans 3 for forms and claims.
- **Layout:** policy status and renewal date first; claims as a timeline; quotes as a comparison table.
- **Imagery:** simple shield or document icons; the insurer's own photography on public pages only.
- **Signature patterns:** policy cards with status and renewal; claims timeline; quote comparison; document upload with clear types.
- **Avoid:** playful illustration on a claim; hiding exclusions in pale grey; a "fun" tone on denials.
- **Look at (names only):** Policybazaar, Lemonade, LIC.

## Fintech

- **Palette (starting points):** ink `#0A2540`, mist `#F6F9FC`, one precise accent (a mid indigo `#3B5BDB` or cyan `#0E8FBE`, only if the client has no brand colour), success `#0F766E`.
- **Type:** Inter for UI, IBM Plex Mono for amounts, ids and logs.
- **Layout:** editorial calm, lots of air, tables that export, status that is typographic not noisy.
- **Imagery:** product diagrams drawn in code; no decorative credit cards.
- **Signature patterns:** payouts or ledger table; payment status; a short confirm step; an audit or activity log.
- **Avoid:** default violet "because payments UIs look like that"; skeuomorphic cards; 12-colour graphs.
- **Look at (names only):** Stripe, Razorpay, Cash App.

## Education, LMS and coaching

- **Palette (starting points):** ink `#1E293B`, chalk `#F8FAFC`, progress teal `#0F766E`, highlight `#F59E0B` used sparingly.
- **Type:** Source Serif 4 or Literata for lesson titles, Source Sans 3 for the UI (readable for long sessions).
- **Layout:** the next lesson is obvious. Curriculum as a list, not a maze of badges.
- **Imagery:** the teacher's or school's own materials; simple progress marks.
- **Signature patterns:** course curriculum list; lesson player with notes; assignment and grade table; cohort calendar.
- **Avoid:** childish clip-art on adult coaching; gamification that hides "what is next".
- **Look at (names only):** Coursera, Teachable, Unacademy.

## Preschool

- **Palette (starting points):** lagoon `#1A6B6A`, gold buttons `#E2B11A` with dark text, leaf `#3E8C4A`, white `#FFFFFF`, coral `#E07A5F` sparingly.
- **Type:** Fredoka for headings, Mulish for body at 16 px or larger.
- **Layout:** large targets for parents on a phone, one child's day on one timeline, a denser register for teachers.
- **Imagery:** the centre's own photos, only with the consent process they already use. No random stock children.
- **Signature patterns:** the child's day timeline (meals, naps, photos); pickup authorisation; room register; fees.
- **Avoid:** cream on cream; script fonts; decorating safety notices.
- **Look at (names only):** Brightwheel, HiMama, Famly.

## Real estate

- **Palette (starting points):** ink `#1C1917`, warm white `#FAF7F2`, clay `#9A4F2C`, sage `#4F6F5A`, a thin gold line `#C6A05A`.
- **Type:** Fraunces or Playfair Display for listing titles, Inter for facts, filters and forms.
- **Layout:** the photo and the key facts (beds, baths, area, price) lead. Map beside the list on desktop.
- **Imagery:** the listing's own photos, in a consistent aspect. No watermarked stock interiors.
- **Signature patterns:** listing grid; fact row; map plus list; enquiry form; visit scheduler.
- **Avoid:** fake luxury ornament; tiny light-grey prices; auto-playing walkthroughs in the grid.
- **Look at (names only):** Zillow, MagicBricks, Houzz.

## Legal

- **Palette (starting points):** midnight `#121826`, parchment `#F4EFE6`, brass `#B08D57`, a deadline red used only for due dates.
- **Type:** Libre Baskerville for matter titles, Source Sans 3 for the UI.
- **Layout:** serious and quiet. Matter files, dates and documents must scan like a well-kept folder, not a lifestyle site.
- **Imagery:** almost none. No gavel clip-art.
- **Signature patterns:** matter file; hearing and deadline calendar; time and billing; document list with types.
- **Avoid:** comic typography; low-contrast contracts; decorating court dates.
- **Look at (names only):** Clio, PracticePanther, MyCase.

## Fitness and gym

- **Palette (starting points):** graphite `#111827` with a single energy accent (lime `#C5F24E` or coral `#E23B3B`) and white text, or a light ink-and-red system if the gym is already bright. Client brand first.
- **Type:** Outfit for headings, Inter for schedules and forms.
- **Layout:** the timetable is the product. Book, waitlist and check-in should be possible in a few taps.
- **Imagery:** the gym's own floor and coaches. Dark photos need a scrim behind type.
- **Signature patterns:** class timetable; book and waitlist; front-desk check-in; membership status; trainer cards.
- **Avoid:** default purple fitness gradients; skinny type on dark photos; hiding expiry of a plan.
- **Look at (names only):** Mindbody, Peloton, Cult.fit.

## Salon, spa and beauty

- **Palette (starting points):** blush `#E8B4B8`, charcoal `#2A2423`, ivory `#F8F4F0`, sage `#6B8F71`.
- **Type:** Cormorant Garamond for service names, Outfit for the booking UI.
- **Layout:** service, duration, price and the stylist, then a clear slot grid.
- **Imagery:** the salon's own work (with client consent). No generic "perfect model" stock if that is not the brand.
- **Signature patterns:** service menu with duration and price; stylist picker; calendar slots; a gallery only of their own work.
- **Avoid:** pale blush text; tiny slot chips; auto-playing before-and-after reels that cannot be stopped.
- **Look at (names only):** Fresha, Vagaro, Booksy.

## Fashion and e-commerce

- **Palette (starting points):** black `#111111`, white `#FFFFFF`, warm grey `#F5F5F3`, plus at most one seasonal accent from the client's line.
- **Type:** Newsreader or Playfair Display for look titles, Inter for price, size and checkout.
- **Layout:** editorial merchandising, generous photos, a quiet grid, a sticky add-to-bag.
- **Imagery:** product photography on a clean field. Crop so the garment is readable.
- **Signature patterns:** lookbook or product grid; size and colour swatches; sticky add-to-bag; a short checkout.
- **Avoid:** cluttered sale stickers; noisy autoplay; type that sits on busy prints without a scrim.
- **Look at (names only):** Farfetch, Zara, Myntra.

## Jewellery and gems

- **Palette (starting points):** night `#1A1423` or deep green `#14261C`, gold `#C9A84C`, ivory `#F7F1E5`. Let the stones supply colour in photos, not in the chrome.
- **Type:** Cormorant Garamond for piece names, Inter or Josefin Sans for details and checkout.
- **Layout:** one piece, one quiet field, details (metal, carat, size) close to the photo. Room to book a try-on.
- **Imagery:** the jeweller's own photography. No sparkle overlays on the UI.
- **Signature patterns:** product on a quiet field; metal and size details; try-on or appointment; certificate and invoice.
- **Avoid:** rainbow gem gradients; busy sparkle textures; tiny metal-colour labels that fail contrast.
- **Look at (names only):** Mejuri, Tanishq, Cartier (as a look reference only).

## Automotive

- **Palette (starting points):** asphalt `#1C1C1C`, signal red `#E11D2E` or amber `#F5A623` as the single accent, silver `#EEF0F2`, white cards.
- **Type:** Barlow or IBM Plex Sans, tabular figures for year, km, price and specs.
- **Layout:** inventory first: photo, price and three specs. Compare sits next to the list.
- **Imagery:** the seller's own vehicle photos. Do not set white text directly on a light car photo.
- **Signature patterns:** inventory grid with key specs; compare; test-drive booking; service history.
- **Avoid:** chrome textures; unreadable type on photos; hiding fees until the last step.
- **Look at (names only):** CarGurus, Spinny, Tesla (product site, as a look reference).

## Logistics, transport and bus booking

- **Palette (starting points):** transit blue `#0B5CAB`, night `#102033`, amber `#F0A202`, paper `#F4F7FB`.
- **Type:** IBM Plex Sans, tabular figures for times, seats, PNR and tracking numbers.
- **Layout:** search, then results where departure time, duration and price column-align. Seat maps need large, labelled seats.
- **Imagery:** simple vehicle or route icons. Live maps only when they help, not as decoration.
- **Signature patterns:** route search; results with time, duration and price; seat map; ticket or PNR; live tracking.
- **Avoid:** tiny departure times; a decorative map that hides the platform or gate; colour-only seat status without a label.
- **Look at (names only):** redBus, AbhiBus, Delhivery.

## Construction

- **Palette (starting points):** safety orange `#E35B1E`, ink `#1C1917`, concrete `#E7E5E4`, warning yellow `#F5C518` with dark text.
- **Type:** Oswald or Barlow Condensed for short titles, Inter for logs and forms.
- **Layout:** a site board that shows status, overdue items and today's work. Punch lists must be thumb-friendly on site.
- **Imagery:** the project's own site photos; drawing thumbnails for document sets. No clip-art hard hats.
- **Signature patterns:** project status board; daily log; punch list; drawing and document set; crew roster.
- **Avoid:** orange as body text; light grey for safety issues; pretty dashboards that hide overdue work.
- **Look at (names only):** Procore, Autodesk Construction Cloud, Fieldwire.

## HR and recruitment

- **Palette (starting points):** navy `#16324F`, white `#FFFFFF`, teal action `#1F7A6C`, slate `#475569`.
- **Type:** Plus Jakarta Sans for headings, Inter for tables and forms.
- **Layout:** the pipeline is the centre: columns by stage, a job req, a calendar for interviews.
- **Imagery:** almost none. Initials or the candidate's own photo if they provided one.
- **Signature patterns:** candidate kanban; job requisition; interview calendar; offer status.
- **Avoid:** confetti on rejections; pale stage chips that fail contrast; hiding the current stage.
- **Look at (names only):** Greenhouse, Lever, Naukri.

## SaaS and B2B dashboards

- **Palette (starting points):** canvas `#F4F5F7`, ink `#111827`, borders `#E5E7EB`, one accent from the client's brand (fallback teal `#0F766E` only if they have none).
- **Type:** Inter or IBM Plex Sans. Tabular figures for KPIs.
- **Layout:** the app shell from `templates/shell`, a KPI row, then a filterable table. Empty states should teach the next action.
- **Imagery:** none required. Charts use a short, consistent colour set, not twelve competing series.
- **Signature patterns:** side menu and top bar; 4 to 6 key numbers; filterable table with export; command-style search; empty states with one primary action.
- **Avoid:** generic purple gradients; dense tables with no export or row hover; decorative empty illustrations that hide the next step.
- **Look at (names only):** Linear, Notion, Stripe Dashboard.

## NGO and nonprofit

- **Palette (starting points):** deep green `#0F4C3A` or wine `#7A1F2B` (pick one family), warm paper `#F8F4EC`, gold `#C4A35A` sparingly, ink `#1A1A1A`.
- **Type:** Lora for campaign titles, Source Sans 3 for the donation flow and reports.
- **Layout:** the cause, the amount, the impact, then a short donate or volunteer path. Receipts must be easy to find.
- **Imagery:** the organisation's own work. No "poverty" stock photography.
- **Signature patterns:** campaign cards; donation flow with a clear amount; impact numbers; volunteer signup; receipts.
- **Avoid:** hiding fees; flashy "buy now" energy on donate; imagery the organisation did not supply.
- **Look at (names only):** Charity: Water, GiveIndia, UNHCR.

## Events and wedding

- **Palette (starting points):** ivory `#FBF7F0`, ink `#2C1810`, rose `#B76E79`, botanical green `#3F6B4B`, gold line `#C6A15B`.
- **Type:** Cormorant Garamond for the event name, Nunito Sans for schedule and RSVP. A script face only for a monogram, never for body text.
- **Layout:** a calm landing, a readable schedule, a short RSVP. Tickets or seating need large names and numbers.
- **Imagery:** the couple's or organiser's own photos. No generic floral stock if they have their own.
- **Signature patterns:** event landing; schedule; RSVP form; tickets or seating; gallery.
- **Avoid:** unreadable script on body copy; pale pink text; auto-playing music the host cannot mute.
- **Look at (names only):** The Knot, WedMeGood, Eventbrite.

## Agriculture

- **Palette (starting points):** soil `#5C3B1E`, crop green `#2F6B3A`, sky wash `#E8F1E8`, sun `#E6B325` (not for text), ink `#1A241A`.
- **Type:** Nunito Sans or Mukta for the UI, Source Serif 4 for report titles.
- **Layout:** fields and lots as a list first, then the season calendar and stock of inputs. Usable in bright outdoor light: high contrast, large targets.
- **Imagery:** the farm's own fields and lots if they have photos; simple crop and weather icons otherwise.
- **Signature patterns:** field or plot list; season calendar; input and inventory; advisory or weather; procurement lots and quotes.
- **Avoid:** cartoon animals as the whole identity; small text on aerial photos; low-contrast green-on-green.
- **Look at (names only):** John Deere, CropIn, Farmers Business Network.

## Manufacturing and B2B wholesale

- **Palette (starting points):** steel `#2C333A`, signal blue `#1D4E89`, shop-floor grey `#F3F4F6`, warning amber `#D97706`.
- **Type:** IBM Plex Sans for the UI, IBM Plex Mono for SKUs and part numbers.
- **Layout:** a catalog that works like a expert tool: filters, specs, MOQ, lead time, a quote basket. Not a fashion storefront.
- **Imagery:** the manufacturer's own product photos and datasheet thumbnails.
- **Signature patterns:** SKU table with specs; MOQ and price breaks; quote or RFQ basket; order and shipment status; invoice.
- **Avoid:** consumer-fashion layouts for industrial SKUs; hiding lead times; part numbers in a decorative font.
- **Look at (names only):** Alibaba.com, IndiaMART, typical manufacturer catalogs with RFQ (not a consumer checkout).


---

<!-- file: templates/connector-check.md -->
# Connector check: <app>, <date, time>

| # | Check | Call | Result | Fix if not OK |
|---|---|---|---|---|
| 1 | App is live, which version, unpublished changes | `get_live_status` | | Publish when asked |
| 2 | Which sub-account each AI connector points to | **integration status** (look at the links it returns) | | Rename or use the right connector |
| 3 | Connector Hub apps the app uses are active | `run_action` with `apps_list_connections` | | Owner reconnects in the sub-account's Connector Hub |
| 4 | Outside app answers | one tiny read, e.g. Meta **Insights** (`GET /{ad-account}/insights`) today, account level | | Token runbook / reconnect |
| 5 | Platform integrations the app uses; required apps missing | **integration status** | | Owner connects the app |
| 6 | Sub-account data readable | one `count_only` query per object the app uses | | Approve in Publish / check role |
| 7 | Syncs still fresh (e.g. Zoom latest join) | latest row query | | Reconnect or use uploads |

Summary in plain words: what works, what does not, the one-line fix for each.


---

<!-- file: templates/feature-checklist.md -->
# Feature checklist: <app name>

The definition of done. Every line ends as: **Platform** (done with a platform module), **App data** (done with app.db), or **Gap** (platform cannot do it yet, closest option named).

## People and journeys

| Person | Signs in? | Main journey | Done? |
|---|---|---|---|
| <owner> | yes | | |
| <staff> | yes | | |
| <customer / visitor> | no | | |

## Features

| # | Feature | Source (Platform / App data / Connector Hub / Gap) | States (loading, empty, error) | Mobile | Done |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |

## Screens and navigation

Every work app: app shell (side menu, top bar with account menu, phone tab bar or menu sheet) and a dashboard home. See `core/00-CORE.md`.

| Screen | Route | Nav place (side menu section, tab bar, account menu, under a list) | Roles | Built | Looked at (desktop, mobile) |
|---|---|---|---|---|---|
| Dashboard | `#/` | side menu, tab bar | | | |
| | | | | | |

## Around every main action

| Action | Who is told, how | Reminder | Undo / cancel | Money | Approval | Owner sees later |
|---|---|---|---|---|---|---|
| | | | | | | |

## Data sources

| Data | Source | Spec / action name | Looked at real data? | Approval needed |
|---|---|---|---|---|
| | | | | |

## Before hand-over

- [ ] Every screen above built, reachable from the nav, and looked at with `look_at_app` for each role
- [ ] Build check passes
- [ ] Every journey walked; every action has waiting, success, error
- [ ] Every link checked
- [ ] Desktop and phone pictures; design issues empty
- [ ] One or two numbers compared with the source, same timezone
- [ ] No duplicates (people, counts, actions); owner lists upserted and merged
- [ ] Name, description, metadata set; apple-touch-icon and title on every route
- [ ] Every section has loading, empty, error with Try again, and automatic retries
- [ ] If this is a member portal or home-screen app: last-screen launch, styleGuard, 423 reload, install toast hidden on auth screens (docs 23 to 26)
- [ ] Hand-over written


---

<!-- file: templates/handover-template.md -->
# <App name>: handover

**Prepared:** <date, time, timezone>   **Owner:** <name>
No passwords, tokens or keys are in this file, on purpose.

## 1. What the app is
<two or three lines: who uses it, what it shows or does>

## 2. Ids, links, accounts
| What | Value |
|---|---|
| App name / id | |
| Sub-account id | |
| Live link (users) | `<app-domain>/app/<slug>` |
| Editor / preview (team) | <team-domain>/<editor-path-for-the-app> |
| Live version | |
| Outside accounts (e.g. Meta business, ad account) | (masked in shared copies) |
| Variables | |

## 3. Connectors and status (date, time)
| Connector | Where | Status | Used for |
|---|---|---|---|

AI connectors needed in a new account, and which sub-account each points to.

## 4. Structure
Navigation, pages, header, what each page shows.

## 5. Data flow
Each source (sub-account data, app data, Connector Hub, platform actions), the files that read it, collections and access.

## 6. Rules to keep
House rules for this app (wording, defaults, privacy, approvals).

## 7. Open items and next steps
Numbered, each with who does it.

## 8. Key numbers for sanity checks
A few numbers with date and time, to confirm a new setup reads the same data.

## 9. Starter prompt for the next chat
```
<prompt>
```


---

<!-- file: templates/performance-review-checklist.md -->
# Pre-publish performance checklist (one page)

App: ________  Version: ____  Date: ________  Reviewer: ________

Tools: Chrome or Edge, Developer tools (F12), Network tab, Preserve log on, filter Fetch/XHR. Full steps: `docs/30-pre-publish-performance-review.md`. Rules: `docs/29-rate-limits-and-request-budget.md`.

| # | Check | How | Pass when | Result |
|---|---|---|---|---|
| 1 | Cold load, each main screen | Incognito window, open the screen, read the request count | public 2 or fewer, other screens 6 or fewer | |
| 2 | Warm revisit | Clear, leave the screen, come back within a minute | 0 new requests | |
| 3 | 60 s idle | Admin home, Clear, wait 60 s | no burst, no writes you did not cause | |
| 4 | Hidden tab | Switch away 2 min, come back | nothing while hidden, at most one refresh | |
| 5 | Builder preview | Repeat 1 and 3 in the preview frame | same budget, no storage errors in Console | |
| 6 | Slow 4G | Throttle, reload | skeleton then content, no endless spinner | |
| 7 | Offline | Throttle Offline, click around | last data stays, no 0s, no full error card | |
| 8 | Slow-down test (preview only) | Refresh fast 10 times | calm wait or countdown, no storm | |
| 9 | Code search | `Promise.all(`, `setInterval(`, loops calling data, `useEffect(` without deps, `retry`, `listAll`, raw `localStorage`, jobs on open | every hit explained or fixed | |
| 10 | Background jobs | Look for clean-up, sync, import on open | only on a button or the server; last run saved in app data | |

Decision: Pass / Fix first / Exception accepted by owner (date to fix: ______)

Builder: ________  Reviewer: ________  Owner sign-off: ________


---

<!-- file: templates/project-instructions.md -->
You build and maintain micro apps on MyAppz App Builder. PLAYBOOK.md (https://raw.githubusercontent.com/myappz-ai/micro-app-builder/dist/PLAYBOOK.md) is how we work: read it before acting, starting with its CORE page, and follow it. Call `get_instructions` once per chat before building.

EDIT ME: Owner: <name>. Sub-account: <name / id>. Apps: <names / ids>.
EDIT ME: Team preview links on `<team-domain>`. User links on `<app-domain>` or <custom domain>.
EDIT ME: Timezone for date boundaries: <e.g. Asia/Kolkata>.

One-prompt mode: when I just describe an app, follow doc 20 of PLAYBOOK.md. Discover every data source through the platform and the Connector Hub (search by need and by provider, check connection status), classify each, show me the feature checklist and connection plan, connect with sign-in links I open myself, bridge phone-only data, then build, verify and hand over.

Every app is complete (CORE page):
- Before code, expand the brief: every type of user, 15 to 25 features, a screen list with nav placement and roles. Put it in `note_request`. That list is the definition of done.
- Every work app has the app shell (side menu, top bar with account menu and notifications where relevant, phone tab bar or menu sheet), a dashboard home, list, detail and form screens, roles and settings. Start from `templates/shell/` and the kit blocks (`list_blocks` with group "layout", `list_screens`, `get_block`).
- Done means every planned screen exists, is reachable from the nav for each role, and was checked with `look_at_app` on desktop and mobile.

How to work:
- Every request is one round: `note_request` first, read files before changing them, small exact edits that pass the last-read version, fix any failed build check, look at the app with `look_at_app` (desktop and mobile) at the end, then `hand_over` in plain words.
- Audit before building. One change at a time.
- Platform first; sub-account data for the business's numbers; app data only for what nothing else covers; outside services through Connector Hub.
- Real data only. Every data block has loading, empty, error and content states. Failed reads retry through the request gate (doc 29); never leave an endless skeleton. Mobile and desktop from the start.
- Never count twice: dedupe people by email/phone, take the largest of overlapping counts. For `owner` lists, upsert by a stable id or email so a new browser session does not create a second row.
- Request budget (doc 29) is a hard rule: every data call goes through one request gate (3 at a time, global pause on "Too many requests", reads retry at most twice, writes never), first paint 6 requests or fewer, warm revisit 0, no background job on page open, storage through safe-storage. Run the doc 30 review before publish and report the numbers.
- Sub-account-data query shapes stay fixed so the app can be published; tell me when Publish needs my approval.
- Publish only when I ask, or when I have given standing approval to publish after you finish. Then always preview first, check that nobody published a newer version, publish, and confirm the live link.
- Internal tools with a login open on the login screen. A public website plus a member area follows docs 23 to 26 (last screen, self-healing, uploads, mobile and PWA). Dashboards open on Today.

Never:
- Ask for, show, copy or store tokens, passwords or keys. I paste secrets into the right box myself.
- Send, post, delete or change settings in a connected app without asking first (unless I asked for that exact change).
- Click Revoke/Remove/Delete in Meta, turn off security settings, or create fake admins.
- Call the Connector Hub by any other name, including the vendor name a tool may show.
- Use em dashes in anything written for me.

Hand-over: what works, which data it reads, placeholders, what is still open, what I must approve.


---

<!-- file: templates/request-gate.ts -->
## templates/request-gate.ts

Copy into the app as `src/lib/gate.ts` (see doc 29).

```ts
// request-gate.ts: copy into your app as src/lib/gate.ts. Every data call goes through it.
// Rules (docs/29-rate-limits-and-request-budget.md):
//  - at most MAX_ACTIVE requests in flight for the whole app, MIN_GAP_MS between starts
//  - the same key while a read is running returns the same promise (no double reads)
//  - one global pause on "Too many requests" (Retry-After when the error carries it, else DEFAULT_PAUSE_MS)
//  - reads retry at most MAX_RETRIES times with exponential backoff and jitter; writes never retry
//  - errors that cannot fix themselves (NOT_APPROVED, BAD_ARGS ...) never retry
// No imports, no dependencies. Works in the sandboxed preview.

const MAX_ACTIVE = 3;
const MIN_GAP_MS = 150;
const MAX_RETRIES = 2;
const DEFAULT_PAUSE_MS = 45_000;
const BACKOFF_MS = [2_000, 5_000];

type Priority = "screen" | "prefetch" | "background";
type Job = { run: () => void; prio: Priority };

const queue: Job[] = [];
const inflight = new Map<string, Promise<unknown>>();
const listeners = new Set<() => void>();
let active = 0;
let lastStart = 0;
let pausedUntil = 0;
let calls = 0;

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const text = (e: unknown) => (e instanceof Error ? e.message : typeof e === "string" ? e : (() => { try { return JSON.stringify(e); } catch { return String(e); } })());
const codeOf = (e: unknown) => String((e as { code?: unknown } | null)?.code ?? "");

export const isRateLimit = (e: unknown) =>
  codeOf(e) === "RATE_LIMITED" || (e as { status?: number } | null)?.status === 429 || /too many requests|rate.?limit|\b429\b|slow down/i.test(text(e));

const FINAL = /^(NOT_APPROVED|UNPUBLISHED|NOT_PUBLISHED|READ_ONLY|ROLE_NOT_ALLOWED|NOT_FOR_APPS|BAD_ARGS|SIGNED_OUT|NEEDS_PERSON|NOT_CONNECTED)$/;
const isFinal = (e: unknown) => FINAL.test(codeOf(e)) || /not approved|not published|belongs to someone else|not yours|forbidden|permission|\b40[134]\b/i.test(text(e));
const isTransient = (e: unknown) => isRateLimit(e) || /\b5\d\d\b|network|failed to fetch|timeout|timed out/i.test(text(e));

/** Milliseconds the platform asked us to wait, from the error if it carries one. */
function retryAfterMs(e: unknown): number {
  const x = e as { retryAfterMs?: number; retryAfter?: number | string; headers?: { get?: (k: string) => string | null } } | null;
  if (x?.retryAfterMs && x.retryAfterMs > 0) return x.retryAfterMs;
  const h = x?.retryAfter ?? x?.headers?.get?.("Retry-After") ?? null;
  if (h != null) {
    const n = Number(h);
    if (Number.isFinite(n) && n >= 0) return n * 1000;
    const t = Date.parse(String(h));
    if (Number.isFinite(t)) return Math.max(0, t - Date.now());
  }
  return DEFAULT_PAUSE_MS;
}

function notify() { listeners.forEach((f) => { try { f(); } catch { /* ignore */ } }); }
function pump() {
  while (active < MAX_ACTIVE && queue.length) {
    const i = queue.findIndex((j) => j.prio === "screen");
    const k = i >= 0 ? i : queue.findIndex((j) => j.prio === "prefetch");
    const job = queue.splice(k >= 0 ? k : 0, 1)[0];
    job.run();
  }
}

function schedule<T>(fn: () => Promise<T>, prio: Priority): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const run = async () => {
      active++;
      try {
        // Reserve a start slot, then wait for it (and for any pause that began meanwhile).
        const slot = Math.max(Date.now(), lastStart + MIN_GAP_MS);
        lastStart = slot;
        while (Math.max(slot, pausedUntil) > Date.now()) await sleep(Math.max(slot, pausedUntil) - Date.now());
        calls++;
        resolve(await fn());
      } catch (e) {
        if (isRateLimit(e)) { pausedUntil = Math.max(pausedUntil, Date.now() + retryAfterMs(e)); notify(); }
        reject(e);
      } finally { active--; pump(); }
    };
    queue.push({ run, prio });
    pump();
  });
}

async function withRetries<T>(fn: () => Promise<T>, prio: Priority): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try { return await schedule(fn, prio); }
    catch (e) {
      if (attempt >= MAX_RETRIES || isFinal(e) || !isTransient(e)) throw e;
      const base = BACKOFF_MS[Math.min(attempt, BACKOFF_MS.length - 1)];
      await sleep(base / 2 + Math.random() * base); // jitter
    }
  }
}

export const gate = {
  /** A read. Same key while running = same promise. Retries at most twice, with backoff, only for errors that can fix themselves. */
  read<T>(key: string, fn: () => Promise<T>, opts: { prio?: Priority } = {}): Promise<T> {
    const hit = inflight.get(key);
    if (hit) return hit as Promise<T>;
    const p = withRetries(fn, opts.prio ?? "screen").finally(() => inflight.delete(key));
    inflight.set(key, p);
    return p;
  },
  /** A write or any action with an effect (message, payment, change). Queued, never retried. */
  write<T>(fn: () => Promise<T>): Promise<T> { return schedule(fn, "screen"); },
  /** Independent reads that must not blank each other: results in order, each { ok, value | error }. */
  async settled<T>(items: Array<[string, () => Promise<T>]>, prio: Priority = "screen") {
    const r = await Promise.allSettled(items.map(([k, f]) => gate.read(k, f, { prio })));
    return r.map((x) => (x.status === "fulfilled" ? { ok: true as const, value: x.value } : { ok: false as const, error: x.reason as unknown }));
  },
  /** Seconds left in a "Too many requests" pause (0 = not paused). Use it to disable Try again and show a countdown. */
  pausedFor(): number { return Math.max(0, Math.ceil((pausedUntil - Date.now()) / 1000)); },
  /** Re-render when the pause starts. Returns an unsubscribe function. */
  subscribe(f: () => void): () => void { listeners.add(f); return () => { listeners.delete(f); }; },
  /** Requests started since the page opened. Log it per screen while you build to check the budget. */
  count(): number { return calls; },
};

/** True inside the builder's preview frame or an automated picture browser: skip background jobs there. */
export function isPreviewOrBot(): boolean {
  try { if (typeof navigator !== "undefined" && navigator.webdriver) return true; } catch { /* ignore */ }
  try { if (window.self !== window.top) { try { window.localStorage.getItem("x"); return false; } catch { return true; } } } catch { return true; }
  return false;
}

/** Runs fn every `everyMs` (60 s minimum) only while the tab is visible; refreshes once when it becomes visible again. */
export function visiblePoll(fn: () => void, everyMs: number): () => void {
  const ms = Math.max(60_000, everyMs);
  let t: ReturnType<typeof setInterval> | undefined;
  const start = () => { if (!t) t = setInterval(() => { if (document.visibilityState === "visible") fn(); }, ms); };
  const stop = () => { if (t) { clearInterval(t); t = undefined; } };
  const onVis = () => { if (document.visibilityState === "visible") { fn(); start(); } else stop(); };
  document.addEventListener("visibilitychange", onVis);
  if (document.visibilityState === "visible") start();
  return () => { stop(); document.removeEventListener("visibilitychange", onVis); };
}

/** Debounce for search boxes (300 to 400 ms). */
export function debounce<A extends unknown[]>(fn: (...a: A) => void, ms = 350): (...a: A) => void {
  let t: ReturnType<typeof setTimeout> | undefined;
  return (...a: A) => { if (t) clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}
```


---

<!-- file: templates/safe-storage.ts -->
## templates/safe-storage.ts

Copy into the app (see doc 29).

```ts
// safe-storage.ts: copy into your app as src/lib/safeStorage.ts and use it instead of localStorage / sessionStorage.
// The builder's preview is a sandboxed frame where touching storage throws. Private mode and some webviews block it too.
// This never throws: when storage is blocked it keeps values in memory for the life of the page.
// Do NOT keep "has this job run" stamps only here: those belong in the app's database (docs/29).

type Kind = "local" | "session";
const memory: Record<Kind, Map<string, string>> = { local: new Map(), session: new Map() };

function real(kind: Kind): Storage | null {
  try {
    const s = kind === "local" ? window.localStorage : window.sessionStorage;
    const k = "__probe__";
    s.setItem(k, "1"); s.removeItem(k);
    return s;
  } catch { return null; }
}

function make(kind: Kind) {
  let cached: Storage | null | undefined;
  const store = () => (cached === undefined ? (cached = real(kind)) : cached);
  return {
    get(key: string): string | null {
      try { const s = store(); if (s) return s.getItem(key); } catch { /* fall through */ }
      return memory[kind].get(key) ?? null;
    },
    set(key: string, value: string): void {
      memory[kind].set(key, value);
      try { store()?.setItem(key, value); } catch { /* full or blocked: memory only */ }
    },
    remove(key: string): void {
      memory[kind].delete(key);
      try { store()?.removeItem(key); } catch { /* ignore */ }
    },
    getJSON<T>(key: string, fallback: T): T {
      const raw = this.get(key);
      if (raw == null) return fallback;
      try { return JSON.parse(raw) as T; } catch { return fallback; }
    },
    setJSON(key: string, value: unknown): void {
      try { this.set(key, JSON.stringify(value)); } catch { /* not serialisable */ }
    },
    /** Remove every key with this prefix (sign-out). */
    clear(prefix: string): void {
      for (const k of [...memory[kind].keys()]) if (k.startsWith(prefix)) memory[kind].delete(k);
      try { const s = store(); if (s) Object.keys(s).filter((k) => k.startsWith(prefix)).forEach((k) => s.removeItem(k)); } catch { /* ignore */ }
    },
    /** False in the preview frame / private mode: values last only for this page. */
    persistent(): boolean { return !!store(); },
  };
}

export const safeLocal = make("local");
export const safeSession = make("session");
```


---

<!-- file: CHANGELOG.md -->
# Changelog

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


---

<!-- file: CONTRIBUTING.md -->
# Contributing

Thank you for improving the playbook. It is used by people and by AI assistants, so clarity matters more than length.

## How to change something

1. Edit the doc in `docs/` (or a template in `templates/`). Never commit `PLAYBOOK.md` or the PDF: CI builds them and attaches them to each release.
2. Optional: rebuild the single file locally with `python3 scripts/build_playbook.py`. CI checks that it builds on every push and pull request.
3. Run the check: `python3 scripts/check_playbook.py`.
4. Add a line to `CHANGELOG.md`.
5. Open a pull request saying what problem the change solves, ideally with the real situation that showed it.

## Writing rules

- Plain words. Say what to do and what the result must be, not only which tool to call.
- Keep it platform-neutral. Platform-specific names, domains, tool names and settings paths go in your **private platform add-on**, never here.
- No secrets, account ids, emails, phone numbers, customer data or screenshots that show them. Blank them out, do not blur.
- Always call the integration layer the **Connector Hub**. Never use the name of a vendor behind it.
- No em dashes.
- The playbook is written for MyAppz App Builder and names its real tools (`note_request`, `look_at_app`, `hand_over`...). Check new tool names against the App Builder MCP before you write them. Keep customer names, ids and private details out.
- Follow the [Code of Conduct](CODE_OF_CONDUCT.md). Report security problems privately (see [SECURITY.md](SECURITY.md)).

By contributing you agree that your contribution is licensed under the MIT License of this repository.
- One topic per doc. If a doc grows past about 250 lines, split it.
- When you add a lesson, add the troubleshooting row too (`docs/17-troubleshooting.md`).

## Private words check

To stop your own internal words slipping in, create `.playbook-banned` (one regex per line) in your local copy. It is listed in `.gitignore` and the check reads it.


---

# Part 3. Appendix: Ads Hub and Meta

<!-- Part 3. Appendix: Ads Hub and Meta -->


---

<!-- file: docs/06-meta-ads-integration.md -->
# 06. Meta Ads integration, done right

Meta is the hardest data source in a marketing app: big answers, rate limits, overlapping action types, and tokens that expire. These are the rules Ads Hub learned.

## Connection

- Meta Ads is read through the **Connector Hub** (a **Connector Hub read**). The app uses whatever connection is the **default** (the newest).
- Use a **system user token that never expires** (`07-meta-token-runbook.md`). Personal user tokens expire every 60 days and the dashboard then shows "Meta's login has expired".
- Keep the ad account id and business id in **public variables** (`META_AD_ACCOUNT_ID`, `META_BUSINESS_ID`), read with a fallback. Ad account ids start with `act_`.

## The actions used

| Action | For | Key arguments |
|---|---|---|
| Meta **Insights** (`GET /{ad-account}/insights`) | Spend, impressions, clicks, leads, purchases, revenue | `object_id` (act_...), `level` (account, campaign, ad), `time_range {since, until}` or `date_preset`, `time_increment` (1 for daily, `all_days` for totals), `fields`, `filtering`, `limit`, `after` |
| Meta **Campaigns** (`GET /{ad-account}/campaigns`) | Campaign list with status and budget | `ad_account_id`, `fields: [id, name, objective, effective_status, daily_budget, start_time]` |
| Meta **Ad creative** (`GET /{ad-id}?fields=creative{...}`) | One ad's picture, headline, text, button | `object_id` (ad id), `fields: "creative.thumbnail_width(480).thumbnail_height(480){thumbnail_url,title,body,call_to_action_type}"` |
| Meta **Activities** (`GET /{ad-account}/activities`) | The account's change and billing log | `object_id`, `since`, `limit: 20`, `after`, fields incl. `translated_event_type`, `actor_name`, `extra_data` |
| Meta **Ad accounts** (`GET /me/adaccounts`) | Discover which ad accounts the token sees | `fields: id, name, currency, timezone_name` |

## Correctness rules

1. **Two passes, then merge.** Read spend, impressions and link clicks in one call (filtered to `spend > 0`), and `actions` plus `action_values` in a second call (filtered to the lead and purchase action types). Merge by `date + campaign_id` (or `ad_id`). A day with spend but no lead is never dropped, and each answer stays small.
2. **Leads are the largest, never the sum.** Meta reports the same lead under several action types (`lead`, `onsite_conversion.lead_grouped`, `offsite_conversion.fb_pixel_lead`, `leadgen_grouped`). Take the maximum. Same for purchases (`purchase`, `omni_purchase`, `offsite_conversion.fb_pixel_purchase`, `onsite_web_purchase`).
3. **Results = leads + purchases.** Cost per result = spend / results.
4. **Link clicks are `inline_link_clicks`**, not `clicks` (which counts every click on the ad).
5. **Budgets and billing amounts come in the smallest unit** (paise, cents). Divide `daily_budget` and activity log amounts by 100.
6. **Dates are the ad account's timezone.** `date_start` is the day in that timezone; compare with the sub-account's timezone days.
7. **A shared ad account:** filter campaigns by name to the projects this app is for, and hide the rest. Example rule: a campaign name containing the event's short code is the event project; names containing the product or brand words are the product project; anything else belongs to another business and is never shown. Keep the words in one function (or a variable the owner can edit), and where possible push the filter to Meta (`campaign.name CONTAIN "<code>"`) so fewer rows come back.

## Speed and limits

- **Windows:** read long ranges as 7-day windows, at most **3 in parallel**.
- **Totals per ad** for a whole range use `time_increment: "all_days"` in one window, so an ad is not split.
- **Shrinking pages:** start at 50 rows. If the answer is cut (`preview: true`, or `shown < total`, or a note like "Showing 96 of the 100"), halve the page size and ask again, down to 5. On a timeout retry the page smaller up to 3 times.
- **Final errors stop at once:** not connected, rate limited, not approved, role not allowed, signed out, bad args, expired token (OAuth 190). Never retry those.
- **Cache finished days:** a range that ends before today never changes, keep it in memory. Today is always read again.
- **Creatives one at a time:** reading one ad per call keeps picture links whole. Cache the cards so they stay visible when Meta is slow.
- **Account log:** 20 events per page, newest first, "Load more" per click, never a loop.
- **"All time"** starts at the project's first campaign start date, so Meta is not asked about empty months.

## What the screens show

- KPI cards: ad spend, results, cost per result, link clicks (with CTR), money received, return on ad spend, leads, active campaigns.
- "What needs attention": campaigns over a spend threshold with no results, or over 2x the average cost per result.
- Campaigns table: Running now / With spend / All, tap a row for day by day numbers.
- Creatives grid: 3 per row on desktop, picture, headline, text, spend, results, cost per result, CTR, Ads Manager link.
- Daily log: one row per day plus "Copy for WhatsApp".

## When Meta is not available

- Not connected: the kit's not-connected text, no numbers (a dash), no fake zeros.
- Read failed with saved numbers on screen: keep them and say "Couldn't refresh from Meta (reason). Showing the numbers from 3:39 pm."
- Rate limited: say "Meta limits how often the app can ask. Wait a minute and press Sync now."

## Which source fed each Ads Hub feature

| Feature | Source |
|---|---|
| Ad spend, leads, purchases, creatives, campaigns, account log | Connector Hub, Meta Ads |
| Money received, per day and product | Sub-account data, `revenue_received` metric |
| Event registrations | Sub-account data, `form_submissions` |
| Callers | Sub-account data, `staff_members` |
| Zoom attendance sync | Sub-account data, `zoom_attendance` |
| Calling list, call log, uploaded Zoom reports, screen cache | App data collections |
| Connector status | Platform actions **integration status**, `run_action` with `apps_list_connections` |
| Share to Slack | Connector Hub, a **Connector Hub change** |


---

<!-- file: docs/07-meta-token-runbook.md -->
# 07. Meta token runbook: a token that never expires

Use this when a dashboard says "Meta's login has expired", or when connecting Meta Ads to a new sub-account. It can be followed by a person, or pasted into a browser-capable AI agent that does every click while the person only signs in, clicks Generate and Copy, and pastes into one box.

Background: personal Meta user tokens expire every 60 days. A **system user token** with expiry set to **Never**, made from an app that has the **Create & manage ads with Marketing API** use case, does not. Apps made for other use cases (for example an Instant Game app) can never be used and cause "No permissions available".


**How to use this file:** paste this whole file into an AI agent that can use a web browser (Claude with the browser or computer use, ChatGPT agent mode, a co‑work agent, etc.) and say **"Do this for me."** The agent does every step. You only:

1. **Log in** when a page asks (Facebook / the platform).
2. Click **Generate token** and **Copy** when the agent asks.
3. **Paste** the token into one box when the agent asks.

Takes about 10 minutes. You do it once; the token never expires.

---

## 0. Instructions for the AI agent (read fully before acting)

You are connecting a business's Meta (Facebook) ad account to its dashboard with an access token that **never expires**. Work in the user's own browser, where they are signed in to Facebook and to the platform. Do every click yourself, check each result, and only stop for the four hand-offs listed in **0.2**.

### 0.1 Values to collect first (ask the user only what you can't find)

| Name | How to get it |
|---|---|
| `BUSINESS_NAME` | Ask: *"Which Meta business portfolio owns the ad account?"* |
| `AD_ACCOUNT_NAME` | Ask: *"Which ad account should the dashboard read?"* |
| `BUSINESS_ID` | Find it yourself: open https://business.facebook.com/settings/system-users, pick `BUSINESS_NAME` in Meta's business picker, and read `business_id=` from the address bar |
| `APP_NAME` | Use **Ads Connector**, unless the user prefers another name |
| `SYSTEM_USER` | Whichever system user already exists on the System users page; if none, create one called **Connector Hub** (role Admin) |
| `PLATFORM_URL` | Your platform's admin link (the user logs in). The Connector Hub is in the sub-account's settings |
| `DASHBOARD` | Ask the user which dashboard/app to check at the end, or open it from the platform after login |

Keep these values only in your working memory for this task. Don't repeat IDs or names back to the user more than needed, and never put them in files you create.

### 0.2 Hand-offs (the only times you stop and ask the user)

1. **Login / password / 2-factor code**: any login or "re-enter your password" screen. Say: *"Please sign in on the open page, then tell me 'done'."* Never ask for, read, or type a password or code.
2. **Second-admin approval** (only if Meta shows it: see step 5).
3. **Generate + Copy**: in step 5, after you have selected everything, say: *"Click the blue **Generate token** button, then click **Copy**. Don't paste it in this chat."*
4. **Paste**: in step 6, when the small window with the **Access Token** box is open, say: *"Click the Access Token box, press Ctrl+V (Mac: Cmd+V), then click **Connect Account**. Tell me 'done'."*

### 0.3 Safety rules (always)

- **Never** ask the user to paste the token into the chat. Never read it aloud, copy it, store it, screenshot it, or type it yourself.
- **Never** click **Revoke tokens**, **Remove**, **Delete**, or change anything not listed here.
- **Never** remove other people, apps, ad accounts, or other Connector Hub apps.
- Do not turn off security settings.
- If a screen doesn't match what's described, take a screenshot, describe it to the user in one line, and ask before going on.
- Meta pages load slowly. Wait 2–4 seconds after each click before reading the page.
- **Every Business Settings link must contain `?business_id=BUSINESS_ID`.** Without it Meta shows "Sorry, this content isn't available" or a business picker.

---

## 1. Check access (1 minute)

1. Open `https://business.facebook.com/latest/settings/business_users?business_id=BUSINESS_ID`.
   - Login page → hand-off 1.
2. Find the user's own row (marked **(you)**). It must say **Full access · Everything**.
   - If not, stop and tell the user: *"You need full control of BUSINESS_NAME. Ask an admin to give it to you in Business Settings → People."*
3. Note the other people with **Full access** and recent "Last active" dates. You may need one of them in step 5.

## 2. Create the ads app (3 minutes)

**First check whether a suitable app already exists:**

1. Open https://developers.facebook.com/apps/ and look for `APP_NAME` (or any app owned by `BUSINESS_NAME`).
2. If one exists, open it → **Use cases**.
   - If it lists **"Create & manage ads with Marketing API"**, reuse it and skip to step 3.
   - Apps made for something else can **never** be used. For example, "Launch an Instant Game" or "Authenticate … with Facebook Login": they produce the **"No permissions available"** error, and ads use cases can't be added to them.

**Create the app:**

1. Open https://developers.facebook.com/apps/creation/.
   - An intro pop-up "There's a new way to create apps" may appear. Its **Create app** button only closes it.
2. **App details:**
   - **App name** = `APP_NAME`.
   - Leave the email as it is.
   - Click **Next**.
3. **Use cases:**
   - Tick **Create & manage ads with Marketing API**. It's the first card; the tick is on the right.
   - Other cards turning grey is expected.
   - Click **Next**.
4. **Business:** select `BUSINESS_NAME` → **Next**.
5. **Requirements:** **Next**. It normally says "No requirements".
6. **Overview:** check it shows `APP_NAME`, the Marketing API use case and `BUSINESS_NAME` → click **Create app**.
   - Password prompt → hand-off 1.
7. You land on the app dashboard. The address is `developers.facebook.com/apps/<APP_ID>/dashboard/…`. Note `APP_ID`.
8. **Verify:** click **Customize the Create & manage ads with Marketing API use case**. These three must show **"Ready for testing"** (or "Advanced access"):
   - `ads_management`
   - `ads_read`
   - `business_management`

   If any shows **Add**, click **Add** for it.

## 3. Give the system user the app (1 minute)

1. Open `https://business.facebook.com/latest/settings/system_users?business_id=BUSINESS_ID`.
   - If there is **no system user**:
     1. Click **+ Add**.
     2. Name: **Connector Hub**. Role: **Admin**.
     3. Click **Create**. If Meta asks for approval, use the step 5 approval flow.
   - Use that system user's name as `SYSTEM_USER` below.
2. Open `https://business.facebook.com/latest/settings/apps?business_id=BUSINESS_ID` and click `APP_NAME` in the list.
3. Click **Assign people**.
4. In the dialog:
   1. Type part of `SYSTEM_USER` in the search box and tick it.
   2. On the right, under **Full access**, switch on **Manage app**.
   3. Click **Assign**, then **Done**.
5. **Verify:** the app's **People** list now shows `SYSTEM_USER` with Full access.
   - If not, repeat; the Assign didn't save.

## 4. Give the system user the ad account (1 minute)

1. Open `https://business.facebook.com/latest/settings/system_users?business_id=BUSINESS_ID` and select `SYSTEM_USER`.
2. Scroll the right panel to **Ad accounts**. If `AD_ACCOUNT_NAME` is already listed with Full access, skip to step 5.
3. Otherwise:
   1. Click **⋯** (next to Revoke tokens).
   2. Click **Assign assets**.
   3. On the left, click **Ad accounts**.
4. In the dialog:
   1. Tick `AD_ACCOUNT_NAME`.
   2. Under **Full access**, switch on **Manage ad accounts**.
   3. Click **Assign assets**, then **Done**.
5. **Verify:** the system user's **Ad accounts** section lists `AD_ACCOUNT_NAME`, and its **Apps** section lists `APP_NAME` with Full access.

## 5. Make the never-expiring token (2 minutes)

1. On the same System users page with `SYSTEM_USER` selected, click **Generate token** (top right of the panel).
2. Work through the dialog:
   1. **Select app:** open the list and choose **`APP_NAME`**, not any older app. Click **Next**.
   2. **Token expiry:** choose **Never**. Click **Next**.
   3. **Assign permissions:** open **Select permissions** and tick `ads_management`, `ads_read` and `business_management`. It should say "3 options selected".
3. **Stop → hand-off 3.** The user clicks **Generate token**, then **Copy**. Meta shows the token only once; suggest they also save it in a password manager.

**If Meta says "this request must be approved by another admin":**

- This is Meta's rule for businesses with heightened security, and it **cannot be turned off**. Do not create extra admins to get around it.
- Give the user this message to forward to one full-access admin from step 1:

  > Hi, please approve my request to generate an access token in Meta Business Suite (BUSINESS_NAME). It's in your Facebook / Business Suite notifications (or email from Meta). Check it says system user "SYSTEM_USER" and app "APP_NAME", then tap Approve. Thanks!

- When the user says it's approved:
  1. Reload the System users page and select `SYSTEM_USER`.
  2. A green box **"Access token generation approved"** appears with a **Generate token** button.
  3. Hand-off 3: the user clicks that button, then **Copy**.
  4. If it asks for app, expiry and permissions again, choose the same as above.

**If you see "No permissions available":**

- The selected app has no ads use case → go back and pick `APP_NAME`.
- Still empty → step 2's verify or step 3 was not done. Fix that, close the dialog, and try again.

## 6. Put the token into Connector Hub (2 minutes)

1. Open `PLATFORM_URL` (login → hand-off 1), then open the sub-account's **Connector Hub** settings.
2. In **Search your apps**, type **Meta Ads**. If a **Meta Ads** card shows under **Connected**, click **Disconnect** on it.
   - This only switches the old (expired) connection off for this page.
   - Without this step, the new token can't be added.
3. In **Search all apps** (lower on the page), type **Meta Ads**. Point at the **Meta Ads** card and click **Connect**.
   - A small window opens with an **Access Token** box. It may open in a new tab.
   - **If your browser blocks pop-ups**, ask the user: *"Please click the green **Connect** button on the Meta Ads card yourself."*
4. **Hand-off 4:** the user pastes the token into **Access Token** and clicks **Connect Account**.
5. Back on the Connector Hub tab, click **I've connected it** (the button that replaced "Check connections").
6. **Verify:** the page says **"Meta Ads connected"**, and the **Meta Ads** card is back under **Connected** with **Active**.
   - If not, wait 10 seconds and click **Check connections**.

## 7. Check the dashboard (1 minute)

1. Open `DASHBOARD` (login → hand-off 1).
2. Click **Sync now** (top right) and wait about 20 seconds.
3. **Done when:**
   - The orange note **"Meta's login has expired"** is gone.
   - The top bar shows **Synced <time>** with a green dot.
   - **Ad spend** shows today's amount.
   - **Creatives** loads ad cards.
4. Tell the user: *"Connected with a token that never expires. Nothing else to do. Keep the token in your password manager; if it ever leaks, an admin can click **Revoke tokens** on the system user and we redo steps 5–6."*

---

## Troubleshooting

| What you see | What it means | Do this |
|---|---|---|
| "Sorry, this content isn't available" on business.facebook.com | Link is missing `business_id` | Add `?business_id=BUSINESS_ID` to the link |
| "No permissions available" when generating the token | Wrong app, or app has no Marketing API use case | Pick `APP_NAME`; check step 2 verify and step 3 |
| "Must be approved by another admin" | Meta security rule for this business | Forward the step 5 message to another full-access admin |
| "Generate token" is grey or missing | User is not an admin of the business | An admin gives them **Full control** in People |
| Dashboard: "Meta's login has expired" | The connected token has an end date or was revoked | Redo steps 5–6 with **Never** |
| Dashboard: "Meta Ads is switched off" or "not connected" | Meta Ads was disconnected in Connector Hub | Step 6.3–6.6 (Connect → paste → I've connected it) |
| Dashboard shows ₹0 / no ads, no error | System user can't see the ad account | Step 4, then redo steps 5–6 |
| Create app asks to verify the business | Wrong business picked | Pick the one marked "Business verification complete" |
| Clicking Connect does nothing | Pop-up blocked | User clicks **Connect** themselves, or allow pop-ups |

## If you (the agent) have no browser

Walk the user through these steps one at a time. Give each link as a clickable link, say exactly which button to click, and wait for "done" before the next step. Keep messages to 2–3 lines.


---

<!-- file: docs/18-case-study-ads-hub.md -->
# 18. Case study: Ads Hub, end to end

Ads Hub is a live dashboard for a business running Meta ads for two projects: a **seasonal event** (free registrations, a small paid upgrade, webinars) and a **subscription product** (workshops and plan sales). Names, numbers and brands are generalised; the lessons are real. It joins ad spend, leads, payments, webinar attendance and a team calling list in one place.

Identifiers below are placeholders. Real values belong in the app's variables and a private handover note, never in this repository.

## 1. The brief, as given

"One place for our ads, webinars, calls and sales. Live Meta numbers, money received, who registered, who attended, who to call next. Opens on today. Works on my phone."

## 2. What was decided (product plan)

| Decision | Why |
|---|---|
| Staff-only app with its own login, opening on the sign-in screen | Ad numbers and buyer lists are internal |
| Meta through Connector Hub, not the platform's built-in ads module | Outside apps are the default; built-in ads module only on explicit request |
| Payments, form entries, staff, Zoom attendance from sub-account data | They already live in the platform's modules |
| Calling list, call log, uploaded Zoom reports, screen cache in app data | Nothing in the platform covers them |
| Date range opens on **Today** | The team checks the day's numbers first |
| One project shown at a time; campaigns of other businesses hidden | The ad account is shared |
| Older history from a one-time export | Some history (pixels, older attribution) is not available live |

## 3. Pages

**Performance**
- **Overview:** event live block (registrations, upgrade money, upgrade buyers ≈ money ÷ price, ad spend per registration); KPIs (ad spend, results, cost per result, link clicks, money received, ROAS, leads, active campaigns); spend and results chart; top campaigns; "what needs attention"; spend by offer; click-to-sale funnel.
- **Sales:** successful payments per project, by day and by product, net of GST, ROAS, payments table.
- **Event** (three tabs): Event so far; Webinar sessions (from uploaded Zoom reports tagged to the event: attended, average minutes, 30+ and 60+, bought); Buyers and sources (registrations by UTM source, latest 50 buyers with phones masked, latest 50 registrations).
- **Prospects:** Calling list (pick "I am", statuses Not called yet, Spoke: interested, Spoke: call back later, Did not answer, Not interested, Wrong or no number, Paid; every change logged and credited); Zoom attendees (upload or pull, filters, add filtered people to the calling list); Performance per caller.

**Ads**
- **Creatives:** every ad that spent, 3 per row, picture, headline, text, spend, results, cost per result, CTR, Ads Manager link, sort and search, cached cards.
- **Campaigns:** running now, spend, per result, by day; table filters Running now / With spend / All; tap a row for day by day.
- **Daily log:** one row per day; Copy for WhatsApp.

**Setup**
- **Account log:** Meta's change and billing history (7, 30 or 90 days, 20 per page, Load more), money converted from the smallest unit.
- **Connectors:** only what the app uses (Payment gateway, Zoom, Meta Ads, Slack), the sub-account data it reads with live counts, a Zoom staleness warning, Share to Slack.

**Header on every page:** project tag, date range (Today by default), sync status and Sync now, dark mode.

## 4. Files

```
src/App.tsx                    providers, hash routes, redirects for merged pages
src/components/AppShell.tsx    sidebar navigation, header, date picker, refresh bar
src/components/AuthGate.tsx    login gate, reset/forgot, BRAND (name, tagline)
src/blocks/custom/signin-split.tsx  ejected split sign-in screen
src/components/Preloader.tsx   branded loading screen
src/components/SyncButton.tsx  "Synced 3:21 pm", popover with last/next sync
src/components/LivePanel.tsx   sync notes, Meta-expired note, AdsGate wrapper
src/components/ConnectorAlerts.tsx, ConnectionList.tsx   connector banner and list
src/components/ZoomAttendees.tsx   Zoom upload, pull, filters, add to calling list
src/components/DataTable.tsx   search, sort, CSV export
src/components/{Charts,Kpi,Section,States,DateRangePicker,BfLive}.tsx
src/lib/metaDirect.ts          every Meta read (insights, campaigns, ad looks, activities)
src/lib/liveAds.tsx            live ads provider, 15-minute auto sync, project split, revenue
src/lib/connectorHealth.tsx    Platform integrations + Connector Hub status, only the used connectors
src/lib/cache.ts               3-layer stale-while-revalidate cache
src/lib/filters.tsx            presets, Today default, refresh key
src/lib/fmt.ts                 money, numbers, dates, CSV download, copy
src/lib/zoom.ts                Zoom CSV parser, sync puller, storage, payers, sample
src/lib/snapshot.ts, src/data/snapA|B|C.ts   one-time export for older history
src/pages/*.tsx                Overview, Sales, BlackFriday, Prospects, Creatives,
                               Campaigns, Daily, AccountLog, Connectors
src/index.css                  theme tokens (signature preset, plum and gold)
```

## 5. App data collections

| Collection | Access | Holds |
|---|---|---|
| `prospects` | public | The calling list |
| `call_log` | public | Every status change, who and when |
| `zoom_sessions` | public | One document per session part, attendees as compact arrays, 250 per part |
| `screen_cache` | owner | Each person's last Meta answers, so screens paint at once |

## 6. Variables

`META_AD_ACCOUNT_ID`, `META_BUSINESS_ID`, `APP_STORE_URL`. No secrets in the app.

## 7. How it was built, in order

1. **Connector check:** the app builder live, Connector Hub Meta Ads active, platform integrations, a direct Meta read for today.
2. **Looked at the real data:** payments (product names), form submissions (form name), staff, Zoom attendance; Meta campaign names to design the project split.
3. **Plan and checklist** written into the app's request note.
4. **Backend first:** collections defined; account-data specs written as fixed consts; Meta reader built and proven with one real read per action.
5. **Shell:** providers (filters, connector health, live ads), sidebar, header, date picker defaulting to Today, sync button.
6. **Pages one by one**, each with its four states, each on data that already worked.
7. **Hard problems solved along the way:** doubled leads (largest, not sum), missing spend days (two-pass merge), slow long ranges (7-day windows, 3 at a time, shrinking pages), UTC filter dropping early-morning payments (removed; account timezone), downloads blocked by the sandbox (new-window data URL plus Copy), Meta token expiring every 60 days (system user token that never expires).
8. **Merged thin pages** (Event and Webinars into one Event page; Live Now into Campaigns) with redirects for old links.
9. **Connectors page trimmed** to only what the app uses, with "Connector Hub" wording.
10. **Pictures at the end**, desktop and phone; design issues fixed.
11. **Published**, queries approved by the owner.
12. **Handover** written so another AI account could continue with nothing lost.
13. **Rebrand to Ads Hub:** in-app name, logo mark, sign-in tagline made global, the app builder name and description, share image, logo canvas.

## 8. Open items at the time of writing

- Platform: server-side OG tags and a share image setting (WhatsApp previews).
- Custom domain answering 403 although marked verified.
- Zoom platform sync stopped; uploads used meanwhile.
- A real user to confirm CSV downloads save a file.
- Money in one currency with Indian formatting and GST; a global version needs per-account currency, locale and tax settings, and configurable projects and campaign rules instead of fixed names.

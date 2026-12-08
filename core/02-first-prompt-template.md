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
- Public pages (any page people open without signing in): by default, without being asked, do the SEO and indexing steps of doc 32: per-route title, description, canonical, robots rule, share tags and JSON-LD, `noindex` on private and 404 pages, real links, a /sitemap page, no extra data reads.

4. QA TEAM: TEST
- Walk every planned screen for every role on desktop (1440) and mobile (375) with look_at_app. Check that each screen is reachable from the nav.
- First-five-minutes test: a new user can sign up or be invited, find the dashboard, and complete the main action.
- Verify sign-up, sign-in and password reset on the live or preview link.
- Confirm four states on every data block, contrast and tap targets, and that deletes ask for confirmation.
- If there are public pages: check them with a Googlebot user agent and Lighthouse on the live domain (doc 32, step 8).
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
- Public pages (any page people open without signing in): by default, without being asked, do the SEO and indexing steps of doc 32: per-route title, description, canonical, robots rule, share tags and JSON-LD, `noindex` on private and 404 pages, real links, a /sitemap page, no extra data reads.

4. QA TEAM: TEST
- Walk every planned screen for every role on desktop (1440) and mobile (375) with look_at_app. Check that each screen is reachable from the nav.
- First-five-minutes test: a new user can sign up or be invited, find the dashboard, and complete the main action (staff: check in a visit; patient: book or see an upcoming visit).
- Verify sign-up, sign-in and password reset on the live or preview link.
- Confirm four states on every data block, contrast and tap targets, and that deletes ask for confirmation.
- If there are public pages: check them with a Googlebot user agent and Lighthouse on the live domain (doc 32, step 8).
- Clean out test data before publish.

5. CTO: PUBLISH
- Hand over first: every planned feature as done or a named platform gap, every placeholder, every place custom code was used and why, and what I must still do.
- Publish only when I ask, after the checks in docs 15 and 30. Confirm the live link, PWA name and logo, and the staff how-to.
```

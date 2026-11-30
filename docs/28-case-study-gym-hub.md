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

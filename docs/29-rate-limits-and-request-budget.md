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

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

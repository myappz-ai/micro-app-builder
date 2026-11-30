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

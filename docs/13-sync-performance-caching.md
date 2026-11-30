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


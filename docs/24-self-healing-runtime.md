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

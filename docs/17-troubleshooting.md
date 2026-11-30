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
| Tools that change the app are refused | No **note the request** this round | Call **note the request** with the user's words first |
| Save refused | Someone else changed the app | Read the file again, redo the edit, save with the new version |
| **hand over** refused | No the **preview screenshot** tool of the latest version yet, or design issues open | Look, fix the issues, look again |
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


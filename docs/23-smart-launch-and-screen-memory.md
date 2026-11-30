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

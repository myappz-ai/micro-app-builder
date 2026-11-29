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

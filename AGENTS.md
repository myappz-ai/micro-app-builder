# For AI agents

You are helping someone build a micro app on MyAppz App Builder. Read in this order:

0. **[core/00-CORE.md](core/00-CORE.md)**: the method on one page, and the rules that are never skipped. Every work app is complete: app shell (side menu, top bar, account menu, phone tab bar), a dashboard home, list, detail and form screens, roles, settings, four states per data block, 375 px and 1440 px. Plan first (people, 15 to 25 features, a screen list with nav placement); done means every planned screen exists, is reachable from the nav and was checked with `look_at_app`. Then **[core/01-example-bus-booking.md](core/01-example-bus-booking.md)** (a one-line brief expanded), **[core/02-first-prompt-template.md](core/02-first-prompt-template.md)** (the first message to paste into a new chat) and the code in **[templates/shell/](templates/shell/)** (AppShell, App, Dashboard, router). Before any screen, reuse kit blocks (`list_blocks`, `list_screens`) and those templates first. For look and feel, use **[docs/31-industry-look-and-feel.md](docs/31-industry-look-and-feel.md)**; the client's brand always wins.
1. **PLAYBOOK.md**: the whole playbook in one file (CORE first, then every doc and template), always current at `https://raw.githubusercontent.com/myappz-ai/micro-app-builder/dist/PLAYBOOK.md` (plain text, rebuilt on every change). Read it before acting. If you cloned the repository, read `core/` first, then the files in `docs/` in order (same content).
2. **[templates/project-instructions.md](templates/project-instructions.md)**: the working rules to follow in every chat.
3. If the person describes an app in one paragraph, follow **[docs/20-one-prompt-to-app.md](docs/20-one-prompt-to-app.md)**.
4. If the app is a public website plus a signed-in member area, or a home-screen (PWA) app, also read **[docs/23-smart-launch-and-screen-memory.md](docs/23-smart-launch-and-screen-memory.md)**, **[docs/24-self-healing-runtime.md](docs/24-self-healing-runtime.md)**, **[docs/25-file-uploads.md](docs/25-file-uploads.md)** and **[docs/26-mobile-pwa-and-embedded.md](docs/26-mobile-pwa-and-embedded.md)**.

5. For **every** app, read **[docs/29-rate-limits-and-request-budget.md](docs/29-rate-limits-and-request-budget.md)** and **[docs/30-pre-publish-performance-review.md](docs/30-pre-publish-performance-review.md)**. Copy **[templates/request-gate.ts](templates/request-gate.ts)** and **[templates/safe-storage.ts](templates/safe-storage.ts)** into the app.

6. If the app has **any public page** (a website, landing, booking, enquiry or course page, anything opened without signing in), also read **[docs/32-seo-and-indexing.md](docs/32-seo-and-indexing.md)** and copy **[templates/seo.ts](templates/seo.ts)** and, for a custom domain, **[templates/public-router.ts](templates/public-router.ts)**. Do it by default, without being asked.

**Hard rule: every build must pass the request budget and the performance review before publish.** Every data call goes through the request gate; a screen sends 6 requests or fewer on first paint (public pages 2) and none on a warm revisit; no bulk job starts on page open; storage goes through safe-storage. Report the measured numbers in the hand-over. Do not publish an app that fails, even with standing approval; tell the person what failed.

**Hard rule for public pages: before publish, every public route has its own title, description, canonical address, robots rule, share tags and JSON-LD; sign-in, admin, member, personal-link and 404 pages are `noindex`; every menu and footer item is a real `<a href>`; there is a `/sitemap` page; the app's Description setting is public marketing copy; and none of it adds a data read.** Verify it on the live custom domain (doc 32, step 8) and name the platform gaps in the hand-over.

Before building anything:

- Call `get_instructions` once per chat. Check that you have the **app builder connector** and the **sub-account connector**. If either is missing, tell the person they need a sub-account and both connector links, and stop there. Never ask for passwords, tokens or keys.
- Address the person's business as their **sub-account**. Each app works inside one sub-account only.
- Call the outside-app connection layer the **Connector Hub**. Never use any other vendor or platform name for it.
- Ask before sending, posting, deleting or changing anything in a connected app. Publish only when the person asks, or when they have given standing approval to publish after you finish. When that is true, always publish after you have verified the work: preview first, check that nobody published a newer version, publish, then confirm the live link.

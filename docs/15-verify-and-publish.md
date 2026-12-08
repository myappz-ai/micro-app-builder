# 15. Verify, publish, roll back

## Before the hand-over

0. **Every planned screen exists and is reachable** from the nav (or from its list screen) for each role that should see it, inside the app shell (side menu, top bar, account menu, phone tab bar or menu sheet, dashboard home). See `core/00-CORE.md`, "Done means".
1. **Build check passes** on the last save.
2. **Every journey walked through the code:** each action has waiting, success and error states.
3. **Every link** the app sends people to passes `check_url` in this round.
4. **Pictures at the end:** `look_at_app` on desktop, then `device: "mobile"`, for every page and tab people use, with a test user behind the sign-in. Fix every design issue, look again until none are left.
5. **Feature checklist** gone through item by item: done with a platform module, done with app data, or a named platform gap.
6. **Request budget and performance review** (`29-rate-limits-and-request-budget.md`, `30-pre-publish-performance-review.md`): every call goes through the request gate, first paint 6 requests or fewer (public pages 2), warm revisit 0, no background burst in 60 seconds of idle, no job on page open. Report the numbers in the hand-over; a person signs off the review before publish.
7. **Numbers sanity:** compare one or two numbers on screen with the source (for example today's Meta spend from a direct Meta **Insights** (`GET /{ad-account}/insights`) read, today's registrations from `form_submissions`). Same timezone, same filters.
8. **SEO and indexing, when the app has any public page** (`32-seo-and-indexing.md`, sheet `templates/seo-checklist.md`): every public route has its own title, description, canonical, robots rule, share tags and JSON-LD; private and 404 pages are `noindex`; menus and footer are real links; `/sitemap` exists; the Description setting is public copy (owner pasted it); no data read was added. Check it on the live custom domain after publishing with a Googlebot user agent and Lighthouse, report the numbers and the named platform gaps, and give the owner `templates/owner-seo-handover.md`. This is a required step, not an extra.

## Publish

1. The user says publish in this conversation, or they have already given standing approval to publish after you finish and verify. Do not publish otherwise. When that is true, always publish after the checks below: do not leave finished work unpublished.
2. `get_live_status`: which version is live, is the new one ready. If someone else has already published a newer version, stop, read again, and only then continue.
3. `publish_app` without `confirm`: the preview of what goes live. Show it.
4. On yes (or under standing approval for this round): `publish_app` again with `confirm: true`.
5. If sub-account data needs approval: nothing went live. The owner opens the app builder, Publish, approves the listed queries (and the app's permissions for outside actions), then publish again.
6. Open the live link in a browser and confirm it returns a normal page (not an error) and that the new bundle is being served. A sign-in is needed, so ask the owner to sign in in the browser pane if the AI is checking.
7. A publish creates a new internal id. Tabs or installed apps left open on the previous id get HTTP 423 ("This app is not published right now"). The app must reload itself once (`24-self-healing-runtime.md`). Tell the owner they may need to close and reopen a phone app once if it was already showing that message.

## After publishing

- Users get the live link on the client domain.
- Note the live version in the project's handover doc.
- Watch the Connectors page for a day for anything red.

## Roll back

- `list_versions`, then `restore_version` to bring an older version back as a new version; check it in preview; publish.
- Settings changes (name, description, variables, domain) are not versioned with code: write down the old value before changing.

## Approvals the owner must know about

| Thing | Where the owner approves |
|---|---|
| A new account-data query shape | the app builder, Publish |
| An outside-app action (Meta, Slack...) | the app's permissions (also listed in the Publish dialog) |
| Messages, money, bulk changes run from the app | the platform's approvals inbox (they arrive as `pending_approval`) |
| WhatsApp login template | Meta approves it (minutes); status via the **template status** check |

## Links that AI tools must open

Some links are read by AI assistants rather than people: the playbook itself, a project's instructions, a shared spec.

- Test every such link **with an AI fetch tool**, not only in a browser. GitHub release downloads (`releases/latest/download/...`) redirect to another host that many AI tools are not allowed to open, so they fail for an agent even though they work for a person.
- Give agents a plain text URL instead (for this repository: the `dist` branch copy of `PLAYBOOK.md`, rebuilt by CI on every push), and keep the release download for people.
- After each release, open the agent link once with an AI tool and confirm it shows the new build date.


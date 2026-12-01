# 03. The build workflow: one round, every time

Every request, small or large, is one **round**. The round keeps the app safe, the history readable and the owner informed.

## The round

```
1. find the app        list_apps (or create_app), then get_instructions once per chat
2. note the ask        note_request: the user's own words, which AI is working, and the plan (CORE section 2)
3. read                list_files, then read_files for EVERY file you will change
4. change              edit_file (a small exact edit) or write_files (a new or fully replaced file)
                       always pass the version you last read
5. build check         every save returns a new version and a check; a failure is the next job
6. look                look_at_app at the END of the work (desktop, then mobile, each role's journey)
7. fix                 what looks wrong; look again until no design issues are left
8. hand over           hand_over: a short plain summary, always the last call, also when stopping early
9. publish             publish_app, only when the user says so, or has given standing approval to publish after you finish:
                       preview first, confirm nobody else published a newer version, publish, then check the live link
```

App Builder refuses changes until `note_request` was called for that app in this round. A new request is a new round.

## Rules inside a round

- **Audit before building.** Read what exists before deciding what to change. Never write over a file you have not read.
- **One change at a time.** Small exact edits (replace one exact piece of text). Rewrite a whole file only when it is new or truly replaced.
- **The last-read version on every save.** If someone else changed the app, the save is refused and you read again. Nothing is overwritten silently.
- **A failed build check comes first.** Fix exactly what it names and save again. Never say "it works" while the check fails.
- **Pictures at the end, not during.** `look_at_app` is slow and heavy for the server. Take it once the work is finished: walk each person's main journey, check the phone size where layout matters, fix every design issue, look again.
- **Behind a sign-in:** pass `test_user` to `look_at_app` (for example `{ "role": "admin" }`, a made-up user that exists only in the picture) and sign in with `steps`, rather than a real account.
- **Links:** every link the app sends people to is checked with `check_url` in the same round.
- **Code belongs in files, not in chat.** Give the user the preview link.

## The hand-over note

Short, plain words. In this order:

1. What now works (screens, saved data, forms).
2. Which sub-account data it reads.
3. Anything invented as a placeholder.
4. What is still open, and what the owner must do (approve a query, connect an app, publish).

Template: `templates/handover-template.md`.

## Publishing

- The default is: publish **only when the user asks** in this conversation. Do not publish just because work is finished, unless they have given **standing approval** to publish after you finish and verify.
- When they have asked, or that standing approval is in place, **always publish** after the work is verified. Do not leave finished work unpublished.
- `get_live_status` says what is live and whether there are unpublished changes. If someone else has already published a newer version, read again, rebase your work if needed, and only then publish.
- `publish_app` **without** `confirm` shows a preview (nothing changes). Show it, get a yes (skip this only when standing approval already covers this round), then call `publish_app` again with `confirm: true`.
- If the answer says sub-account data needs approval, nothing went live: the owner approves the listed queries in the app builder's Publish screen, then you publish again.
- After publishing, open the live link, confirm it returns a normal page (not an error), and that the new bundle is being served. A publish creates a new internal id; tabs left open on the old id get HTTP 423, so the app must reload itself once (`24-self-healing-runtime.md`).

## Rollback

`list_versions` shows history; `restore_version` brings an older version back as a new version. Publishing is separate, so a restore is safe to try in preview first.

## Working with someone else in the app

The owner (or another AI) may change the app between your rounds. That is why every round re-reads files and passes the last-read version. If a save is refused, read again, redo your change on the new text, and continue.

## When the AI has no app builder tools

Do the same steps in the app builder's editor: the **Code** tab to read and edit, **Versions** to go back, **Preview** to look, **Publish** to go live, **Settings** for name, description, variables, web address and permissions. The rules do not change.

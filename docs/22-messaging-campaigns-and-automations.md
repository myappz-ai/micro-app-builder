# 22. WhatsApp campaigns and automations

Goal: the owner sends one WhatsApp message to a whole group (a campaign) and sets up messages that go out by themselves when something happens (an automation), all from inside the app, using the official WhatsApp number of the sub-account.

This doc comes from a live gym app that needed renewal reminders, trial follow-ups, win-back offers and festival campaigns.

## What must exist first

| Need | Why | How to check |
|---|---|---|
| The sub-account's official WhatsApp number is connected | Campaigns and automations send from it | **connection status** for WhatsApp Business. If it is not connected, the app shows the platform's words and a **start connection** link the owner opens |
| WhatsApp credits in the wallet | Every message is charged | **wallet status**; recharge through the wallet link the platform returns |
| Approved message templates | Meta only lets a business start a conversation with an approved template | **list templates**; only status `APPROVED` can be used |

Build the screens anyway and keep the Send and Turn on buttons disabled, with a line that says what is missing. Never show "sent" before the platform says so.

## Templates

- Ship a small **template pack** written for the business (welcome a new lead, follow up a trial, welcome a member, renewal reminder, win-back, class reminder). One button submits the missing ones with **create template** (`submit: true`); Meta usually decides in minutes.
- Use `{{1}}`, `{{2}}` for parts that change per person. `{{1}}` is the first name. Every variable needs an example value, or the submit is refused.
- Category: `UTILITY` for reminders and updates, `MARKETING` for offers. Picking the wrong one gets the template rejected or charged differently.
- Show each template's status (pending, approved, rejected with Meta's reason). A custom template form lets the owner add their own.

## Bulk campaigns: the order that works

1. **Audience from the app's own data.** Build segments the business thinks in: all active members, ending in 7 or 30 days, expired in the last 90 days, active but no visit in 14 days, by plan, by center, open leads, lost leads, everyone. Count the people skipped because they have no mobile number, and say so.
2. **Normalise and dedupe phones** to E.164 (for India: 10 digits become `+91` plus the number). One person once, even if they are both a lead and a member.
3. **create a contact group from people** with that list. It returns the group id.
4. **create a bulk campaign draft** with channel `waba`, the group id, the approved template id and the variable map (for example `{"1": "field:first_name", "2": "fixed:31 Dec"}`).
5. **schedule the bulk campaign** (now, or a date and time in the sub-account's timezone).
6. The send waits for the owner's approval in the platform's approvals inbox. The app shows "Waiting for approval", never "sent".

Show a WhatsApp-style preview with the variables filled in before the owner presses Send, and the cost line ("charged per message from your WhatsApp credits").

After sending: list campaigns with sent, delivered, read, replied and failed counts (**list bulk campaigns**, **bulk campaign stats**), and let the owner open one campaign to see each recipient and any failure reason.

## Automations: tag people, let workflows react

Workflows that start on **a contact gets a tag** are the simplest reliable trigger. The app's job is to put the right tag on the right person at the right moment.

| Moment in the app | Tag (example) | Workflow it starts |
|---|---|---|
| A lead is added at the front desk or on the public page | `lead` | Welcome on WhatsApp, then a call task for the sales desk |
| A trial is booked | `trial` | One day later: follow-up message and a task |
| Someone becomes a member (paid or added by staff) | `member` | Welcome, then a staff alert after 7 days to check in |
| A plan has 7 days left | `renewal-due` | Reminder, wait 3 days, reminder again (allow re-entry with a cooldown) |
| A plan expired | `expired` | Wait 7 days, come-back offer, call task (allow re-entry) |

Rules:

- **Sync into the CRM without blocking the screen.** After a save, **create contact** (the platform matches by phone or email, so it never duplicates) then **add tag**. Run it in the background, never fail the save because the sync failed, and store the returned contact id on the app's row.
- **Prefix tags with the app's short name** so they never collide with tags the business already uses.
- **Ready recipes, one button each.** **create workflow** with trigger `contact_tagged`, the tag, steps (`send_waba`, `delay_duration`, `create_task`, `internal_notification`, `add_tag`), `publish: true` and the sub-account's timezone. A recipe whose WhatsApp template is not approved yet stays disabled and says which template it is waiting for. A `send_waba` step with a missing template fails at creation.
- **A simple builder** for the owner's own workflows: pick the starting tag, add steps top to bottom.
- **Show activity**: recent workflow runs with their status and error, and a pause / turn on switch per workflow (**update workflow status**).
- **Time-based tags need a daily push.** "7 days left" and "expired" are not events. Until the app can run on a schedule, give the owner a "Sync people" screen with one button per group (renewal-due, expired) and ask them to press it once each morning. Say this plainly in the hand-over.
- Never use the unofficial linked-phone text action from an app. It can get the business number banned.

## See also

- Platform actions and approvals: `05-data-layer.md`, `15-verify-and-publish.md`
- Money, staff and HR: `27-money-staff-and-hr.md`
- Case study: `28-case-study-gym-hub.md`

# 01. The platform model and the stack

This playbook is written for **MyAppz App Builder**: an AI assistant reads and edits an app's code through the App Builder MCP connector, every save is compile-checked, `look_at_app` takes a real picture of the app, `publish_app` puts it live, and the app reaches the business's own data and outside apps. The real tool and code names are in "Real names on MyAppz App Builder" below. The method also works on other AI-friendly app builders; see "Using another platform" at the end.

## The model in one picture

```
Platform
  └── Sub-account  = ONE business: its own contacts, deals, payments, forms,
        │            staff, brand, domain and connections
        └── Apps
              ├── App data            the app's own store (collections)
              ├── App users           the app's own sign-in
              ├── Forms               leads into the sub-account's real forms and CRM
              ├── Sub-account data    live, read-only data of the business
              ├── Platform actions    book, add a contact, send a template, publish a page...
              └── Connector Hub       outside apps (ads, chat, email, files, payments...)
```

- A **sub-account is one business**. An app always works for one sub-account, with only its data. Never mix sub-accounts.
- People in a sub-account: owner, admin, staff. An app also has its **own** users, separate from sub-account users.

## Three kinds of link

| Link | For | Rule |
|---|---|---|
| **Editor / preview link** (`<team-domain>`) | The team building the app | Never sent to users |
| **Live link** (`<app-domain>/app/<slug>`) | Users | The one people bookmark; changing the slug breaks shared links |
| **Custom domain** | Users, branded | Connected in the app's settings with a DNS record; test it after verifying |

Never send app users to an editor or an admin dashboard.

## The stack this playbook assumes

App Builder apps use this stack (`get_instructions` lists the exact packages and components):

- React + TypeScript, Tailwind CSS.
- **shadcn/ui** for every control (select, calendar, dialog, sheet, table, tabs, tooltip, sidebar, toast). No native selects, date inputs or raw tables.
- lucide icons, recharts (inside a chart container), sonner toasts, a motion library for small transitions, date-fns, zod, react-hook-form, TanStack Table, react-day-picker.
- Folders: `src/components/` (one component per file), `src/pages/`, `src/lib/` (helpers and data providers).
- The block kit (about 200 blocks: `list_blocks`, `get_block`) is already installed: import each block by its path and never edit kit files. Copy a block into the app with `eject_block` only when you must change it.
- There is no router package: use hash routes (`templates/shell/router.ts`).

### Must-know wiring (shadcn)

- Wrap the app once in `<TooltipProvider>`.
- `<Sidebar>` only inside `<SidebarProvider>`.
- Render `<Toaster />` once, or toasts never show.
- Colours live in **one** place: the theme stylesheet (light and dark tokens). Never hard-code colours elsewhere.

## The app's backend (`import { app } from "@/lib/app"`)

| Call | What it does |
|---|---|
| `app.db.collection(name)` | The app's own store: `insert`, `list({ limit, order })`, `get`, `update`, `remove` |
| `app.forms.submit(formId, answers)` | Sends a lead into the sub-account's forms and CRM (form ids from `list_forms`) |
| `app.auth.signUp / signIn / signOut / user()` | The app's own users; `user()` gives `{ id, email, name, role }` or null |
| `useAccountQuery(spec)` / `app.account.query(spec)` / `app.account.queryMany([...])` | Live, read-only sub-account data (payments, form entries, contacts, staff...) |
| `app.platform.run(action, args)` / `usePlatformAction(action)` | A platform action (book, add contact, send template...), names from `search_actions` |
| `app.platform.run("apps_run_action", { action, arguments })` | A Connector Hub read in an outside app (Meta Ads, Gmail, Slack...) |
| `usePlatformAction("apps_change_data")` then `run({ action, arguments, summary })` | A Connector Hub change in an outside app (the owner approves each action by name) |
| `app.storage.get / set / remove` | Browser storage that never throws (never `localStorage`) |
| `app.track(event)` | Analytics |

Every call can fail; show the platform's own error message to people as is. `get_instructions` has the exact, current list; it wins over this table.

## Real names on MyAppz App Builder

| Job | App Builder MCP tool |
|---|---|
| Rules, packages and components for this chat | `get_instructions` (call first) |
| Find or create the app | `list_apps`, `create_app`, `get_preview_url` |
| Open and close a round | `note_request` (first), `hand_over` (last) |
| Read and change code | `list_files`, `read_files`, `write_files`, `edit_file` (pass `expected_version`) |
| Ready UI | `list_screens`, `list_blocks`, `get_block`, `eject_block` |
| Business data | `list_data`, `describe_data`, `query_data`, `query_many`, `list_forms` |
| App data | `define_collection`, `query_app_data`, `get_storage_usage` |
| Platform actions | `search_actions`, `run_action` |
| Look and check | `look_at_app` (desktop or mobile, `steps`, `test_user`), `check_url` |
| Settings | `set_variable`, `list_variables`, `create_app_admin`, `set_app_login`, `set_app_access_roles`, `create_login_template` |
| Versions and publishing | `list_versions`, `restore_version`, `get_live_status`, `publish_app` |

## Variables and secrets

- **Public variables:** editable, non-secret values (an ad account id, a headline, a support email), read with a fallback in code.
- **Secrets:** keys and passwords, added by the owner only, readable only on the server. Never in browser code, never in a public variable, never in chat.

## Versions

Every save should create a version with a build check. Restoring an old version must be possible without touching what is live; the live link changes only when you publish.

## Using another platform

On another AI-friendly app builder, keep one private add-on file, for example `platforms/<your-platform>.md`, that maps the names above to yours:

- your domains for preview and live links;
- the builder tools (the jobs in "Real names on MyAppz App Builder");
- the data calls (account data, app data, forms, platform actions, Connector Hub read and change, start a connection, connection status);
- where settings live (name, description, variables, secrets, permissions, domains, approvals).

Upload it to the same AI project as `PLAYBOOK.md`; the add-on teaches the AI your platform's words.

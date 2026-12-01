# 08. UI and UX design

The bar: an app people would pay for, not a template. This doc has three parts. **Shared** rules apply everywhere. **Part A** is for work apps (dashboards, lists, forms, portals people sign in to): the default for almost every brief. **Part B** is for marketing pages (a public home or landing page), where the design bar is different. Do not apply Part B to work screens: work comes first there, motion stays small.

# Shared

## Look and theme

- **One place for colour:** `src/index.css`, light in `:root`, dark in `.dark`. Start from a preset in `src/themes/` (neutral, signature, universe, corporate, editorial, bold, soft, night) and adjust tokens. Never put colours anywhere else; use tokens like `bg-background`, `text-muted-foreground`, `border`, `bg-primary`.
- **Pick a direction for this business** and commit: type pairing, palette (one dominant family, one accent doing real work), spacing rhythm, one signature element.
- Avoid the AI-default looks: cream + serif + terracotta, near-black + acid accent, reflex indigo/violet.
- For the kind of business, start from [doc 31](31-industry-look-and-feel.md). Palettes there are starting points, not official brand colours. The client's brand always wins. Never a generic purple "AI template" look.
- Example (Ads Hub, see the appendix): the "signature" preset. Plum primary `#7A2E5C`, gold accent `#F2A93B`, dark ink `#1A1620` for bands, Space Grotesk headings and numbers, Inter body, 16 px radius, 24 px cards.

## Components

- **shadcn/ui only.** Select, Calendar, Popover, Dialog, Sheet, Table, Tabs, Tooltip, Sidebar, Toggle group, Badge, Skeleton, Sonner. Never native selects, date inputs or raw tables; the build check refuses them.
- `Command` only inside a Popover or Dialog, never open in the page.
- **Ready blocks first** (the kit's ~200 blocks and 21 screens), your own components for the rest, eject a block only to change it.
- Icons: lucide-react. No emoji in the UI.

## Copy

Plain words, written for this business. Say what the thing does and what to do next. No jargon, no internal tool or vendor names (always "Connector Hub"). No em dashes in materials written for the owner.

## The design check after every look

1. Spacing rhythm on a 4/8 px scale; equal gaps in a row.
2. Padding p-4 to p-6 in cards; no text near an edge.
3. Nothing cut off; no short label broken onto two lines; big numbers fit their card.
4. Contrast at least 4.5:1, also on hover and focus.
5. Dark mode reads well everywhere.
6. Every data block has its four states.
7. Motion alive but calm.
8. Phone width: nothing scrolls sideways, nothing overlaps.

# Part A. Work apps (the default)

## The app shell: navigation and layout

Every work app has this frame (CORE section 1). Ready code: `templates/shell/AppShell.tsx`; kit blocks: `list_blocks { group: "layout" }` (`sidebar`, `sidenest`, `nav`, `account`, `bell`, `cmdk`, `tabbar`).

- **Side menu** with grouped navigation, collapsible to icons, a sheet on phones; only the screens the person's role may open.
- **Top bar:** current page title, the page's main action, search when there is a lot to find, a notification bell when the app has events, the account menu (profile, settings, sign out).
- **Phone tab bar** with the 3 to 5 most used screens, plus "More" for the rest of the menu.
- **Dashboard home** as the first screen after sign-in: key numbers, today's work, what needs attention, the main action.
- A **badge** on a menu item when something needs attention.
- A thin progress bar under the header while fresh numbers load in the background.
- Hash routes (`#/overview`) so links and back/forward work; old links redirect after pages merge.
- Merge thin pages into tabs on one page rather than many near-empty pages.

How Ads Hub applied it (a dashboard over ad and sales data):

- **Sidebar** sections Performance, Ads, Setup.
- A **badge** on the Connectors item when something needs attention.
- **Sticky header:** current page title, project tag, **date range picker defaulting to Today**, sync status and Sync now, dark mode toggle.
- Old links redirected after pages merged (`#/event` → `#/bf`).

## Every data block has four states

1. **Loading:** a skeleton, at most about 8 seconds, then the error state. Never an endless spinner or an endless grey skeleton.
2. **Empty:** one friendly sentence and the next step ("No sessions yet. Upload the Zoom report after the webinar.").
3. **Error:** the platform's own words and a Try again. Keep the last numbers on screen if there are any. Failed reads retry on their own through the app's one request gate: at most 2 times, with backoff and jitter, and the whole app pauses on "Too many requests" (honouring `Retry-After`). Never a fixed retry timer per section. See `29-rate-limits-and-request-budget.md` and `24-self-healing-runtime.md`.
4. **Content.**

## Numbers

- Compact money per currency on cards (`₹65.8K`, `₹2.07 Cr`, `$4.96M`), full value underneath in small text.
- Never a number that cannot be right (a rate over 100%, a negative count). Check the maths or leave it out.
- Never ₹0 or an empty chart when the truth is "not connected" or "failed". Show a dash and the reason.
- Never add two currencies together.
- Tabular numbers (`tabular-nums`) where numbers change in place.

## Feedback and motion

- Every action shows busy, success and error states. Toasts for results (`sonner`), with an action button where useful ("Copy").
- Page entrances `animate-in fade-in slide-in-from-bottom-2`; transform and opacity only; respect `prefers-reduced-motion`.
- No remount on refresh: what is on screen stays while new numbers load.
- Show save state ("Saving...", "Saved") and ask before leaving unsaved changes.

## Lists and tables

Search, status chips, sort, clickable rows, one "..." menu per row. Long names truncate with the full text in a tooltip. Wide tables scroll inside their own box. Export to CSV where the owner needs it (`14-imports-exports.md`).

# Part B. Marketing pages and member apps

## The design bar for marketing pages

When the screen's job is to **persuade** (a public home page, a landing page, a programme page), the bar is a page that could not pass for a purchased theme:

- **Direction from this brief:** one feeling for the product; a palette, type pairing, layout system and one signature element that fit this business and no other. If the design could swap briefs with the last one you made, choose again.
- **Story:** a strong hero (eyebrow, one big headline, one short line, the main button), then sections that each have a different shape: what it is, how it works, proof, offer, questions, the final call to action. Never three identical icon cards.
- **Proof is real:** the business's real customers, numbers and testimonials, or no proof section. Never an invented logo wall or made-up quotes.
- **Images:** the business's own photos (from its site or the owner), or visuals drawn in code (mockups, charts, boards). Never stock placeholders, never dead image links. A work app needs no decorative images at all.
- **Motion:** a few purposeful moments (an entrance, discovery while scrolling, one signature moment), transform and opacity only, `prefers-reduced-motion` respected, nothing blocks reading or clicking.
- **Type and rhythm:** a real display and body pair; generous section spacing; one accent colour doing real work.

## Member apps (public website plus a signed-in area)

A public website plus a signed-in member area has a different job from a work dashboard:

- The public homepage's main button should be the lowest-friction free entry, not only an enquiry form (`26-mobile-pwa-and-embedded.md`).
- Hide filter bars when there are only a few items (for example three or fewer).
- Use a compact composer that expands on tap, not a large empty box.
- Deep screens get one crisp title and a header back chevron.
- Sign-up and login on a phone need a branded hero, not a bare form (`10-auth-and-access.md`, `26-mobile-pwa-and-embedded.md`).

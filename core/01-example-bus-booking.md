# Worked example: "Build me a bus booking app"

This is what the feature expansion in CORE section 2 looks like for a one-line brief. Copy the shape for any brief: people, features, screens with nav placement, data, done. The code in `templates/shell/` (App.tsx, AppShell.tsx, Dashboard.tsx) is this example's shell and home screen.

Assumptions stated, not asked: one bus operator (the sub-account) running intercity routes; passengers book online and pay online; staff work the counter and the buses. Ask only if a wrong guess would break the business (for example, if they only want an internal tool with no online booking).

## 1. People

| Person | Signs in? | Main journey |
|---|---|---|
| **Owner / admin** | Yes (`create_app_admin` for the first one) | Sets up routes, fares and buses; schedules trips; watches bookings, seats and money; handles refunds; reads reports |
| **Counter staff** | Yes, role `staff` | Books walk-in passengers, takes payment, prints or sends the ticket, changes or cancels a booking |
| **Conductor** | Yes, role `staff` | Opens today's trip, sees the passenger list and checks people in |
| **Passenger** | No account needed | Searches a route and date, picks seats, pays, gets the ticket on WhatsApp or email, can look up and cancel the booking |

## 2. The bar

People know redBus, AbhiBus and airline apps: search by from, to and date; a seat map; a clear fare; pay in two taps; the ticket arrives at once; cancellation rules shown before paying. Meet that bar with fewer steps.

## 3. Features (22)

| # | Feature | Source |
|---|---|---|
| 1 | Routes with stops and fares | App data (`routes`) |
| 2 | Buses with seat layout (seater, sleeper) | App data (`buses`) |
| 3 | Trip schedule (route + bus + date + time), repeat daily or weekly | App data (`trips`) |
| 4 | Public search: from, to, date | Public page, app data |
| 5 | Seat map with taken seats live | App data (`bookings` per trip) |
| 6 | Passenger details form | App data, plus a contact through `search_actions` ("add contact") |
| 7 | Online payment | Platform payment link or checkout (`search_actions` "payment link") |
| 8 | Ticket confirmation page with a booking code | Public page |
| 9 | Ticket on WhatsApp or email | Platform template or workflow (`search_actions` "send whatsapp") |
| 10 | Reminder before departure | Platform workflow (not an app timer) |
| 11 | Find my booking (code + phone) and cancel within the rules | Public page |
| 12 | Refunds by the owner | Platform action, owner approves |
| 13 | Counter booking for walk-ins, cash or UPI | Staff screen |
| 14 | Change seat or date | Staff screen |
| 15 | Passenger list per trip, check-in | Conductor screen |
| 16 | Dashboard: today's bookings, seats sold, revenue, waiting for payment, today's departures | Home |
| 17 | Bookings list: search, status chips, date filter, export CSV | List screen |
| 18 | Passengers list with history | List screen |
| 19 | Reports: revenue by route and day, occupancy per trip, cancellations | Reports screen |
| 20 | Staff and roles | Settings, platform users |
| 21 | Cancellation rules and business details | Settings, public variables |
| 22 | Notifications: new booking, payment failed, trip nearly full | Top bar bell |

## 4. Screens and navigation

Desktop side menu (sections) and phone tab bar (the 4 marked **tab**). Detail and form screens open from their list.

| Nav section | Screen | Route | Roles | Tab |
|---|---|---|---|---|
| (top) | Dashboard | `#/` | admin, staff | tab |
| Operations | Bookings (list) | `#/bookings` | admin, staff | tab |
| | Booking detail (change, cancel, resend ticket) | `#/bookings/:id` | admin, staff | |
| | New booking (counter) | `#/bookings/new` | admin, staff | |
| | Trips (list and calendar) | `#/trips` | admin, staff | tab |
| | Trip detail: seat map, passenger list, check-in | `#/trips/:id` | admin, staff | |
| | New trip / repeat schedule | `#/trips/new` | admin | |
| | Routes and fares | `#/routes` | admin | |
| | Buses and seat layouts | `#/fleet` | admin | |
| | Passengers (list and history) | `#/passengers` | admin, staff | tab |
| Business | Reports | `#/reports` | admin | |
| | Settings: business, cancellation rules, staff and roles, notifications | `#/settings` | admin | |
| Account menu | Profile, sign out | `#/profile` | admin, staff | |
| Top bar | Notifications | `#/notifications` | admin, staff | |
| Public (no shell, no sign-in) | Search, results, seat pick, passenger details, pay, ticket | `#/book`, `#/book/:tripId`, `#/ticket/:code` | everyone | |
| Public | Find my booking, cancel | `#/my-booking` | everyone | |

That is 18 screens. All of them are the definition of done.

## 5. Data

| Collection | Access (`define_collection`) | Why |
|---|---|---|
| `routes`, `buses`, `trips`, `settings` | `public` | Passengers read them on the public pages; staff screens change them. Several admins edit them, so use the append-only pattern in doc 05 (`public` rows can usually be changed only by the visitor who created them) |
| `seats_taken` | `public` | One row per sold seat (trip, seat number, booking code), **no names or phones**, so the public seat map can show taken seats |
| `bookings` | decide with care | Holds passengers' names and phones, so it must not be readable by everyone. `owner` rows are scoped to the browser visitor, so staff would not see them all. Prefer a platform module for the booking record if `search_actions` finds one (bookings, contacts, payments); otherwise state the trade-off in the plan and in `hand_over` |

Money, contacts and messages go through platform actions found with `search_actions`, so payments land in Finance and passengers in the CRM. Check the access rules in doc 05 before you decide; if the platform has a booking module that fits (`search_actions` "booking"), prefer it and say so in the plan.

## 6. Build order

1. `note_request` with sections 1 to 5 in short lines.
2. `define_collection` for each collection; prove one insert and one read with `query_app_data`.
3. Shell: `templates/shell/` into `src/` (App.tsx, components/AppShell.tsx, lib/router.ts, lib/gate.ts from `templates/request-gate.ts`), theme into `src/index.css`.
4. Dashboard (`templates/shell/Dashboard.tsx`), then each list screen with its detail and form screens, then the public booking flow, then reports and settings.
5. `look_at_app`: admin journey (dashboard, new trip, bookings, a booking's detail), staff journey (counter booking), passenger journey (search to ticket, signed out), on desktop and mobile.
6. `check_url` on the public booking link and any payment link; `hand_over` listing the 22 features and 18 screens.

## What the bare version looks like (do not ship this)

One page with a form that saves a booking into `app.db`, no menu, no dashboard, no roles, no seat map, no payment, no ticket. It "works", and it is a demo, not an app. If your plan has fewer than 10 screens for a brief like this, go back to section 2 of CORE.

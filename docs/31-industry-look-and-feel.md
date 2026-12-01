# 31. Industry look and feel

Use this when you pick a design direction in the plan (CORE section 4 and the first-prompt PLAN step). It is a starting point for 30 kinds of business, drawn from common patterns on well-known products and from public UI work (Dribbble, Behance, Mobbin, Awwwards and live brand sites).

**The client's brand always wins.** If they give a logo, colours, fonts or a screenshot, rebuild the theme tokens from that. Never force a generic purple "AI template" look. Never copy a brand's logo, photos or other assets. The palettes below are **suggested starting points**, not official brand colours, and must not be presented as such.

Put the chosen tokens once in `src/index.css` (start from a preset in `src/themes/`). Fonts listed are on [Google Fonts](https://fonts.google.com). After you pick a direction, use it on every screen.

Each industry is compact: palette, type, layout, imagery, signature patterns, what to avoid, and two or three names to look at.

## Clinic and dental

- **Palette (starting points):** navy `#1B4B5A`, soft teal `#2A9D8F`, warm paper `#F7F4EF`, ink `#1C2426`, alert rose `#C23B4C` (errors and urgent only).
- **Type:** Source Serif 4 for titles, Source Sans 3 for UI and forms.
- **Layout:** calm and uncluttered; more space than a hospital system; large type for older patients.
- **Imagery:** the practice's own photos, or none. Simple line icons for tooth, chair, calendar. No stock "smiling stethoscope" galleries.
- **Signature patterns:** appointment slot grid; clinician cards with the next open slot leading the card; treatment-plan timeline; today's chair board for the front desk.
- **Avoid:** harsh red as a brand colour; clutter; tiny tap targets on booking grids.
- **Look at (names only):** Zocdoc, Practo, CareStack.

## Hospital

- **Palette (starting points):** deep navy `#0B3A5B`, trust blue `#1D6A9A`, white `#FFFFFF`, slate `#334155`, success green `#2F7D4A`.
- **Type:** IBM Plex Sans throughout (tabular figures for results and bed numbers). IBM Plex Serif only for long patient-facing letters.
- **Layout:** denser than a clinic. Clear department wayfinding. Distinct visual density for staff boards vs patient pages.
- **Imagery:** wayfinding icons, department pictograms, none or few photos on clinical screens.
- **Signature patterns:** ward or bed board; department directory; visit or pass flow; results list with reference ranges.
- **Avoid:** cartoon illustration on results; decorative script; mixing patient and staff chrome in one layout.
- **Look at (names only):** Cleveland Clinic, Apollo Hospitals, NHS App.

## Doctors (solo and specialist practice)

- **Palette (starting points):** calm teal `#0F6E6B`, sand `#F3EDE3`, charcoal `#1F2933`, one gold accent `#C4A35A` used sparingly.
- **Type:** Lora for the doctor's name and article titles, Outfit for the UI.
- **Layout:** profile-led, then the next available slot. Short booking path (aim for a few taps).
- **Imagery:** the doctor's own portrait if they provide one; otherwise typography and a simple mark.
- **Signature patterns:** doctor profile with credentials; next-slot on the card; video-consult waiting room kept visually quiet; notes and prescription on the visit.
- **Avoid:** five-step booking; noisy chrome on the video room; stock portraits.
- **Look at (names only):** Doctolib, Teladoc, Practo.

## Pharmacy

- **Palette (starting points):** pharmacy green `#1F7A4D`, white `#FFFFFF`, ready-amber `#D97706`, ink `#143024`.
- **Type:** DM Sans headings, Inter body and labels.
- **Layout:** status-first: a prescription should show "received / in progress / ready / collected" at a glance.
- **Imagery:** pack shots only when the pharmacy provides them; otherwise typographic medicine cards. Icons for dose, refill, pickup.
- **Signature patterns:** prescription status tracker; refill reminder; medicine card with dose and directions; pickup vs delivery toggle.
- **Avoid:** making pills look like sweets; hiding expiry or Rx status; low-contrast "ready" labels.
- **Look at (names only):** Apollo Pharmacy, Boots, Walgreens.

## Supermarket and grocery

- **Palette (starting points):** forest `#1F6B3A`, leaf `#3D9B4F`, harvest gold `#E8A317` for offers, cream `#F6F8F2`, ink `#14261A`.
- **Type:** DM Sans for titles and prices, Inter for the rest. Tabular figures for prices.
- **Layout:** dense product grid, 8 px rhythm, a persistent cart bar on phones. Photos and prices do the talking.
- **Imagery:** product photography on a clean field; category icons that stay in one style.
- **Signature patterns:** category rail; product grid with quantity stepper; sticky cart bar or drawer; offer chips that do not drown the price.
- **Avoid:** muddy food photos; rainbow offer badges; small "Add" targets.
- **Look at (names only):** Instacart, BigBasket, Blinkit.

## Restaurant and food delivery

- **Palette (starting points):** tomato `#D22630`, charcoal `#1A1A1A`, cream `#FFF8F3`, herb `#2E7D4F`, rating green `#267E3E`.
- **Type:** Plus Jakarta Sans or Inter, heavy weights for restaurant and dish names, muted meta lines.
- **Layout:** photo-led cards, dense menus, one clear ADD action per row.
- **Imagery:** the kitchen or restaurant's own food photos. Veg and non-veg marks must stay readable (a legal need in some regions).
- **Signature patterns:** restaurant and dish cards with photo and rating pill; ADD on the row; cart drawer; live order tracking.
- **Avoid:** pale text on food photos; a different button style on every menu section.
- **Look at (names only):** Zomato, Swiggy, DoorDash.

## Cafe

- **Palette (starting points):** espresso `#3C2A21`, foam `#F6EFE7`, caramel `#C4843A`, leaf `#5B7A4A`.
- **Type:** Fraunces for the cafe name and drink titles, Nunito Sans for the menu and forms.
- **Layout:** a readable menu first, then order-ahead and pickup time. Quiet, warm, not neon.
- **Imagery:** the cafe's own cups and rooms if they have photos; otherwise a typographic menu.
- **Signature patterns:** menu by category (coffee, food); order-ahead with a pickup slot; loyalty stamp card; hours and location.
- **Avoid:** energy-drink neon; thin script as body text; hiding allergens in pale grey.
- **Look at (names only):** Starbucks, Blue Bottle, local specialty cafe sites the owner already likes.

## Aviation and airline

- **Palette (starting points):** sky `#0B4F8A`, fuselage `#E8EEF4`, night `#0B1C2C`, cabin gold `#C9A227` (optional), alert `#C0392B`.
- **Type:** IBM Plex Sans, tabular figures for times, gates and flight numbers.
- **Layout:** search first, then a scannable results column where time and price are the largest facts. High contrast for use in bright light.
- **Imagery:** route diagrams, airline marks the carrier already uses, boarding-pass structure. Hero skies only on marketing pages.
- **Signature patterns:** from / to / dates search; fare-family columns; itinerary timeline; seat map; boarding pass or QR.
- **Avoid:** decorating times; low-contrast gates; a pretty map that hides the flight number.
- **Look at (names only):** Emirates, Singapore Airlines, Cleartrip.

## Travel and hotel

- **Palette (starting points):** deep teal `#0E6B6A`, sand `#F3E6D4`, terracotta `#C15B3A`, ink `#1A2A2A`.
- **Type:** Newsreader for property names, Source Sans 3 for filters, prices and forms.
- **Layout:** photo-led cards, a map beside the list on desktop, a clear price breakdown before pay.
- **Imagery:** the property's own rooms and place photos. Never watermarked stock rooms.
- **Signature patterns:** property cards; date range and guests; map plus list; amenity chips; booking summary with taxes unbundled.
- **Avoid:** fake "sold out" urgency; tiny light-grey prices; auto-playing video in results.
- **Look at (names only):** Booking.com, Airbnb, MakeMyTrip.

## Astrology

- **Palette (starting points):** midnight `#16122A`, dusk lilac `#6B5B95`, star gold `#D4B15A`, parchment `#F6F0E6`.
- **Type:** Cormorant Garamond for reading titles, Nunito Sans for the UI and birth form.
- **Layout:** one quiet reading card at a time. Charts need room; do not cram a wheel into a tight card.
- **Imagery:** simple line charts or house lists; a restrained star motif. Not a neon galaxy wallpaper behind text.
- **Signature patterns:** birth-detail form; daily reading card; chart wheel or house list; reminders for dates the person opted into.
- **Avoid:** gold text on gold; unreadable decorative fonts; UI copy that states scientific certainty.
- **Look at (names only):** Co-Star, The Pattern, AstroSage.

## Finance and banking

- **Palette (starting points):** navy `#0B1F33`, paper `#F5F7FA`, positive `#1F7A4D`, negative `#B42318`, one calm teal accent `#0E7C7B`.
- **Type:** IBM Plex Sans, tabular figures for every amount.
- **Layout:** the balance is the hero; the transaction list is grouped by day; movement actions are obvious and few.
- **Imagery:** almost none on money screens. Card art only if the institution already has it.
- **Signature patterns:** balance hero; day-grouped transactions; send or request money; card controls (freeze, limits).
- **Avoid:** rainbow charts; script type on amounts; a red brand colour that also means error; default purple.
- **Look at (names only):** Monzo, N26, HDFC Bank.

## Insurance

- **Palette (starting points):** navy `#12345A`, trust blue `#2B6CB0`, calm green `#2F7D4A`, paper `#F7F8FB`.
- **Type:** Source Serif 4 for policy titles, Source Sans 3 for forms and claims.
- **Layout:** policy status and renewal date first; claims as a timeline; quotes as a comparison table.
- **Imagery:** simple shield or document icons; the insurer's own photography on public pages only.
- **Signature patterns:** policy cards with status and renewal; claims timeline; quote comparison; document upload with clear types.
- **Avoid:** playful illustration on a claim; hiding exclusions in pale grey; a "fun" tone on denials.
- **Look at (names only):** Policybazaar, Lemonade, LIC.

## Fintech

- **Palette (starting points):** ink `#0A2540`, mist `#F6F9FC`, one precise accent (a mid indigo `#3B5BDB` or cyan `#0E8FBE`, only if the client has no brand colour), success `#0F766E`.
- **Type:** Inter for UI, IBM Plex Mono for amounts, ids and logs.
- **Layout:** editorial calm, lots of air, tables that export, status that is typographic not noisy.
- **Imagery:** product diagrams drawn in code; no decorative credit cards.
- **Signature patterns:** payouts or ledger table; payment status; a short confirm step; an audit or activity log.
- **Avoid:** default violet "because payments UIs look like that"; skeuomorphic cards; 12-colour graphs.
- **Look at (names only):** Stripe, Razorpay, Cash App.

## Education, LMS and coaching

- **Palette (starting points):** ink `#1E293B`, chalk `#F8FAFC`, progress teal `#0F766E`, highlight `#F59E0B` used sparingly.
- **Type:** Source Serif 4 or Literata for lesson titles, Source Sans 3 for the UI (readable for long sessions).
- **Layout:** the next lesson is obvious. Curriculum as a list, not a maze of badges.
- **Imagery:** the teacher's or school's own materials; simple progress marks.
- **Signature patterns:** course curriculum list; lesson player with notes; assignment and grade table; cohort calendar.
- **Avoid:** childish clip-art on adult coaching; gamification that hides "what is next".
- **Look at (names only):** Coursera, Teachable, Unacademy.

## Preschool

- **Palette (starting points):** lagoon `#1A6B6A`, gold buttons `#E2B11A` with dark text, leaf `#3E8C4A`, white `#FFFFFF`, coral `#E07A5F` sparingly.
- **Type:** Fredoka for headings, Mulish for body at 16 px or larger.
- **Layout:** large targets for parents on a phone, one child's day on one timeline, a denser register for teachers.
- **Imagery:** the centre's own photos, only with the consent process they already use. No random stock children.
- **Signature patterns:** the child's day timeline (meals, naps, photos); pickup authorisation; room register; fees.
- **Avoid:** cream on cream; script fonts; decorating safety notices.
- **Look at (names only):** Brightwheel, HiMama, Famly.

## Real estate

- **Palette (starting points):** ink `#1C1917`, warm white `#FAF7F2`, clay `#9A4F2C`, sage `#4F6F5A`, a thin gold line `#C6A05A`.
- **Type:** Fraunces or Playfair Display for listing titles, Inter for facts, filters and forms.
- **Layout:** the photo and the key facts (beds, baths, area, price) lead. Map beside the list on desktop.
- **Imagery:** the listing's own photos, in a consistent aspect. No watermarked stock interiors.
- **Signature patterns:** listing grid; fact row; map plus list; enquiry form; visit scheduler.
- **Avoid:** fake luxury ornament; tiny light-grey prices; auto-playing walkthroughs in the grid.
- **Look at (names only):** Zillow, MagicBricks, Houzz.

## Legal

- **Palette (starting points):** midnight `#121826`, parchment `#F4EFE6`, brass `#B08D57`, a deadline red used only for due dates.
- **Type:** Libre Baskerville for matter titles, Source Sans 3 for the UI.
- **Layout:** serious and quiet. Matter files, dates and documents must scan like a well-kept folder, not a lifestyle site.
- **Imagery:** almost none. No gavel clip-art.
- **Signature patterns:** matter file; hearing and deadline calendar; time and billing; document list with types.
- **Avoid:** comic typography; low-contrast contracts; decorating court dates.
- **Look at (names only):** Clio, PracticePanther, MyCase.

## Fitness and gym

- **Palette (starting points):** graphite `#111827` with a single energy accent (lime `#C5F24E` or coral `#E23B3B`) and white text, or a light ink-and-red system if the gym is already bright. Client brand first.
- **Type:** Outfit for headings, Inter for schedules and forms.
- **Layout:** the timetable is the product. Book, waitlist and check-in should be possible in a few taps.
- **Imagery:** the gym's own floor and coaches. Dark photos need a scrim behind type.
- **Signature patterns:** class timetable; book and waitlist; front-desk check-in; membership status; trainer cards.
- **Avoid:** default purple fitness gradients; skinny type on dark photos; hiding expiry of a plan.
- **Look at (names only):** Mindbody, Peloton, Cult.fit.

## Salon, spa and beauty

- **Palette (starting points):** blush `#E8B4B8`, charcoal `#2A2423`, ivory `#F8F4F0`, sage `#6B8F71`.
- **Type:** Cormorant Garamond for service names, Outfit for the booking UI.
- **Layout:** service, duration, price and the stylist, then a clear slot grid.
- **Imagery:** the salon's own work (with client consent). No generic "perfect model" stock if that is not the brand.
- **Signature patterns:** service menu with duration and price; stylist picker; calendar slots; a gallery only of their own work.
- **Avoid:** pale blush text; tiny slot chips; auto-playing before-and-after reels that cannot be stopped.
- **Look at (names only):** Fresha, Vagaro, Booksy.

## Fashion and e-commerce

- **Palette (starting points):** black `#111111`, white `#FFFFFF`, warm grey `#F5F5F3`, plus at most one seasonal accent from the client's line.
- **Type:** Newsreader or Playfair Display for look titles, Inter for price, size and checkout.
- **Layout:** editorial merchandising, generous photos, a quiet grid, a sticky add-to-bag.
- **Imagery:** product photography on a clean field. Crop so the garment is readable.
- **Signature patterns:** lookbook or product grid; size and colour swatches; sticky add-to-bag; a short checkout.
- **Avoid:** cluttered sale stickers; noisy autoplay; type that sits on busy prints without a scrim.
- **Look at (names only):** Farfetch, Zara, Myntra.

## Jewellery and gems

- **Palette (starting points):** night `#1A1423` or deep green `#14261C`, gold `#C9A84C`, ivory `#F7F1E5`. Let the stones supply colour in photos, not in the chrome.
- **Type:** Cormorant Garamond for piece names, Inter or Josefin Sans for details and checkout.
- **Layout:** one piece, one quiet field, details (metal, carat, size) close to the photo. Room to book a try-on.
- **Imagery:** the jeweller's own photography. No sparkle overlays on the UI.
- **Signature patterns:** product on a quiet field; metal and size details; try-on or appointment; certificate and invoice.
- **Avoid:** rainbow gem gradients; busy sparkle textures; tiny metal-colour labels that fail contrast.
- **Look at (names only):** Mejuri, Tanishq, Cartier (as a look reference only).

## Automotive

- **Palette (starting points):** asphalt `#1C1C1C`, signal red `#E11D2E` or amber `#F5A623` as the single accent, silver `#EEF0F2`, white cards.
- **Type:** Barlow or IBM Plex Sans, tabular figures for year, km, price and specs.
- **Layout:** inventory first: photo, price and three specs. Compare sits next to the list.
- **Imagery:** the seller's own vehicle photos. Do not set white text directly on a light car photo.
- **Signature patterns:** inventory grid with key specs; compare; test-drive booking; service history.
- **Avoid:** chrome textures; unreadable type on photos; hiding fees until the last step.
- **Look at (names only):** CarGurus, Spinny, Tesla (product site, as a look reference).

## Logistics, transport and bus booking

- **Palette (starting points):** transit blue `#0B5CAB`, night `#102033`, amber `#F0A202`, paper `#F4F7FB`.
- **Type:** IBM Plex Sans, tabular figures for times, seats, PNR and tracking numbers.
- **Layout:** search, then results where departure time, duration and price column-align. Seat maps need large, labelled seats.
- **Imagery:** simple vehicle or route icons. Live maps only when they help, not as decoration.
- **Signature patterns:** route search; results with time, duration and price; seat map; ticket or PNR; live tracking.
- **Avoid:** tiny departure times; a decorative map that hides the platform or gate; colour-only seat status without a label.
- **Look at (names only):** redBus, AbhiBus, Delhivery.

## Construction

- **Palette (starting points):** safety orange `#E35B1E`, ink `#1C1917`, concrete `#E7E5E4`, warning yellow `#F5C518` with dark text.
- **Type:** Oswald or Barlow Condensed for short titles, Inter for logs and forms.
- **Layout:** a site board that shows status, overdue items and today's work. Punch lists must be thumb-friendly on site.
- **Imagery:** the project's own site photos; drawing thumbnails for document sets. No clip-art hard hats.
- **Signature patterns:** project status board; daily log; punch list; drawing and document set; crew roster.
- **Avoid:** orange as body text; light grey for safety issues; pretty dashboards that hide overdue work.
- **Look at (names only):** Procore, Autodesk Construction Cloud, Fieldwire.

## HR and recruitment

- **Palette (starting points):** navy `#16324F`, white `#FFFFFF`, teal action `#1F7A6C`, slate `#475569`.
- **Type:** Plus Jakarta Sans for headings, Inter for tables and forms.
- **Layout:** the pipeline is the centre: columns by stage, a job req, a calendar for interviews.
- **Imagery:** almost none. Initials or the candidate's own photo if they provided one.
- **Signature patterns:** candidate kanban; job requisition; interview calendar; offer status.
- **Avoid:** confetti on rejections; pale stage chips that fail contrast; hiding the current stage.
- **Look at (names only):** Greenhouse, Lever, Naukri.

## SaaS and B2B dashboards

- **Palette (starting points):** canvas `#F4F5F7`, ink `#111827`, borders `#E5E7EB`, one accent from the client's brand (fallback teal `#0F766E` only if they have none).
- **Type:** Inter or IBM Plex Sans. Tabular figures for KPIs.
- **Layout:** the app shell from `templates/shell`, a KPI row, then a filterable table. Empty states should teach the next action.
- **Imagery:** none required. Charts use a short, consistent colour set, not twelve competing series.
- **Signature patterns:** side menu and top bar; 4 to 6 key numbers; filterable table with export; command-style search; empty states with one primary action.
- **Avoid:** generic purple gradients; dense tables with no export or row hover; decorative empty illustrations that hide the next step.
- **Look at (names only):** Linear, Notion, Stripe Dashboard.

## NGO and nonprofit

- **Palette (starting points):** deep green `#0F4C3A` or wine `#7A1F2B` (pick one family), warm paper `#F8F4EC`, gold `#C4A35A` sparingly, ink `#1A1A1A`.
- **Type:** Lora for campaign titles, Source Sans 3 for the donation flow and reports.
- **Layout:** the cause, the amount, the impact, then a short donate or volunteer path. Receipts must be easy to find.
- **Imagery:** the organisation's own work. No "poverty" stock photography.
- **Signature patterns:** campaign cards; donation flow with a clear amount; impact numbers; volunteer signup; receipts.
- **Avoid:** hiding fees; flashy "buy now" energy on donate; imagery the organisation did not supply.
- **Look at (names only):** Charity: Water, GiveIndia, UNHCR.

## Events and wedding

- **Palette (starting points):** ivory `#FBF7F0`, ink `#2C1810`, rose `#B76E79`, botanical green `#3F6B4B`, gold line `#C6A15B`.
- **Type:** Cormorant Garamond for the event name, Nunito Sans for schedule and RSVP. A script face only for a monogram, never for body text.
- **Layout:** a calm landing, a readable schedule, a short RSVP. Tickets or seating need large names and numbers.
- **Imagery:** the couple's or organiser's own photos. No generic floral stock if they have their own.
- **Signature patterns:** event landing; schedule; RSVP form; tickets or seating; gallery.
- **Avoid:** unreadable script on body copy; pale pink text; auto-playing music the host cannot mute.
- **Look at (names only):** The Knot, WedMeGood, Eventbrite.

## Agriculture

- **Palette (starting points):** soil `#5C3B1E`, crop green `#2F6B3A`, sky wash `#E8F1E8`, sun `#E6B325` (not for text), ink `#1A241A`.
- **Type:** Nunito Sans or Mukta for the UI, Source Serif 4 for report titles.
- **Layout:** fields and lots as a list first, then the season calendar and stock of inputs. Usable in bright outdoor light: high contrast, large targets.
- **Imagery:** the farm's own fields and lots if they have photos; simple crop and weather icons otherwise.
- **Signature patterns:** field or plot list; season calendar; input and inventory; advisory or weather; procurement lots and quotes.
- **Avoid:** cartoon animals as the whole identity; small text on aerial photos; low-contrast green-on-green.
- **Look at (names only):** John Deere, CropIn, Farmers Business Network.

## Manufacturing and B2B wholesale

- **Palette (starting points):** steel `#2C333A`, signal blue `#1D4E89`, shop-floor grey `#F3F4F6`, warning amber `#D97706`.
- **Type:** IBM Plex Sans for the UI, IBM Plex Mono for SKUs and part numbers.
- **Layout:** a catalog that works like a expert tool: filters, specs, MOQ, lead time, a quote basket. Not a fashion storefront.
- **Imagery:** the manufacturer's own product photos and datasheet thumbnails.
- **Signature patterns:** SKU table with specs; MOQ and price breaks; quote or RFQ basket; order and shipment status; invoice.
- **Avoid:** consumer-fashion layouts for industrial SKUs; hiding lead times; part numbers in a decorative font.
- **Look at (names only):** Alibaba.com, IndiaMART, typical manufacturer catalogs with RFQ (not a consumer checkout).

# 27. Money, staff and HR inside an app

Goal: take payments in the app, give staff their own limited view, and run day-to-day HR (attendance, leave, payroll) when the platform's HR modules are not open to apps.

These lessons come from a live gym app with an owner, front-desk staff, trainers and members.

## Taking payments with orders

1. Sell **Finance products** of the sub-account (read their ids, names and prices; never invent a price). If a plan has no product yet, the owner creates one from the app's Plans screen with **create product**, and the app stores the product id on the plan.
2. Save the app's own **order** first (`orders` collection: who, which plan, product id, `status: "unpaid"`).
3. Call **pay** with the product line(s), the customer's name, email and phone, and a link to that order row. The platform prices every line on the server: never pass an amount, never add tax or fees in the app.
4. Handle every answer: `paid` (start the membership), `cancelled` ("Payment not completed" and Pay again), `failed` (show the platform's words), `open_tab` (a link button that opens in a new tab), `pending` ("Waiting for payment", then read the status again).
5. **Paid comes only from the platform.** It writes the payment result onto the order row, even if the buyer closed the app before the end. Show "Paid" from that field, never from a field the app sets, and never give staff a "Mark paid" button for online payments. Cash and UPI at the desk are recorded separately and labelled as such.
6. Disable the Pay button while it runs. Signed-out buyers need the owner to allow "Start a checkout" in the app's permissions: say so in the hand-over.

## Owner, staff and member: three different apps in one

- One sign-in, three layouts. **Owner/admin** sees everything. **Staff** see a short list of screens they need (front desk, classes, members, meal plans, community) and never money, plans, reports, campaigns or WhatsApp settings. **Members** see only their own data.
- Build the staff navigation by **filtering the owner's list with an allow-list**, so a new owner screen is hidden from staff by default.
- Roles come from the app's Users screen (`admin`, `staff`). Tell the owner to set them there; never hard-code a login.
- The screens are only a view. Data in `public` collections can be read by any signed-in user of the app through the API, so say plainly which data is not confidential (`05-data-layer.md`, `16-security-and-rules.md`).

## Staff self-service: match by email

- The owner adds each staff member with their **login email**. When a staff user signs in, the app finds their staff row by that email (lower-cased, trimmed).
- If there is no match, show one friendly line: "Ask the owner to add you in Staff with this email", with the email they are signed in with. Never create a staff row automatically.
- Self-service screen ("My HR"): clock in and out, this month's attendance, leave balance, apply for or cancel leave, and their own payslips once paid. Staff never see anyone else's rows on screen.

## HR when the HR modules are closed to apps

HR, payroll and hiring modules are not available to apps. Keep a small HR system in app data instead, and say so in the hand-over.

| Collection | One row is | Notes |
|---|---|---|
| staff (or employees) | a person | role, center, shift, employee code, monthly salary, joining date, emergency contact |
| attendance | one person on one day | Present, Half day, Absent, Week off; clock-in and clock-out times; late flag |
| leaves | one request | type (Casual, Sick, Earned, Unpaid), from, to, days, half day, status (Pending, Approved, Rejected, Cancelled), who decided |
| payslips | one person for one month | working days, loss-of-pay days, base, allowances, bonus, deductions, net, Draft or Paid, paid on, paid by |
| HR policy | one row | leave per year, working days per month, weekly off, late grace minutes, professional tax amount and threshold |

Rules that kept the numbers right:

- **Per-day pay = monthly salary / working days in the policy.** Loss of pay: absent = 1 day, half day = 0.5, unpaid leave = its days. Days nobody marked are paid. Write the formula under the payroll table.
- **Approved leave covers attendance.** A day inside approved leave shows as leave, never absent.
- **Paid payslips are locked.** Recalculate drafts as often as needed; once marked paid (with how it was paid), never change it.
- **Late = after shift start plus the grace minutes**, decided at clock-in.
- **Statutory deductions start switched off.** Professional tax differs by state and changes; leave it at 0 until the owner sets their state's amount with their accountant. PF and ESI are not calculated: offer "Other deductions" instead. Never invent a slab.
- Exports: a monthly attendance sheet and a payroll sheet as CSV, and each payslip as a downloadable file.

## QR check-in

- Each member gets a short code derived from their id (for example the last 6 characters, upper-cased, with a prefix). Show it as a QR image and as text in the member's profile.
- The front desk scans with the browser's barcode reader (`BarcodeDetector`) and the camera. Where that is not available, typing the code works the same way.
- Check-in records who, which center, date, time and which staff member recorded it, and refuses an expired or paused membership with a clear reason.
- A QR image service must be a public one that the link check passes.

## See also

- Data sources and access: `05-data-layer.md`
- Sign-in and roles: `10-auth-and-access.md`
- WhatsApp and automations: `22-messaging-campaigns-and-automations.md`
- Case study: `28-case-study-gym-hub.md`

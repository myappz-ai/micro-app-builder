// Dashboard.tsx: the Home screen of a work app. Copy into the app as src/pages/Dashboard.tsx and rename the data.
// Shown here for the bus booking example (core/01-example-bus-booking.md). Pattern to keep:
//   1. a greeting line and the ONE main action
//   2. a row of key numbers (what the owner checks first every morning)
//   3. the work for today (a short list that links to the full list screen)
//   4. what needs attention (pending, failed, overdue), each row opens its record
// Every block loads on its own and has 4 states: loading skeleton (max ~8 s), error with Try again, empty with the next
// step, content (core rule 4). Reads go through the request gate (templates/request-gate.ts saved as src/lib/gate.ts),
// and this screen makes 2 calls when it opens (budget: 6, doc 29).
// The business's own platform numbers (payments, leads, invoices) come from useAccountQuery instead: see get_block's
// feed recipe for the kit's "kpirow" block. App data (what people type into this app) comes from app.db, as here.
// If the booking record lives in a platform module (see the example's data section), read it with useAccountQuery instead.
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AlertTriangle, ArrowRight, Bus, CalendarDays, IndianRupee, Plus, Ticket, XCircle } from "lucide-react";
import { app } from "@/lib/app";
import { gate } from "@/lib/gate";
import { go } from "@/lib/router";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type Booking = {
  id: string;
  created_at: string;
  passenger_name: string;
  trip_id: string;
  route_label: string; // "Bengaluru to Chennai"
  travel_date: string; // "2026-12-01", the business's local date
  departure_time: string; // "21:30"
  seats: number;
  amount: number; // in rupees
  status: "confirmed" | "pending_payment" | "cancelled";
};
type Trip = { id: string; route_label: string; travel_date: string; departure_time: string; bus_label: string; seats_total: number; seats_booked: number };

/** Today's local date as YYYY-MM-DD. Never toISOString(): that is the UTC date and is wrong after midnight in India. */
export function localDate(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
const inr = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

type Load<T> = { status: "loading" | "error" | "ready"; data?: T; error?: string };

/** One block's data: gate-read, 8 s limit, last good data kept on screen while a reload runs. */
function useBlock<T>(key: string, read: () => Promise<T>) {
  const [state, setState] = useState<Load<T>>({ status: "loading" });
  const load = useCallback(() => {
    setState((s) => (s.data ? s : { status: "loading" }));
    const timeout = new Promise<never>((_, reject) => setTimeout(() => reject(new Error("This is taking too long. Try again.")), 8000));
    Promise.race([gate.read(key, read), timeout])
      .then((data) => setState({ status: "ready", data }))
      .catch((e: unknown) => setState((s) => ({ status: s.data ? "ready" : "error", data: s.data, error: e instanceof Error ? e.message : String(e) })));
    // `read` is defined inline by the caller, so only the key decides when to reload.
  }, [key]);
  useEffect(load, [load]);
  return { ...state, reload: load };
}

function Block<T>({ title, action, state, empty, skeleton, children }: {
  title: string;
  action?: ReactNode;
  state: Load<T> & { reload: () => void };
  empty: (data: T) => ReactNode | null; // return null when there is content
  skeleton: ReactNode;
  children: (data: T) => ReactNode;
}) {
  return (
    <Card className="min-w-0">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
        <CardTitle className="text-base">{title}</CardTitle>
        {action}
      </CardHeader>
      <CardContent>
        {state.status === "loading" && skeleton}
        {state.status === "error" && (
          <div className="flex flex-col items-start gap-3 rounded-lg border border-dashed p-4 text-sm">
            <p className="flex items-center gap-2 text-muted-foreground">
              <AlertTriangle className="size-4 text-destructive" /> {state.error}
            </p>
            <Button size="sm" variant="outline" onClick={state.reload} disabled={gate.pausedFor() > 0}>
              {gate.pausedFor() > 0 ? `Try again in ${gate.pausedFor()} s` : "Try again"}
            </Button>
          </div>
        )}
        {state.status === "ready" && state.data !== undefined && (empty(state.data) ?? children(state.data))}
      </CardContent>
    </Card>
  );
}

function Kpi({ label, value, hint, icon: Icon }: { label: string; value: string; hint: string; icon: typeof Ticket }) {
  return (
    <Card className="min-w-0 gap-0 py-0">
      <CardContent className="flex items-start justify-between gap-3 p-4 sm:p-5">
        <div className="min-w-0">
          <p className="truncate text-sm text-muted-foreground">{label}</p>
          <p className="mt-1 truncate text-xl font-semibold tabular-nums sm:text-2xl">{value}</p>
          <p className="mt-1 truncate text-xs text-muted-foreground">{hint}</p>
        </div>
        <span className="hidden size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary sm:grid">
          <Icon className="size-4" />
        </span>
      </CardContent>
    </Card>
  );
}

export function Dashboard({ userName }: { userName?: string }) {
  const today = localDate();
  // Call 1: the latest bookings (one list call, never one call per row).
  const bookings = useBlock("bookings:latest", () => app.db.collection<Booking>("bookings").list({ limit: 100, order: "desc" }));
  // Call 2: trips (the schedule).
  const trips = useBlock("trips:latest", () => app.db.collection<Trip>("trips").list({ limit: 50, order: "desc" }));

  const todays = (bookings.data ?? []).filter((b) => b.travel_date === today && b.status !== "cancelled");
  const attention = (bookings.data ?? []).filter((b) => b.status === "pending_payment").slice(0, 5);

  return (
    <div className="grid gap-6 animate-in fade-in slide-in-from-bottom-2 motion-reduce:animate-none">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}</p>
          <h2 className="text-2xl font-semibold tracking-tight">Good to see you{userName ? `, ${userName.split(" ")[0]}` : ""}</h2>
        </div>
        <Button onClick={() => go("/bookings/new")}>
          <Plus className="size-4" /> New booking
        </Button>
      </div>

      {/* Key numbers: skeletons while loading, a dash (never 0) when the read failed. */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {bookings.status === "loading" ? (
          Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-[108px] rounded-xl" />)
        ) : (
          <>
            <Kpi label="Bookings today" value={bookings.data ? String(todays.length) : "-"} hint="travelling today" icon={Ticket} />
            <Kpi label="Seats sold today" value={bookings.data ? String(todays.reduce((n, b) => n + b.seats, 0)) : "-"} hint="across all trips" icon={Bus} />
            <Kpi label="Revenue today" value={bookings.data ? inr(todays.reduce((n, b) => n + b.amount, 0)) : "-"} hint="confirmed and pending" icon={IndianRupee} />
            <Kpi label="Waiting for payment" value={bookings.data ? String(attention.length) : "-"} hint="follow up before departure" icon={XCircle} />
          </>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Block
          title="Today's departures"
          action={<Button variant="ghost" size="sm" onClick={() => go("/trips")}>All trips <ArrowRight className="size-4" /></Button>}
          state={trips}
          skeleton={<div className="grid gap-2">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-14" />)}</div>}
          empty={(rows) =>
            rows.some((t) => t.travel_date === today) ? null : (
              <div className="flex flex-col items-start gap-3 text-sm text-muted-foreground">
                <p>No trips scheduled for today.</p>
                <Button size="sm" variant="outline" onClick={() => go("/trips/new")}><CalendarDays className="size-4" /> Schedule a trip</Button>
              </div>
            )
          }
        >
          {(rows) => (
            <ul className="divide-y">
              {rows.filter((t) => t.travel_date === today).sort((a, b) => a.departure_time.localeCompare(b.departure_time)).map((t) => {
                const left = t.seats_total - t.seats_booked;
                return (
                  <li key={t.id}>
                    <button type="button" onClick={() => go(`/trips/${t.id}`)} className="flex w-full items-center gap-3 py-3 text-left hover:bg-muted/50">
                      <span className="w-14 shrink-0 font-semibold tabular-nums">{t.departure_time}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium leading-snug">{t.route_label}</span>
                        <span className="block truncate text-xs text-muted-foreground">{t.bus_label}</span>
                      </span>
                      <Badge variant={left === 0 ? "secondary" : "outline"} className="shrink-0 tabular-nums">{left === 0 ? "Full" : `${left} seats left`}</Badge>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </Block>

        <Block
          title="Needs attention"
          action={<Button variant="ghost" size="sm" onClick={() => go("/bookings?status=pending_payment")}>See all <ArrowRight className="size-4" /></Button>}
          state={bookings}
          skeleton={<div className="grid gap-2">{Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="h-12" />)}</div>}
          empty={() => (attention.length ? null : <p className="text-sm text-muted-foreground">Nothing waiting. Every booking is paid or cancelled.</p>)}
        >
          {() => (
            <ul className="divide-y">
              {attention.map((b) => (
                <li key={b.id}>
                  <button type="button" onClick={() => go(`/bookings/${b.id}`)} className="flex w-full items-center gap-3 py-3 text-left hover:bg-muted/50">
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{b.passenger_name}</span>
                      <span className="block truncate text-xs text-muted-foreground">{b.route_label} · {b.travel_date} {b.departure_time}</span>
                    </span>
                    <span className="shrink-0 text-sm tabular-nums">{inr(b.amount)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Block>
      </div>
    </div>
  );
}

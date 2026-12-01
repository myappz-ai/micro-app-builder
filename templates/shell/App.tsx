// App.tsx: the root of a work app (src/App.tsx default-exports it). Shows how the pieces fit:
// providers once, the sign-in gate, the role, the nav (one list, filtered by role) and one route per planned screen.
// Fill NAV and SCREENS from your screen list (core rule 2). Every nav item must open a real screen before hand_over:
// the fallback below says "not built yet" so a missing screen is visible in look_at_app, never hidden.
import { useEffect, useState, type ComponentType } from "react";
import { BarChart3, Bus, CalendarDays, LayoutDashboard, Map as MapIcon, Settings, Ticket, Users } from "lucide-react";
import { app } from "@/lib/app";
import { useRoute, go } from "@/lib/router";
import { AppShell, type NavSection, type Role } from "@/components/AppShell";
import { Dashboard } from "@/pages/Dashboard";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

const BRAND = { name: import.meta.env.APP_NAME ?? "RoadLink Buses" }; // public variable with a fallback

type User = { id: string; email?: string; name?: string; role?: string };

// Owner and admins: everything. Staff (counter and conductors): daily work. Plain users never reach this shell
// in the bus example: passengers use the public booking pages instead.
const NAV: NavSection[] = [
  {
    label: "",
    items: [{ to: "/", label: "Dashboard", icon: LayoutDashboard, roles: ["admin", "staff"], tab: true }],
  },
  {
    label: "Operations",
    items: [
      { to: "/bookings", label: "Bookings", icon: Ticket, roles: ["admin", "staff"], tab: true },
      { to: "/trips", label: "Trips", icon: CalendarDays, roles: ["admin", "staff"], tab: true },
      { to: "/routes", label: "Routes and fares", icon: MapIcon, roles: ["admin"] },
      { to: "/fleet", label: "Buses", icon: Bus, roles: ["admin"] },
      { to: "/passengers", label: "Passengers", icon: Users, roles: ["admin", "staff"], tab: true },
    ],
  },
  {
    label: "Business",
    items: [
      { to: "/reports", label: "Reports", icon: BarChart3, roles: ["admin"] },
      { to: "/settings", label: "Settings", icon: Settings, roles: ["admin"] },
    ],
  },
];

// One entry per planned screen. Detail screens (/bookings/42) are matched by their list's prefix inside that page.
const SCREENS: Record<string, ComponentType<{ userName?: string }>> = {
  "/": Dashboard,
  // "/bookings": Bookings,  "/trips": Trips,  "/routes": RoutesAndFares,  "/fleet": Fleet,
  // "/passengers": Passengers,  "/reports": Reports,  "/settings": SettingsPage,  "/profile": Profile,
};

function roleOf(u: User): Role {
  return u.role === "admin" ? "admin" : u.role === "staff" ? "staff" : "user";
}

export default function App() {
  const route = useRoute();
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [resetToken] = useState(() => app.auth.resetToken());

  useEffect(() => {
    app.auth.user().then((u) => setUser(u ?? null)).catch(() => setUser(null));
  }, []);

  const signOut = async () => {
    await app.auth.signOut().catch(() => undefined);
    setUser(null);
    go("/");
  };

  let body;
  if (user === undefined) {
    body = <Skeleton className="m-6 h-40 rounded-xl" />;
  } else if (resetToken) {
    body = <ResetPasswordForm token={resetToken} onDone={(u) => { setUser(u as User); go("/"); }} />;
  } else if (!user) {
    body = <SignIn onDone={setUser} />;
  } else if (roleOf(user) === "user") {
    body = <p className="p-6 text-sm">Your account has no staff access yet. Ask the owner to give you a role in Users.</p>;
  } else {
    const base = "/" + (route.path.split("/")[1] ?? "");
    const Screen = SCREENS[route.path] ?? SCREENS[base];
    body = (
      <AppShell brand={BRAND} nav={NAV} user={{ name: user.name, email: user.email, role: roleOf(user) }} path={route.path} onSignOut={signOut}>
        {Screen ? <Screen userName={user.name} /> : <p className="text-sm text-muted-foreground">This screen is not built yet.</p>}
      </AppShell>
    );
  }

  return (
    <TooltipProvider>
      {body}
      <Toaster />
    </TooltipProvider>
  );
}

function SignIn({ onDone }: { onDone: (u: User) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [forgot, setForgot] = useState(false);
  if (forgot) return <ForgotPasswordForm appName={BRAND.name} defaultEmail={email} onBack={() => setForgot(false)} />;
  return (
    <div className="grid min-h-[100dvh] place-items-center bg-muted/40 p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Sign in to {BRAND.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="grid gap-4"
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              setError("");
              try {
                const r = await app.auth.signIn({ email, password });
                onDone(r.user as User);
              } catch (err) {
                setError(err instanceof Error ? err.message : String(err)); // the platform's own words, as-is
              } finally {
                setBusy(false);
              }
            }}
          >
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
            <Button type="submit" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</Button>
            <Button type="button" variant="link" className="h-auto p-0" onClick={() => setForgot(true)}>Forgot password?</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

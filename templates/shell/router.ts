// router.ts: copy into the app as src/lib/router.ts. Used by AppShell.tsx and App.tsx (see core/00-CORE.md).
// Hash routes (#/bookings/42): links, refresh and back/forward work inside the builder preview and on the live link.
// App Builder apps have no router package; this is all you need.
import { useEffect, useState } from "react";

export type Route = { path: string; query: Record<string, string> };

export function parseRoute(): Route {
  const raw = (window.location.hash || "#/").replace(/^#/, "") || "/";
  const [p, q] = raw.split("?");
  const path = p.startsWith("/") ? p : `/${p}`;
  return { path, query: Object.fromEntries(new URLSearchParams(q || "")) };
}

/** Go to a screen. Setting the hash already adds a history entry: never also call pushState. */
export function go(to: string) {
  const hash = to.startsWith("#") ? to : `#${to.startsWith("/") ? to : `/${to}`}`;
  if (window.location.hash !== hash) window.location.hash = hash;
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(parseRoute);
  useEffect(() => {
    const onChange = () => setRoute(parseRoute());
    window.addEventListener("hashchange", onChange);
    window.addEventListener("popstate", onChange);
    return () => {
      window.removeEventListener("hashchange", onChange);
      window.removeEventListener("popstate", onChange);
    };
  }, []);
  return route;
}

/** True when `path` is this nav item's screen or one of its detail screens (/bookings and /bookings/42). */
export function isActive(path: string, to: string) {
  return to === "/" ? path === "/" : path === to || path.startsWith(`${to}/`);
}

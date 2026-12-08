// public-router.ts: for apps with PUBLIC pages on a custom domain. Copy into the app as src/lib/router.ts instead of templates/shell/router.ts
// (or merge the path mode into it). See docs/32-seo-and-indexing.md, step 1.
// Why: search engines ignore everything after "#", so hash routes (#/about) are ONE page to them. On the custom domain the app
// uses clean paths (/about). On the builder preview and platform links (page in a frame or under a path prefix) it keeps hash routes,
// which work anywhere. Signed-in work apps that have no public pages keep templates/shell/router.ts.
import { useEffect, useState } from "react";

export type Route = { path: string; parts: string[]; query: URLSearchParams };

/** Hosts where the app owns the whole address bar. Add the custom domain (and its www form) here. */
const CLEAN_HOSTS: string[] = ["example.com", "www.example.com"];
export const isCleanHost = (host: string) => CLEAN_HOSTS.includes(String(host).toLowerCase());

/** Old and alternative names, each mapped to the one clean path (keeps one address per page). */
const ALIASES: Record<string, string> = { "/signin": "/login", "/sign-in": "/login" };

const NAV_EVENT = "app:navigate";
let forceHash = false;

/** True when the page is on a clean host: links then use real paths, otherwise "#/path". */
export function pathMode(): boolean {
  if (forceHash) return false;
  try {
    const l = window.location;
    return (l.protocol === "https:" || l.protocol === "http:") && isCleanHost(l.hostname);
  } catch { return false; }
}

/** One clean path (no query): leading slash, no double or trailing slashes, aliases resolved. */
function canon(p: string): string {
  let s = p.startsWith("/") ? p : "/" + p;
  s = s.replace(/\/{2,}/g, "/");
  if (s.length > 1) s = s.replace(/\/+$/, "");
  return ALIASES[s.toLowerCase()] ?? s;
}
function split(raw: string): [string, string] {
  const i = raw.indexOf("?");
  return i < 0 ? [raw, ""] : [raw.slice(0, i), raw.slice(i + 1)];
}

/** Old shared links (https://example.com/#/about) and alias paths are rewritten to the clean path in place. */
function tidyAddress() {
  try {
    const l = window.location;
    if (l.hash.startsWith("#/")) {
      const [p, q] = split(l.hash.slice(1));
      window.history.replaceState(null, "", canon(p) + (q ? "?" + q : l.search));
      return;
    }
    const want = canon(l.pathname || "/");
    if (want !== l.pathname && !(want === "/" && l.pathname === "")) window.history.replaceState(null, "", want + l.search + l.hash);
  } catch { /* the address cannot be changed here; routes still work */ }
}

function read(): Route {
  if (pathMode()) {
    tidyAddress();
    const l = window.location;
    const path = canon(l.pathname || "/");
    return { path, parts: path.split("/").filter(Boolean), query: new URLSearchParams(l.search) };
  }
  const [p, q] = split(window.location.hash.replace(/^#/, "") || "/");
  const path = canon(p);
  return { path, parts: path.split("/").filter(Boolean), query: new URLSearchParams(q) };
}

/** Go to a screen with no reload; the browser Back button works. */
export function navigate(to: string, opts: { replace?: boolean } = {}) {
  const [p, q] = split(to.startsWith("/") ? to : "/" + to);
  const target = canon(p) + (q ? "?" + q : "");
  let done = false;
  if (pathMode()) {
    try {
      const l = window.location;
      if (l.pathname + l.search !== target) {
        if (opts.replace) window.history.replaceState(null, "", target); else window.history.pushState(null, "", target);
        window.dispatchEvent(new Event(NAV_EVENT));
      }
      done = true;
    } catch { forceHash = true; }
  }
  if (!done) {
    const next = "#" + target;
    if (window.location.hash !== next) window.location.hash = next;
  }
  window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
}

const same = (a: Route, b: Route) => a.path === b.path && a.query.toString() === b.query.toString();

export function useRoute(): Route {
  const [r, setR] = useState<Route>(read);
  useEffect(() => {
    const on = () => setR((prev) => { const n = read(); return same(prev, n) ? prev : n; });
    window.addEventListener("popstate", on);
    window.addEventListener("hashchange", on);
    window.addEventListener(NAV_EVENT, on);
    return () => {
      window.removeEventListener("popstate", on);
      window.removeEventListener("hashchange", on);
      window.removeEventListener(NAV_EVENT, on);
    };
  }, []);
  return r;
}

/** True when `path` is this nav item's page or one of its detail pages (/courses and /courses/intro). */
export function isActive(path: string, to: string) {
  return to === "/" ? path === "/" : path === to || path.startsWith(`${to}/`);
}

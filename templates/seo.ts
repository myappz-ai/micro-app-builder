// seo.ts: copy into the app as src/lib/seo.ts. Search, AI-search and share-preview basics for every PUBLIC page (see docs/32-seo-and-indexing.md).
// The platform serves one HTML shell for every address, so each page sets its own <title>, description, canonical address,
// robots rule, share tags and structured data (JSON-LD) here, the moment the route changes. Google renders JavaScript and reads all of it.
// Rules: facts only from what the app already says on its own pages (never invented numbers, reviews or names); zero data reads (doc 29).
import { useEffect } from "react";

type Node = Record<string, unknown>;

export type PageSeo = {
  /** Under 60 characters, unique per page. */
  title: string;
  /** Under 155 characters, unique per page, plain sentences. */
  description: string;
  /** Short name used in the breadcrumb trail. Leave out for the home page. */
  crumb?: string;
  /** Parent pages for the breadcrumb, from the top (the home page is added for you). */
  parents?: { name: string; path: string }[];
  /** Absolute https URL of a 1200 x 630 share image for this page (falls back to the site image). */
  image?: string;
  /** Extra schema.org nodes for this page: Course, Product, Event, FAQPage, LocalBusiness branch... Real facts only. */
  nodes?: Node[];
};

export type SeoConfig = {
  /** The custom domain, with https and no trailing slash. Every canonical address uses it, also when the page is opened on a platform link. */
  origin: string;
  siteName: string;
  /** Open Graph locale, for example "en_US" or "en_IN". */
  locale?: string;
  /** Used for the home page and as the fallback. Public marketing copy only. */
  description: string;
  /** Absolute https URL of the default 1200 x 630 share image. */
  image?: string;
  /** The business as one schema.org node (EducationalOrganization, LocalBusiness, Organization...). Give "@type" and "name"; "@id" is added. */
  organization: Node;
  /** Every indexable page, in the order the site map page shows them. Key = path, for example "/about". */
  pages: Record<string, PageSeo>;
  /** Pages made from data or code lists (/branches/:id, /courses/:slug). Return null when the address does not exist (the 404 page). */
  resolve?: (path: string) => PageSeo | null;
  /** True for every page that must stay out of search: sign-in, sign-up, admin, member areas, redirects, personal or tokenized links. */
  isPrivate: (path: string) => boolean;
};

let cfg: SeoConfig | null = null;

/** Call once at start-up (module scope of src/lib/seo-config.ts or App.tsx) before the first render. */
export function configureSeo(c: SeoConfig) { cfg = c; }
export const siteOrigin = () => cfg?.origin ?? "";
/** The indexable static pages, for the /sitemap page. */
export const publicPages = (): [string, PageSeo][] => Object.entries(cfg?.pages ?? {});

const absolute = (path: string) => `${cfg!.origin}${path === "/" ? "/" : path}`;

// ---------- head tags ----------
function setMeta(attr: "name" | "property", key: string, content: string | null) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (content === null) { el?.remove(); return; }
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  if (el.getAttribute("content") !== content) el.setAttribute("content", content);
}
function setLink(rel: string, href: string | null) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (href === null) { el?.remove(); return; }
  if (!el) { el = document.createElement("link"); el.rel = rel; document.head.appendChild(el); }
  if (el.getAttribute("href") !== href) el.setAttribute("href", href);
}
function setJsonLd(data: unknown | null) {
  const id = "page-jsonld";
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (data === null) { el?.remove(); return; }
  if (!el) { el = document.createElement("script"); el.id = id; el.type = "application/ld+json"; document.head.appendChild(el); }
  const text = JSON.stringify(data);
  if (el.textContent !== text) el.textContent = text;
}

// ---------- structured data (schema.org) ----------
function graphFor(path: string, seo: PageSeo): unknown {
  const c = cfg!;
  const url = absolute(path);
  const orgId = `${c.origin}/#org`;
  const siteId = `${c.origin}/#website`;
  const nodes: Node[] = [
    { ...c.organization, "@id": orgId, url: `${c.origin}/` },
    { "@type": "WebSite", "@id": siteId, url: `${c.origin}/`, name: c.siteName, publisher: { "@id": orgId } },
    { "@type": "WebPage", "@id": `${url}#page`, url, name: seo.title, description: seo.description, isPartOf: { "@id": siteId }, about: { "@id": orgId } },
    ...(seo.nodes ?? []),
  ];
  if (path !== "/" && seo.crumb) {
    const trail = [{ name: "Home", path: "/" }, ...(seo.parents ?? []), { name: seo.crumb, path }];
    nodes.push({
      "@type": "BreadcrumbList",
      itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: absolute(t.path) })),
    });
  }
  return { "@context": "https://schema.org", "@graph": nodes };
}

/** Call once, in the router, with the current clean path ("/about"): keeps the <head> right for the page on screen. */
export function usePageSeo(path: string) {
  useEffect(() => {
    try {
      const c = cfg;
      if (!c) return;
      if (c.isPrivate(path)) {
        // Private: out of search. The screen keeps its own title.
        setMeta("name", "robots", "noindex, nofollow");
        setLink("canonical", null);
        setJsonLd(null);
        return;
      }
      const seo = c.pages[path] ?? c.resolve?.(path) ?? null;
      if (!seo) {
        // Not found: out of search, and say so in the tab title.
        setMeta("name", "robots", "noindex, nofollow");
        setLink("canonical", null);
        setJsonLd(null);
        document.title = `Page not found · ${c.siteName}`;
        return;
      }
      const url = absolute(path);
      const image = seo.image ?? c.image ?? null;
      document.title = seo.title;
      setMeta("name", "description", seo.description);
      setMeta("name", "robots", "index, follow, max-image-preview:large");
      setLink("canonical", url);
      setMeta("property", "og:type", "website");
      setMeta("property", "og:site_name", c.siteName);
      if (c.locale) setMeta("property", "og:locale", c.locale);
      setMeta("property", "og:title", seo.title);
      setMeta("property", "og:description", seo.description);
      setMeta("property", "og:url", url);
      setMeta("property", "og:image", image);
      setMeta("name", "twitter:card", image ? "summary_large_image" : "summary");
      setMeta("name", "twitter:title", seo.title);
      setMeta("name", "twitter:description", seo.description);
      setJsonLd(graphFor(path, seo));
    } catch { /* head tags are a nicety: never break the page */ }
  }, [path]);
}

// ---------- real links that still move inside the app ----------
/** A real, crawlable link (search engines follow <a href>, not buttons or onClick). Spread it on an <a>: <a {...linkTo("/about")}>About</a>.
 *  `cleanPaths` is true on the custom domain (clean paths) and false on preview and platform links (hash routes): see public-router.ts. */
export function linkTo(to: string, cleanPaths: boolean) {
  return { href: cleanPaths ? to : `#${to}`, "data-nav": to };
}

let linksReady = false;
/** Call once at start-up with the router's navigate function. One document-level listener moves a plain left click on any
 *  <a data-nav> inside the app, with no reload. It runs AFTER menus and sheets have run their own click handlers, so they still close.
 *  Modified clicks (new tab, new window) and links with another target are left to the browser. Back and Forward keep working. */
export function initLinkNav(navigate: (to: string) => void) {
  if (linksReady) return;
  linksReady = true;
  try {
    document.addEventListener("click", (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[data-nav]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self")) return;
      const to = a.getAttribute("data-nav");
      if (!to) return;
      e.preventDefault();
      navigate(to);
    });
  } catch { /* links then work as normal page loads */ }
}

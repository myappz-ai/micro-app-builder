// request-gate.ts: copy into your app as src/lib/gate.ts. Every data call goes through it.
// Rules (docs/29-rate-limits-and-request-budget.md):
//  - at most MAX_ACTIVE requests in flight for the whole app, MIN_GAP_MS between starts
//  - the same key while a read is running returns the same promise (no double reads)
//  - one global pause on "Too many requests" (Retry-After when the error carries it, else DEFAULT_PAUSE_MS)
//  - reads retry at most MAX_RETRIES times with exponential backoff and jitter; writes never retry
//  - errors that cannot fix themselves (NOT_APPROVED, BAD_ARGS ...) never retry
// No imports, no dependencies. Works in the sandboxed preview.

const MAX_ACTIVE = 3;
const MIN_GAP_MS = 150;
const MAX_RETRIES = 2;
const DEFAULT_PAUSE_MS = 45_000;
const BACKOFF_MS = [2_000, 5_000];

type Priority = "screen" | "prefetch" | "background";
type Job = { run: () => void; prio: Priority };

const queue: Job[] = [];
const inflight = new Map<string, Promise<unknown>>();
const listeners = new Set<() => void>();
let active = 0;
let lastStart = 0;
let pausedUntil = 0;
let calls = 0;

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const text = (e: unknown) => (e instanceof Error ? e.message : typeof e === "string" ? e : (() => { try { return JSON.stringify(e); } catch { return String(e); } })());
const codeOf = (e: unknown) => String((e as { code?: unknown } | null)?.code ?? "");

export const isRateLimit = (e: unknown) =>
  codeOf(e) === "RATE_LIMITED" || (e as { status?: number } | null)?.status === 429 || /too many requests|rate.?limit|\b429\b|slow down/i.test(text(e));

const FINAL = /^(NOT_APPROVED|UNPUBLISHED|NOT_PUBLISHED|READ_ONLY|ROLE_NOT_ALLOWED|NOT_FOR_APPS|BAD_ARGS|SIGNED_OUT|NEEDS_PERSON|NOT_CONNECTED)$/;
const isFinal = (e: unknown) => FINAL.test(codeOf(e)) || /not approved|not published|belongs to someone else|not yours|forbidden|permission|\b40[134]\b/i.test(text(e));
const isTransient = (e: unknown) => isRateLimit(e) || /\b5\d\d\b|network|failed to fetch|timeout|timed out/i.test(text(e));

/** Milliseconds the platform asked us to wait, from the error if it carries one. */
function retryAfterMs(e: unknown): number {
  const x = e as { retryAfterMs?: number; retryAfter?: number | string; headers?: { get?: (k: string) => string | null } } | null;
  if (x?.retryAfterMs && x.retryAfterMs > 0) return x.retryAfterMs;
  const h = x?.retryAfter ?? x?.headers?.get?.("Retry-After") ?? null;
  if (h != null) {
    const n = Number(h);
    if (Number.isFinite(n) && n >= 0) return n * 1000;
    const t = Date.parse(String(h));
    if (Number.isFinite(t)) return Math.max(0, t - Date.now());
  }
  return DEFAULT_PAUSE_MS;
}

function notify() { listeners.forEach((f) => { try { f(); } catch { /* ignore */ } }); }
function pump() {
  while (active < MAX_ACTIVE && queue.length) {
    const i = queue.findIndex((j) => j.prio === "screen");
    const k = i >= 0 ? i : queue.findIndex((j) => j.prio === "prefetch");
    const job = queue.splice(k >= 0 ? k : 0, 1)[0];
    job.run();
  }
}

function schedule<T>(fn: () => Promise<T>, prio: Priority): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const run = async () => {
      active++;
      try {
        // Reserve a start slot, then wait for it (and for any pause that began meanwhile).
        const slot = Math.max(Date.now(), lastStart + MIN_GAP_MS);
        lastStart = slot;
        while (Math.max(slot, pausedUntil) > Date.now()) await sleep(Math.max(slot, pausedUntil) - Date.now());
        calls++;
        resolve(await fn());
      } catch (e) {
        if (isRateLimit(e)) { pausedUntil = Math.max(pausedUntil, Date.now() + retryAfterMs(e)); notify(); }
        reject(e);
      } finally { active--; pump(); }
    };
    queue.push({ run, prio });
    pump();
  });
}

async function withRetries<T>(fn: () => Promise<T>, prio: Priority): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try { return await schedule(fn, prio); }
    catch (e) {
      if (attempt >= MAX_RETRIES || isFinal(e) || !isTransient(e)) throw e;
      const base = BACKOFF_MS[Math.min(attempt, BACKOFF_MS.length - 1)];
      await sleep(base / 2 + Math.random() * base); // jitter
    }
  }
}

export const gate = {
  /** A read. Same key while running = same promise. Retries at most twice, with backoff, only for errors that can fix themselves. */
  read<T>(key: string, fn: () => Promise<T>, opts: { prio?: Priority } = {}): Promise<T> {
    const hit = inflight.get(key);
    if (hit) return hit as Promise<T>;
    const p = withRetries(fn, opts.prio ?? "screen").finally(() => inflight.delete(key));
    inflight.set(key, p);
    return p;
  },
  /** A write or any action with an effect (message, payment, change). Queued, never retried. */
  write<T>(fn: () => Promise<T>): Promise<T> { return schedule(fn, "screen"); },
  /** Independent reads that must not blank each other: results in order, each { ok, value | error }. */
  async settled<T>(items: Array<[string, () => Promise<T>]>, prio: Priority = "screen") {
    const r = await Promise.allSettled(items.map(([k, f]) => gate.read(k, f, { prio })));
    return r.map((x) => (x.status === "fulfilled" ? { ok: true as const, value: x.value } : { ok: false as const, error: x.reason as unknown }));
  },
  /** Seconds left in a "Too many requests" pause (0 = not paused). Use it to disable Try again and show a countdown. */
  pausedFor(): number { return Math.max(0, Math.ceil((pausedUntil - Date.now()) / 1000)); },
  /** Re-render when the pause starts. Returns an unsubscribe function. */
  subscribe(f: () => void): () => void { listeners.add(f); return () => { listeners.delete(f); }; },
  /** Requests started since the page opened. Log it per screen while you build to check the budget. */
  count(): number { return calls; },
};

/** True inside the builder's preview frame or an automated picture browser: skip background jobs there. */
export function isPreviewOrBot(): boolean {
  try { if (typeof navigator !== "undefined" && navigator.webdriver) return true; } catch { /* ignore */ }
  try { if (window.self !== window.top) { try { window.localStorage.getItem("x"); return false; } catch { return true; } } } catch { return true; }
  return false;
}

/** Runs fn every `everyMs` (60 s minimum) only while the tab is visible; refreshes once when it becomes visible again. */
export function visiblePoll(fn: () => void, everyMs: number): () => void {
  const ms = Math.max(60_000, everyMs);
  let t: ReturnType<typeof setInterval> | undefined;
  const start = () => { if (!t) t = setInterval(() => { if (document.visibilityState === "visible") fn(); }, ms); };
  const stop = () => { if (t) { clearInterval(t); t = undefined; } };
  const onVis = () => { if (document.visibilityState === "visible") { fn(); start(); } else stop(); };
  document.addEventListener("visibilitychange", onVis);
  if (document.visibilityState === "visible") start();
  return () => { stop(); document.removeEventListener("visibilitychange", onVis); };
}

/** Debounce for search boxes (300 to 400 ms). */
export function debounce<A extends unknown[]>(fn: (...a: A) => void, ms = 350): (...a: A) => void {
  let t: ReturnType<typeof setTimeout> | undefined;
  return (...a: A) => { if (t) clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}

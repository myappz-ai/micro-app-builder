// safe-storage.ts: copy into your app as src/lib/safeStorage.ts and use it instead of localStorage / sessionStorage.
// The builder's preview is a sandboxed frame where touching storage throws. Private mode and some webviews block it too.
// This never throws: when storage is blocked it keeps values in memory for the life of the page.
// Do NOT keep "has this job run" stamps only here: those belong in the app's database (docs/29).

type Kind = "local" | "session";
const memory: Record<Kind, Map<string, string>> = { local: new Map(), session: new Map() };

function real(kind: Kind): Storage | null {
  try {
    const s = kind === "local" ? window.localStorage : window.sessionStorage;
    const k = "__probe__";
    s.setItem(k, "1"); s.removeItem(k);
    return s;
  } catch { return null; }
}

function make(kind: Kind) {
  let cached: Storage | null | undefined;
  const store = () => (cached === undefined ? (cached = real(kind)) : cached);
  return {
    get(key: string): string | null {
      try { const s = store(); if (s) return s.getItem(key); } catch { /* fall through */ }
      return memory[kind].get(key) ?? null;
    },
    set(key: string, value: string): void {
      memory[kind].set(key, value);
      try { store()?.setItem(key, value); } catch { /* full or blocked: memory only */ }
    },
    remove(key: string): void {
      memory[kind].delete(key);
      try { store()?.removeItem(key); } catch { /* ignore */ }
    },
    getJSON<T>(key: string, fallback: T): T {
      const raw = this.get(key);
      if (raw == null) return fallback;
      try { return JSON.parse(raw) as T; } catch { return fallback; }
    },
    setJSON(key: string, value: unknown): void {
      try { this.set(key, JSON.stringify(value)); } catch { /* not serialisable */ }
    },
    /** Remove every key with this prefix (sign-out). */
    clear(prefix: string): void {
      for (const k of [...memory[kind].keys()]) if (k.startsWith(prefix)) memory[kind].delete(k);
      try { const s = store(); if (s) Object.keys(s).filter((k) => k.startsWith(prefix)).forEach((k) => s.removeItem(k)); } catch { /* ignore */ }
    },
    /** False in the preview frame / private mode: values last only for this page. */
    persistent(): boolean { return !!store(); },
  };
}

export const safeLocal = make("local");
export const safeSession = make("session");

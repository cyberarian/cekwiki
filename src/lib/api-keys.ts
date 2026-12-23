"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

export type KeyProvider = "groq" | "gemini" | "openai";

const SLOTS: Record<KeyProvider, string> = {
  groq: "ck_groq_key",
  gemini: "ck_gemini_key",
  openai: "ck_openai_key",
};

const EMPTY: Record<KeyProvider, string> = { groq: "", gemini: "", openai: "" };

/**
 * Module-level store. Starts empty so the server render and the client's
 * hydration render agree; `hydrate()` fills it from localStorage after mount.
 * The snapshot reference only changes when a key actually changes, which is
 * what useSyncExternalStore requires.
 */
let snapshot: Record<KeyProvider, string> = EMPTY;
const listeners = new Set<() => void>();

function readAllKeys(): Record<KeyProvider, string> {
  try {
    return {
      groq: window.localStorage.getItem(SLOTS.groq) ?? "",
      gemini: window.localStorage.getItem(SLOTS.gemini) ?? "",
      openai: window.localStorage.getItem(SLOTS.openai) ?? "",
    };
  } catch {
    // storage unavailable (private mode etc.) — keys just won't persist
    return { ...EMPTY };
  }
}

function notify() {
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key in SLOTS) {
      snapshot = readAllKeys();
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): Record<KeyProvider, string> {
  return snapshot;
}

function getServerSnapshot(): Record<KeyProvider, string> {
  return EMPTY;
}

/** Read persisted keys after mount — never during render, so hydration stays consistent. */
function hydrate() {
  const next = readAllKeys();
  if (
    next.groq !== snapshot.groq ||
    next.gemini !== snapshot.gemini ||
    next.openai !== snapshot.openai
  ) {
    snapshot = next;
    notify();
  }
}

function persist(p: KeyProvider, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(SLOTS[p]);
    else window.localStorage.setItem(SLOTS[p], value);
  } catch {
    // storage unavailable — state below still reflects the session
  }
  snapshot = readAllKeys();
  notify();
}

/**
 * Keys live in this browser only; they are attached to requests as `apiKey`
 * and never leave the app except toward its own server route.
 */
export function useApiKeys() {
  const keys = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    hydrate();
  }, []);

  const save = useCallback((p: KeyProvider, value: string) => {
    const v = value.trim();
    persist(p, v || null);
  }, []);

  const remove = useCallback((p: KeyProvider) => {
    persist(p, null);
  }, []);

  return { keys, save, remove };
}

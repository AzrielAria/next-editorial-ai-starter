"use client";

import { useCallback, useSyncExternalStore } from "react";

export type Lang = "en" | "id";

const STORAGE_KEY = "lang";
const listeners = new Set<() => void>();
let currentLang: Lang | null = null;

function readInitialLang(): Lang {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "id" || saved === "en") return saved;
  } catch {
    // ignore
  }
  const nav = (window.navigator.language || "").toLowerCase();
  return nav.startsWith("id") ? "id" : "en";
}

function getSnapshot(): Lang {
  if (currentLang === null) {
    currentLang = readInitialLang();
  }
  return currentLang;
}

function getServerSnapshot(): Lang {
  return "en";
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setLang(next: Lang): void {
  currentLang = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
    document.documentElement.lang = next;
  }
  for (const listener of listeners) {
    listener();
  }
}

export function useLang(): [Lang, (next: Lang) => void] {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const update = useCallback((next: Lang) => setLang(next), []);
  return [lang, update];
}

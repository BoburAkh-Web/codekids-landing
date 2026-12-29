"use client";

import { useSyncExternalStore } from "react";

/** "Yo‘nalishlar" bo‘limida tanlangan yosh formaga ham o‘tadi. */
let current: number | null = null;
const listeners = new Set<() => void>();

export function setChildAge(age: number) {
  current = age;
  listeners.forEach((l) => l());
}

export function useChildAge(): number | null {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => current,
    () => null,
  );
}

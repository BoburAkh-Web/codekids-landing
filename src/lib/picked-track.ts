"use client";

import { useSyncExternalStore } from "react";
import type { TrackId } from "@/content/tracks";

/** "Yo‘nalishlar" bo‘limida tanlangan yo‘nalish formaga ham o‘tadi. */
let current: TrackId | null = null;
const listeners = new Set<() => void>();

export function setPickedTrack(track: TrackId) {
  current = track;
  listeners.forEach((l) => l());
}

export function usePickedTrack(): TrackId | null {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => current,
    () => null,
  );
}

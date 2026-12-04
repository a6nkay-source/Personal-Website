"use client";

import { useSyncExternalStore } from "react";

/**
 * Which page of the home-page book is open. The Book writes it; the nav reads it
 * (to switch to its solid style once past the cover, and to close the mobile menu).
 */
let page = 0;
const listeners = new Set<() => void>();

export function setBookPage(next: number) {
  if (next === page) return;
  page = next;
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useBookPage() {
  return useSyncExternalStore(
    subscribe,
    () => page,
    () => 0,
  );
}

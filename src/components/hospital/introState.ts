"use client";

import { useSyncExternalStore } from "react";

/**
 * Whether the opening surgery film has finished. A tiny script in the root layout
 * sets <html data-intro="playing"> before first paint on a fresh visit to "/", so
 * returning visitors (same tab) and deep links never see the intro flash.
 */
const EVENT = "intro-change";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

const snapshot = () => document.documentElement.dataset.intro !== "playing";

export function useIntroDone() {
  return useSyncExternalStore(subscribe, snapshot, () => false);
}

export function finishIntro() {
  try {
    sessionStorage.setItem("introSeen", "1");
  } catch {}
  document.documentElement.dataset.intro = "done";
  window.dispatchEvent(new Event(EVENT));
}


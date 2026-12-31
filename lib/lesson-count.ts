"use client";

import { useCallback, useSyncExternalStore } from "react";

// How many times a lesson has been studied, kept in localStorage under the lesson's counterKey
// (the same keys as the old site, e.g. "lesson-count:elif-ile-yusuf-ilk-ders", so old counts carry over).

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another tab changing the same count
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function readCount(key: string): number {
  try {
    return Number(localStorage.getItem(key)) || 0;
  } catch {
    return 0;
  }
}

export function useLessonCount(key: string) {
  // On the server (and the first paint) the count is 0, as on the old site
  const count = useSyncExternalStore(
    subscribe,
    () => readCount(key),
    () => 0,
  );

  const setCount = useCallback(
    (next: number) => {
      try {
        localStorage.setItem(key, String(next));
      } catch {
        // Storage unavailable (e.g. private mode): the count cannot be kept
      }
      listeners.forEach((listener) => listener());
    },
    [key],
  );

  return [count, setCount] as const;
}

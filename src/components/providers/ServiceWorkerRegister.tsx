"use client";

import { useEffect } from "react";

/** Registers the offline service worker. Only runs in production builds —
 * in dev, Turbopack's own HMR and a stale SW fighting for the same cache
 * would be more confusing than helpful. */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

    navigator.serviceWorker.register("/sw.js").catch((error) => {
      console.error("Service worker registration failed:", error);
    });
  }, []);

  return null;
}

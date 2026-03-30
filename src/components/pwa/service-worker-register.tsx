"use client";

import { useEffect } from "react";

export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in navigator)) return;

    // Register a simple SW from /public/sw.js for offline shell caching.
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Best-effort. PWA should not break if SW fails.
    });
  }, []);

  return null;
}


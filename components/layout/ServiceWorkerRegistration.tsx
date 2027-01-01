"use client";

import { useEffect } from "react";

/** Registers the shared service worker in production for static-asset caching. */
export default function ServiceWorkerRegistration() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;
    void navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch((error) => {
      console.error("Could not register the CaseIT service worker.", error);
    });
  }, []);

  return null;
}

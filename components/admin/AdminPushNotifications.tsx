"use client";

import { useEffect, useRef, useState } from "react";
import FadeIn from "@/components/animations/FadeIn";
import WorkbookSheetDropdown from "@/components/admin/WorkbookSheetDropdown";
import { useWorkbookList } from "@/components/admin/WorkbookListContext";
import { useDismissOnOutsideClick } from "@/components/useDismissOnOutsideClick";

function decodeVapidPublicKey(key: string): ArrayBuffer {
  const padding = "=".repeat((4 - (key.length % 4)) % 4);
  const base64 = (key + padding).replace(/-/g, "+").replace(/_/g, "/");
  return Uint8Array.from(atob(base64), (character) => character.charCodeAt(0)).buffer;
}

async function requestPreferences(body: object, signal?: AbortSignal): Promise<unknown> {
  const response = await fetch("/admin/api/push-subscriptions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
  const result: unknown = await response.json();
  if (!response.ok) {
    throw new Error(typeof result === "object" && result !== null && "error" in result && typeof result.error === "string"
      ? result.error : "Could not update notification preferences.");
  }
  return result;
}

type SheetSelectionMap = Record<string, string[]>;

function isSheetSelectionMap(value: unknown): value is SheetSelectionMap {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    && Object.values(value).every((sheetIds) =>
      Array.isArray(sheetIds) && sheetIds.every((id: unknown) => typeof id === "string"));
}

export default function AdminPushNotifications() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [savedSelected, setSavedSelected] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [savedSheetSelections, setSavedSheetSelections] = useState<SheetSelectionMap>({});
  const [sheetSelections, setSheetSelections] = useState<SheetSelectionMap>({});
  const [message, setMessage] = useState("");
  const registration = useRef<ServiceWorkerRegistration | null>(null);
  const preferencesContainer = useRef<HTMLDivElement>(null);
  const { liveWorkbooks: workbooks, error: workbookError } = useWorkbookList();

  function getSelectedSheetIds(workbookId: string): string[] {
    return sheetSelections[workbookId] ?? [];
  }

  useEffect(() => {
    const controller = new AbortController();
    const cancel = () => controller.abort();
    window.addEventListener("caseit-admin-signout", cancel);
    void loadPreferences(controller.signal);
    return () => {
      controller.abort();
      window.removeEventListener("caseit-admin-signout", cancel);
    };
  }, []);

  async function loadPreferences(signal?: AbortSignal) {
    setLoading(true);
    setMessage("");
    try {
      if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
        throw new Error("Push notifications are not supported in this browser.");
      }
      if (Notification.permission === "denied") throw new Error("Notifications are blocked in browser settings.");
      const current = registration.current ?? await navigator.serviceWorker.register("/sw.js", { scope: "/" });
      if (signal?.aborted) return;
      registration.current = current;
      const subscription = await current.pushManager.getSubscription();
      let ids: string[] = [];
      let sheets: SheetSelectionMap = {};
      if (subscription) {
        const result = await requestPreferences({ action: "read-selections", endpoint: subscription.endpoint }, signal);
        if (!result || typeof result !== "object" || !("selected" in result)
          || !Array.isArray(result.selected) || !result.selected.every((id: unknown) => typeof id === "string")) {
          throw new Error("The notification preferences response is invalid.");
        }
        ids = result.selected;
        if (!("sheetSelections" in result) || !isSheetSelectionMap(result.sheetSelections)) {
          throw new Error("The sheet notification preferences response is invalid.");
        }
        sheets = result.sheetSelections;
      }
      if (signal?.aborted) return;
      setSavedSelected(ids);
      setSelected(ids);
      setSavedSheetSelections(sheets);
      setSheetSelections(sheets);
      setLoaded(true);
    } catch (error) {
      if (signal?.aborted) return;
      console.error("Could not load notification preferences.", error);
      setMessage(error instanceof Error ? error.message : "Could not load notification preferences.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }

  function openPreferences() {
    setOpen(true);
    if (loaded) {
      setSelected(savedSelected);
      setSheetSelections(savedSheetSelections);
      setMessage("");
    } else if (!loading) {
      void loadPreferences();
    }
  }

  function closePreferences() {
    setOpen(false);
  }

  useDismissOnOutsideClick(preferencesContainer, open && !busy, closePreferences);

  async function confirm() {
    setBusy(true);
    setMessage("");
    try {
      if (!registration.current) throw new Error("Notifications are not ready. Reopen the menu and try again.");
      if (!workbooks) throw new Error("The workbook list is not available. Sync and try again.");
      const currentSelection = selected.filter((id) => workbooks.some((workbook) => workbook.id === id));
      const currentSheetSelections = Object.fromEntries(currentSelection.map((workbookId) => [
        workbookId, getSelectedSheetIds(workbookId),
      ]));
      if (currentSelection.length && Notification.permission !== "granted") {
        const permission = await Notification.requestPermission();
        if (permission !== "granted") throw new Error(permission === "denied"
          ? "Notifications are blocked in browser settings." : "Notification permission was not granted.");
      }
      let subscription = await registration.current.pushManager.getSubscription();
      if (!subscription && currentSelection.length) {
        const key = process.env.NEXT_PUBLIC_WEB_PUSH_VAPID_PUBLIC_KEY;
        if (!key) throw new Error("Notifications are not configured yet.");
        subscription = await registration.current.pushManager.subscribe({
          userVisibleOnly: true, applicationServerKey: decodeVapidPublicKey(key),
        });
      }
      if (subscription) {
        await requestPreferences({
          action: "save",
          subscription: subscription.toJSON(),
          workbooks: currentSelection,
          sheetPreferences: currentSelection.map((workbookId) => ({
            workbookId,
            sheetIds: currentSheetSelections[workbookId],
          })),
        });
      }
      setSavedSelected(currentSelection);
      setSelected(currentSelection);
      setSavedSheetSelections(currentSheetSelections);
      setSheetSelections(currentSheetSelections);
      setOpen(false);
    } catch (error) {
      console.error("Could not save notification preferences.", error);
      setMessage(error instanceof Error ? error.message : "Could not save notification preferences.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div ref={preferencesContainer} className="relative" onKeyDown={(event) => { if (event.key === "Escape" && !busy) closePreferences(); }}>
      <button
        aria-expanded={open} aria-controls="notification-preferences"
        className="admin-button inline-flex min-h-11 items-center justify-center rounded-md px-4 py-2 text-sm font-semibold"
        onClick={() => { if (open) closePreferences(); else void openPreferences(); }}
        disabled={busy}
        type="button"
      >Notifications</button>
      {open && (
        <div className="absolute left-0 z-30 mt-2">
          <FadeIn className="w-56 max-w-[calc(100vw-2rem)]">
            {!loaded || (!workbooks && !workbookError) ? (
              <div className="rounded-xl border border-white/20 bg-neutral-900 p-3 text-sm text-white shadow-lg" role="status">
                Loading...
              </div>
            ) : (
              <WorkbookSheetDropdown
                busy={busy}
                error={workbookError}
                id="notification-preferences"
                message={message}
                onConfirm={() => void confirm()}
                onSheetSelectionChange={(workbookId, sheetIds) => setSheetSelections((selections) => {
                  const next = { ...selections };
                  if (sheetIds === undefined) delete next[workbookId];
                  else next[workbookId] = sheetIds;
                  return next;
                })}
                onWorkbookChange={(workbookId, selected) => setSelected((ids) => selected
                  ? ids.includes(workbookId) ? ids : [...ids, workbookId]
                  : ids.filter((id) => id !== workbookId))}
                selectedWorkbookIds={selected}
                sheetSelections={sheetSelections}
                title="Notify this device about"
                workbooks={workbooks ?? []}
              />
            )}
          </FadeIn>
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { WorkbookInfo } from "@/lib/admin/adminDataService";
import { fetchManifest } from "@/lib/admin/sheetWorkbookClient";
import WorkbookSheetDropdown from "@/components/admin/WorkbookSheetDropdown";

type SheetOption = { id: string; name: string };
type SheetSelections = Record<string, string[]>;

export default function ViewOnlyWorkbookSelector({
  workbooks,
  selectedWorkbookIds,
  sheetSelections,
  message,
  canCancel,
  compact = false,
  onWorkbookToggle,
  onSheetSelectionChange,
  onSave,
  onCancel,
}: {
  workbooks: WorkbookInfo[];
  selectedWorkbookIds: string[];
  sheetSelections: SheetSelections;
  message: string;
  canCancel: boolean;
  compact?: boolean;
  onWorkbookToggle: (workbookId: string, selected: boolean) => void;
  onSheetSelectionChange: (workbookId: string, sheetIds: string[] | undefined) => void;
  onSave: () => void;
  onCancel: () => void;
}) {
  const [activeWorkbookId, setActiveWorkbookId] = useState<string | null>(null);
  const [sheetsByWorkbook, setSheetsByWorkbook] = useState<Record<string, SheetOption[]>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sheetPlacement, setSheetPlacement] = useState<"right" | "below">("below");
  const sheetController = useRef<AbortController | null>(null);
  const workbookDropdown = useRef<HTMLDivElement>(null);
  const activeWorkbook = workbooks.find((workbook) => workbook.id === activeWorkbookId);
  const activeSheets = activeWorkbookId ? sheetsByWorkbook[activeWorkbookId] : undefined;
  const explicitSelection = activeWorkbookId ? sheetSelections[activeWorkbookId] : undefined;
  const selectedSheetIds = activeSheets && explicitSelection === undefined
    ? activeSheets.map((sheet) => sheet.id)
    : explicitSelection ?? [];

  useEffect(() => () => sheetController.current?.abort(), []);
  useLayoutEffect(() => {
    if (!compact || !activeWorkbookId) return;
    const updatePlacement = () => {
      const bounds = workbookDropdown.current?.getBoundingClientRect();
      setSheetPlacement(bounds && bounds.right + 8 + 224 <= window.innerWidth ? "right" : "below");
    };
    updatePlacement();
    window.addEventListener("resize", updatePlacement);
    return () => window.removeEventListener("resize", updatePlacement);
  }, [activeWorkbookId, compact]);

  async function loadSheets(workbookId: string, force = false) {
    if (!force && sheetsByWorkbook[workbookId]) {
      sheetController.current?.abort();
      sheetController.current = null;
      setLoading(false);
      setError("");
      return;
    }
    sheetController.current?.abort();
    const controller = new AbortController();
    sheetController.current = controller;
    setLoading(true);
    setError("");
    try {
      const manifest = await fetchManifest(workbookId, controller.signal);
      if (controller.signal.aborted) return;
      setSheetsByWorkbook((current) => ({
        ...current,
        [workbookId]: manifest.sheets.map(({ id, name }) => ({ id, name })),
      }));
    } catch (reason) {
      if (controller.signal.aborted) return;
      console.error("Could not load sheet selection options.", reason);
      setError(reason instanceof Error ? reason.message : "Could not load sheets for this workbook.");
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }

  function toggleWorkbook(workbookId: string, selected: boolean) {
    onWorkbookToggle(workbookId, selected);
    if (selected) {
      setActiveWorkbookId(workbookId);
      void loadSheets(workbookId);
    }
    else if (activeWorkbookId === workbookId) setActiveWorkbookId(null);
  }

  if (compact) {
    return (
      <WorkbookSheetDropdown
        defaultAllSheets
        id="loaded-workbook-dropdown"
        message={message}
        onConfirm={onSave}
        onSheetSelectionChange={onSheetSelectionChange}
        onWorkbookChange={onWorkbookToggle}
        selectedWorkbookIds={selectedWorkbookIds}
        sheetSelections={sheetSelections}
        title="Load workbooks and sheets"
        workbooks={workbooks}
      />
    );
  }

  return (
    <div
      ref={workbookDropdown}
      className={compact ? "relative p-3" : "p-5 sm:p-6"}
      id={compact ? "loaded-workbook-dropdown" : "loaded-workbook-preferences"}
    >
      {!compact && (
        <>
          <h2 className="text-xl font-bold text-white">Choose loaded workbooks and sheets</h2>
          <p className="mt-1 text-sm text-white/75">
            Only these workbooks and sheets will load when the PWA opens. The selection is saved on this device.
          </p>
        </>
      )}
      {compact && <p className="text-sm font-semibold">Loaded workbooks and sheets</p>}
      {message && <p className="mt-4 text-sm text-red-200" role="alert">{message}</p>}

      <div className={`mt-3 ${compact ? "block" : "grid min-h-72 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]"}`}>
        <fieldset className="min-w-0">
          <legend className={compact ? "sr-only" : "mb-2 text-sm font-semibold text-white"}>Workbooks</legend>
          <div className={`flex flex-col gap-2 overflow-y-auto pr-1 ${compact ? "max-h-64" : "max-h-[55dvh]"}`}>
            {workbooks.length === 0 && <p className="py-4 text-sm text-white/80">No workbooks are available.</p>}
            {workbooks.map((workbook) => (
              <label
                className={`flex min-w-0 items-center rounded-lg border transition-colors ${
                  selectedWorkbookIds.includes(workbook.id)
                    ? "border-white/60 bg-white/15"
                    : "border-white/20 hover:border-white/40 hover:bg-white/10"
                } ${activeWorkbookId === workbook.id ? "ring-1 ring-white" : ""}`}
                key={workbook.id}
              >
                <span className="flex min-h-11 shrink-0 cursor-pointer items-center px-3">
                  <input
                    checked={selectedWorkbookIds.includes(workbook.id)}
                    className="size-5 accent-white"
                    onChange={(event) => toggleWorkbook(workbook.id, event.target.checked)}
                    type="checkbox"
                  />
                </span>
                <span className="min-h-11 min-w-0 flex-1 cursor-pointer px-2 py-3 text-sm font-semibold text-white">
                  <span className="break-words">{workbook.name}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <section
          className={`min-w-0 ${
            compact
              ? `${!activeWorkbook || !selectedWorkbookIds.includes(activeWorkbook.id) ? "hidden" : ""} absolute z-30 w-56 max-w-[calc(100vw-2rem)] rounded-xl border border-white/20 bg-neutral-900 p-3 shadow-lg ${
                  sheetPlacement === "right" ? "left-full top-0 ml-2" : "right-0 top-full mt-2"
                }`
              : "rounded-lg border border-white/20 bg-black/20 p-3"
          }`}
          aria-label="Sheet selection"
        >
          {!activeWorkbook || !selectedWorkbookIds.includes(activeWorkbook.id) ? (
            <div className="flex min-h-full items-center justify-center py-10 text-center">
              <p className="max-w-xs text-sm text-white/70">Choose a workbook to select which sheets to load.</p>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="min-w-0 break-words text-sm font-semibold text-white">{activeWorkbook.name} sheets</h3>
                {activeSheets && (
                  <button
                    className="min-h-9 rounded border border-white/40 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                    disabled={activeSheets.length === 0}
                    onClick={() => {
                      const allSelected = activeSheets.every((sheet) => selectedSheetIds.includes(sheet.id));
                      onSheetSelectionChange(activeWorkbook.id, allSelected ? [] : undefined);
                    }}
                    type="button"
                  >
                    {activeSheets.every((sheet) => selectedSheetIds.includes(sheet.id))
                      ? "Clear all sheets"
                      : "Choose all sheets"}
                  </button>
                )}
              </div>
              {loading && <p className="py-6 text-sm text-white/80" role="status">Loading sheets...</p>}
              {error && (
                <div className="py-6 text-sm text-red-200" role="alert">
                  <p>{error}</p>
                  <button
                    className="mt-2 underline"
                    onClick={() => {
                      setSheetsByWorkbook((current) => {
                        const next = { ...current };
                        delete next[activeWorkbook.id];
                        return next;
                      });
                      setError("");
                      void loadSheets(activeWorkbook.id, true);
                    }}
                    type="button"
                  >
                    Retry
                  </button>
                </div>
              )}
              {!loading && !error && activeSheets && (
                <div className={`mt-3 flex flex-col gap-1 overflow-y-auto pr-1 ${compact ? "max-h-52" : "max-h-[45dvh]"}`}>
                  {activeSheets.length === 0 && <p className="py-4 text-sm text-white/80">No sheets are available.</p>}
                  {activeSheets.map((sheet) => (
                    <label
                      className="flex min-h-10 cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-sm text-white/80 transition-colors hover:bg-white/10"
                      key={sheet.id}
                    >
                      <input
                        checked={selectedSheetIds.includes(sheet.id)}
                        className="size-4 shrink-0 accent-white"
                        onChange={(event) => {
                          const ids = event.target.checked
                            ? selectedSheetIds.includes(sheet.id) ? selectedSheetIds : [...selectedSheetIds, sheet.id]
                            : selectedSheetIds.filter((id) => id !== sheet.id);
                          onSheetSelectionChange(activeWorkbook.id, ids);
                        }}
                        type="checkbox"
                      />
                      <span className="break-words">{sheet.name}</span>
                    </label>
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </div>

      <div className={`${compact ? "mt-3" : "mt-5"} flex flex-wrap gap-2`}>
        <button
          className="admin-button admin-button-primary min-h-11 rounded-md px-4 py-2 text-sm font-semibold"
          onClick={onSave}
          type="button"
        >
          Save selection
        </button>
        {canCancel && (
          <button
            className="admin-button min-h-11 rounded-md px-4 py-2 text-sm font-semibold"
            onClick={onCancel}
            type="button"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}

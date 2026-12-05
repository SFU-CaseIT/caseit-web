"use client";

import { useLayoutEffect, useRef, useState } from "react";
import FadeIn from "@/components/animations/FadeIn";
import type { WorkbookInfo } from "@/lib/admin/adminDataService";

export type WorkbookSheetOption = { id: string; name: string };
export type WorkbookSheetSelections = Record<string, string[]>;

function isWorkbookSheetOptions(value: unknown): value is WorkbookSheetOption[] {
  return Array.isArray(value) && value.every((sheet: unknown) =>
    typeof sheet === "object" && sheet !== null
    && "id" in sheet && typeof sheet.id === "string"
    && "name" in sheet && typeof sheet.name === "string");
}

export default function WorkbookSheetDropdown({
  id,
  title,
  workbooks,
  selectedWorkbookIds,
  sheetSelections,
  defaultAllSheets = false,
  busy = false,
  message = "",
  error = "",
  confirmDisabled = false,
  onWorkbookChange,
  onSheetSelectionChange,
  onConfirm,
}: {
  id: string;
  title: string;
  workbooks: WorkbookInfo[];
  selectedWorkbookIds: string[];
  sheetSelections: WorkbookSheetSelections;
  defaultAllSheets?: boolean;
  busy?: boolean;
  message?: string;
  error?: string;
  confirmDisabled?: boolean;
  onWorkbookChange: (workbookId: string, selected: boolean) => void;
  onSheetSelectionChange: (workbookId: string, sheetIds: string[] | undefined) => void;
  onConfirm: () => void;
}) {
  const [activeWorkbookId, setActiveWorkbookId] = useState<string | null>(null);
  const [sheets, setSheets] = useState<WorkbookSheetOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [sheetError, setSheetError] = useState("");
  const [sheetPlacement, setSheetPlacement] = useState<"right" | "below">("below");
  const request = useRef(0);
  const dropdown = useRef<HTMLDivElement>(null);
  const activeWorkbook = workbooks.find((workbook) => workbook.id === activeWorkbookId);
  const explicitSelection = activeWorkbookId ? sheetSelections[activeWorkbookId] : undefined;
  const selectedSheetIds = explicitSelection ?? (defaultAllSheets ? sheets.map((sheet) => sheet.id) : []);

  useLayoutEffect(() => {
    if (!activeWorkbookId || !selectedWorkbookIds.includes(activeWorkbookId)) return;
    const updatePlacement = () => {
      const bounds = dropdown.current?.getBoundingClientRect();
      setSheetPlacement(bounds && bounds.right + 8 + 224 <= window.innerWidth ? "right" : "below");
    };
    updatePlacement();
    window.addEventListener("resize", updatePlacement);
    return () => window.removeEventListener("resize", updatePlacement);
  }, [activeWorkbookId, selectedWorkbookIds]);

  async function loadSheets(workbookId: string) {
    const requestId = ++request.current;
    setSheets([]);
    setLoading(true);
    setSheetError("");
    try {
      const response = await fetch(`/admin/api/workbook?workbookId=${encodeURIComponent(workbookId)}`, {
        cache: "no-store",
      });
      const result: unknown = await response.json();
      if (!response.ok || typeof result !== "object" || result === null
        || !("sheets" in result) || !isWorkbookSheetOptions(result.sheets)) {
        throw new Error("Could not load this workbook's sheets.");
      }
      if (requestId === request.current) setSheets(result.sheets);
    } catch (reason) {
      if (requestId === request.current) {
        setSheetError(reason instanceof Error ? reason.message : "Could not load this workbook's sheets.");
      }
    } finally {
      if (requestId === request.current) setLoading(false);
    }
  }

  function toggleWorkbook(workbookId: string, selected: boolean) {
    onWorkbookChange(workbookId, selected);
    if (selected) {
      setActiveWorkbookId(workbookId);
      void loadSheets(workbookId);
    } else {
      request.current += 1;
      setLoading(false);
      setActiveWorkbookId((current) => current === workbookId ? null : current);
    }
  }

  return (
    <div ref={dropdown} className="relative rounded-xl border border-white/20 bg-neutral-900 p-3 text-left text-white shadow-lg" id={id}>
      <p className="text-sm font-semibold">{title}</p>
      {busy && <p className="mt-3 text-sm text-white/80" role="status">Saving...</p>}
      {message && <p className="mt-3 text-sm text-red-200" role="alert">{message}</p>}
      {error && <p className="mt-3 text-sm text-red-200" role="alert">{error}</p>}
      <div className="mt-1 flex max-h-60 flex-col overflow-y-auto">
        {workbooks.length === 0 && <p className="py-2 text-sm text-white/80">No workbooks available.</p>}
        {workbooks.map((workbook) => (
          <label
            className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-2 py-1 text-sm transition-colors ${
              selectedWorkbookIds.includes(workbook.id)
                ? "border-white/60 bg-white/15 text-white"
                : "border-transparent text-white/80 hover:border-white/20 hover:bg-white/10"
            }`}
            key={workbook.id}
          >
            <input
              checked={selectedWorkbookIds.includes(workbook.id)}
              className="size-5 shrink-0 accent-white"
              disabled={busy}
              onChange={(event) => toggleWorkbook(workbook.id, event.target.checked)}
              type="checkbox"
            />
            <span className="break-words">{workbook.name}</span>
          </label>
        ))}
      </div>
      <button
        className="admin-button admin-button-primary mt-2 min-h-11 w-full rounded-md px-3 py-1 text-sm font-semibold"
        disabled={busy || confirmDisabled || loading || Boolean(sheetError)}
        onClick={onConfirm}
        type="button"
      >
        Confirm
      </button>

      {activeWorkbook && selectedWorkbookIds.includes(activeWorkbook.id) && (
        <FadeIn
          className={`absolute z-30 w-56 max-w-[calc(100vw-2rem)] ${
            sheetPlacement === "right" ? "left-full top-0 ml-2" : "right-0 top-full mt-2"
          }`}
          key={activeWorkbook.id}
        >
          <div className="rounded-xl border border-white/20 bg-neutral-900 p-3 text-left text-white shadow-lg">
            <p className="mb-1 text-sm font-semibold">{activeWorkbook.name} sheets</p>
            {loading && <p className="py-2 text-sm text-white/80" role="status">Loading sheets...</p>}
            {sheetError && (
              <div className="py-2 text-sm text-red-200" role="alert">
                <p>{sheetError}</p>
                <button
                  className="mt-1 underline"
                  disabled={busy}
                  onClick={() => void loadSheets(activeWorkbook.id)}
                  type="button"
                >
                  Retry
                </button>
              </div>
            )}
            {!loading && !sheetError && (
              <>
                <button
                  className="mb-1 min-h-8 rounded border border-white/40 px-2 text-xs font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white disabled:opacity-50"
                  disabled={busy || sheets.length === 0}
                  onClick={() => {
                    const allSelected = sheets.length > 0
                      && sheets.every((sheet) => selectedSheetIds.includes(sheet.id));
                    onSheetSelectionChange(activeWorkbook.id, allSelected ? [] : undefined);
                  }}
                  type="button"
                >
                  {sheets.length > 0 && sheets.every((sheet) => selectedSheetIds.includes(sheet.id))
                    ? "Clear all sheets"
                    : "Choose all sheets"}
                </button>
                <div className="flex max-h-60 flex-col overflow-y-auto">
                  {sheets.length === 0 && <p className="py-2 text-sm text-white/80">No sheets available.</p>}
                  {sheets.map((sheet) => (
                    <label
                      className="flex min-h-9 cursor-pointer items-center gap-2 rounded px-2 py-1 text-sm text-white/80 transition-colors hover:bg-white/10"
                      key={sheet.id}
                    >
                      <input
                        checked={selectedSheetIds.includes(sheet.id)}
                        className="size-4 shrink-0 accent-white"
                        disabled={busy}
                        onChange={(event) => onSheetSelectionChange(
                          activeWorkbook.id,
                          event.target.checked
                            ? selectedSheetIds.includes(sheet.id)
                              ? selectedSheetIds
                              : [...selectedSheetIds, sheet.id]
                            : selectedSheetIds.filter((sheetId) => sheetId !== sheet.id),
                        )}
                        type="checkbox"
                      />
                      <span className="break-words">{sheet.name}</span>
                    </label>
                  ))}
                </div>
              </>
            )}
          </div>
        </FadeIn>
      )}
    </div>
  );
}

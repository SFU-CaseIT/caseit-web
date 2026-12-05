"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { Cell, DataGrid, renderTextEditor, type Column, type Renderers } from "react-data-grid";
import "react-data-grid/lib/styles.css";
import type * as XLSX from "xlsx";
import { LoadingSpinner } from "@/components/animations/LoadingSpinner";
import FadeIn from "@/components/animations/FadeIn";
import ViewOnlyWorkbookSelector from "@/components/admin/ViewOnlyWorkbookSelector";
import EditableTabs from "@/components/admin/EditableTabs";
import { useWorkbookList } from "@/components/admin/WorkbookListContext";
import { useDismissOnOutsideClick } from "@/components/useDismissOnOutsideClick";
import { readXlsxAppearance } from "@/lib/admin/xlsxAppearance";
import {
  cacheSnapshot,
  fetchManifest,
  fetchWorkbooks,
  loadSnapshot,
  readCachedSnapshot,
  saveSnapshot,
  saveWorkbookList,
  type WorkbookSnapshot,
} from "@/lib/admin/sheetWorkbookClient";
import {
  type AdminWorkbookData,
  type AdminSheetData,
  type CellValue,
  type CellAppearance,
  type SheetManifest,
  type WorkbookInfo,
} from "@/lib/admin/adminDataService";

type GridRow = Record<string, CellValue> & { id: number };
type EditorHandle = {
  save: () => Promise<boolean>;
  undo: () => void;
  importFile: () => void;
  refetch: () => void;
  exportFile: () => void;
  deleteSheet: () => void;
  revision: () => string | null;
  getSheets: () => { id: string; name: string }[];
  getSheet: (id: string) => AdminSheetData | undefined;
  addSheet: (sheet: AdminSheetData) => string | null;
  removeSheet: (id: string) => void;
};
type EditorState = { dirty: boolean; busy: boolean; ready: boolean; hasSheet: boolean; status: string };
type SheetMove = { source: string; destination: string };

function orderWorkbookSaves(ids: string[], moves: SheetMove[]): string[] | null {
  const result: string[] = [];
  const visiting = new Set<string>();
  const visited = new Set<string>();
  function visit(id: string): boolean {
    if (visiting.has(id)) return false;
    if (visited.has(id)) return true;
    visiting.add(id);
    for (const move of moves) {
      if (move.source === id && !visit(move.destination)) return false;
    }
    visiting.delete(id);
    visited.add(id);
    result.push(id);
    return true;
  }
  return ids.every(visit) ? result : null;
}

function moveItem<T>(items: T[], from: number, to: number): T[] {
  if (from < 0 || from === to || to < 0 || to >= items.length) return items;
  const result = [...items];
  const [item] = result.splice(from, 1);
  result.splice(to, 0, item);
  return result;
}

function columnName(index: number): string {
  let name = "";
  let value = index + 1;

  while (value > 0) {
    const remainder = (value - 1) % 26;
    name = String.fromCharCode(65 + remainder) + name;
    value = Math.floor((value - 1) / 26);
  }

  return name;
}

function getRowHeight(row: GridRow, sheet: AdminSheetData): number {
  let height = 35;
  for (const column of sheet.columns) {
    const address = `${column}${row.id + 1}`;
    const value = row[column];
    const formatted = sheet.formattedDates?.[address];
    const text = formatted && value === formatted.value ? formatted.text : value == null ? "" : String(value);
    if (!text) continue;

    const style = sheet.appearance?.[address];
    const fontSize = style?.fontSize ? style.fontSize * 4 / 3 : 14;
    const charsPerLine = Math.max(1, Math.floor(144 / (fontSize * 0.58)));
    const lines = text.split("\n").reduce((total, line) => total + Math.max(1, Math.ceil(Array.from(line).length / charsPerLine)), 0);
    height = Math.max(height, Math.ceil(lines * fontSize * 1.35 + 16));
  }
  return height;
}

function cloneWorkbook(data: AdminWorkbookData): AdminWorkbookData {
  return {
    sheets: data.sheets.map((sheet) => ({
      ...sheet,
      columns: [...sheet.columns],
      rows: sheet.rows.map((row) => ({ ...row })),
    })),
  };
}

function filterSheetManifest(manifest: SheetManifest, visibleSheetIds?: string[]): SheetManifest {
  if (visibleSheetIds === undefined) return manifest;
  const visible = new Set(visibleSheetIds);
  return { ...manifest, sheets: manifest.sheets.filter((sheet) => visible.has(sheet.id)) };
}

function filterWorkbookSnapshot(snapshot: WorkbookSnapshot, visibleSheetIds?: string[]): WorkbookSnapshot {
  if (visibleSheetIds === undefined) return snapshot;
  const visible = new Set(visibleSheetIds);
  return {
    manifest: filterSheetManifest(snapshot.manifest, visibleSheetIds),
    workbook: {
      sheets: snapshot.workbook.sheets.filter((sheet) => visible.has(sheet.id)),
    },
  };
}

function workbookToData(
  xlsx: typeof import("xlsx"),
  workbook: XLSX.WorkBook,
  appearance: Record<string, Record<string, CellAppearance>> = {},
): AdminWorkbookData {
  return {
    sheets: workbook.SheetNames.map((name) => {
      const worksheet = workbook.Sheets[name];
      const range = worksheet["!ref"] ? xlsx.utils.decode_range(worksheet["!ref"]) : null;
      if (range && (range.e.r >= 100_000 || range.e.c >= 16_384)) {
        throw new Error("A sheet exceeds the supported row or column limit.");
      }
      const columns = Array.from({ length: (range?.e.c ?? 0) + 1 }, (_, index) => columnName(index));
      const rows: GridRow[] = Array.from({ length: range ? range.e.r + 1 : 0 }, (_, id) => ({ id }));
      const formattedDates: NonNullable<AdminWorkbookData["sheets"][number]["formattedDates"]> = {};
      for (const [address, entry] of Object.entries(worksheet)) {
        if (!/^[A-Z]{1,3}[1-9][0-9]*$/.test(address)) continue;
        const { r, c } = xlsx.utils.decode_cell(address);
        const cell = entry as XLSX.CellObject;
        if (!rows[r] || !columns[c]) continue;
        const value = cell.f ? `=${cell.f}` : cell.v;
        if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
          rows[r][columns[c]] = value;
          if (typeof value === "number" && typeof cell.z === "string" && typeof cell.w === "string" && xlsx.SSF.is_date(cell.z)) {
            formattedDates[address] = { value, text: cell.w };
          }
        } else if (value != null) {
          rows[r][columns[c]] = String(value);
        }
      }
      return { id: crypto.randomUUID(), name, columns, rows, appearance: appearance[name], formattedDates };
    }),
  };
}

function dataToWorkbook(xlsx: typeof import("xlsx"), data: AdminWorkbookData): XLSX.WorkBook {
  const workbook = xlsx.utils.book_new();

  data.sheets.forEach((sheet) => {
    const values = sheet.rows.map((row) => sheet.columns.map((column) => row[column] ?? ""));
    const worksheet = xlsx.utils.aoa_to_sheet(values);
    values.forEach((row, rowIndex) =>
      row.forEach((value, columnIndex) => {
        if (typeof value === "string" && value.startsWith("=") && value.length > 1) {
          const address = xlsx.utils.encode_cell({ r: rowIndex, c: columnIndex });
          worksheet[address] = { t: "n", f: value.slice(1), v: 0 };
        }
      }),
    );
    xlsx.utils.book_append_sheet(workbook, worksheet, sheet.name.slice(0, 31) || "Sheet");
  });

  return workbook;
}

function uniqueSheetName(name: string, usedNames: Set<string>, fallback: string): string {
  const baseName = name.trim() ? name.slice(0, 31) : fallback;
  let result = baseName;
  let suffix = 2;
  while (usedNames.has(result.toLowerCase())) {
    result = `${baseName.slice(0, 31 - String(suffix).length - 1)}_${suffix}`;
    suffix += 1;
  }
  usedNames.add(result.toLowerCase());
  return result;
}

type SheetSelections = Record<string, string[]>;
type StoredWorkbookPreference = {
  workbookIds: string[];
  sheetSelections?: SheetSelections;
};

function readWorkbookPreference(key: string, workbooks: WorkbookInfo[]) {
  const raw = window.localStorage.getItem(key);
  if (raw === null) return { configured: false, workbookIds: [], sheetSelections: {} };
  const value: unknown = JSON.parse(raw);
  if (typeof value !== "object" || value === null || !("workbookIds" in value)
    || !Array.isArray(value.workbookIds)
    || !value.workbookIds.every((id: unknown) => typeof id === "string")) {
    throw new Error("The saved workbook selection is invalid.");
  }
  const sheetSelections: SheetSelections = {};
  if ("sheetSelections" in value && value.sheetSelections !== undefined) {
    if (typeof value.sheetSelections !== "object" || value.sheetSelections === null
      || Array.isArray(value.sheetSelections)
      || !Object.values(value.sheetSelections).every((ids) =>
        Array.isArray(ids) && ids.every((id: unknown) => typeof id === "string"))) {
      throw new Error("The saved sheet selection is invalid.");
    }
    Object.entries(value.sheetSelections).forEach(([workbookId, ids]) => {
      sheetSelections[workbookId] = [...new Set(ids as string[])];
    });
  }
  const available = new Set(workbooks.map((workbook) => workbook.id));
  const workbookIds = [...new Set(value.workbookIds)].filter((id) => available.has(id));
  const availableSheetSelections = Object.fromEntries(
    Object.entries(sheetSelections).filter(([workbookId]) => available.has(workbookId)),
  );
  return { configured: true, workbookIds, sheetSelections: availableSheetSelections };
}

function writeWorkbookPreference(key: string, workbookIds: string[], sheetSelections: SheetSelections) {
  const preference: StoredWorkbookPreference = { workbookIds, sheetSelections };
  window.localStorage.setItem(key, JSON.stringify(preference));
}

export default function AdminWorkbookEditor({
  userId,
  viewOnly,
}: {
  userId: string;
  viewOnly: boolean;
}) {
  const {
    setSavedWorkbooks, setLiveWorkbooks, setWorkbookListError, setWorkbookSheetReader,
  } = useWorkbookList();
  const [workbooks, setWorkbooks] = useState<WorkbookInfo[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [visitedIds, setVisitedIds] = useState<string[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState("");
  const [listStatus, setListStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [savingAll, setSavingAll] = useState(false);
  const [refetchingList, setRefetchingList] = useState(false);
  const [syncTarget] = useState(() => {
    const target = document.getElementById("workbook-sync-action");
    if (!target) throw new Error("Workbook sync action target is missing.");
    return target;
  });
  const [selectionTarget] = useState(() => {
    const target = document.getElementById("workbook-selection-action");
    return viewOnly ? target : null;
  });
  const [editingList, setEditingList] = useState(false);
  const [undoingAll, startUndoAll] = useTransition();
  const [editorStates, setEditorStates] = useState<Record<string, EditorState>>({});
  const [baseline, setBaseline] = useState<WorkbookInfo[]>([]);
  const [deleted, setDeleted] = useState<{ id: string; name: string; revision: string | null }[]>([]);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [moves, setMoves] = useState<SheetMove[]>([]);
  const [pendingMove, setPendingMove] = useState<{ source: string; destination: string; sheet: string } | null>(null);
  const [dropTarget, setDropTarget] = useState<string | null>(null);
  const deleteMenu = useRef<HTMLDivElement>(null);
  const workbookSelectionMenu = useRef<HTMLDivElement>(null);
  const [loadedWorkbookIds, setLoadedWorkbookIds] = useState<string[]>([]);
  const [draftWorkbookIds, setDraftWorkbookIds] = useState<string[]>([]);
  const [loadedSheetSelections, setLoadedSheetSelections] = useState<SheetSelections>({});
  const [draftSheetSelections, setDraftSheetSelections] = useState<SheetSelections>({});
  const [workbookPreferenceReady, setWorkbookPreferenceReady] = useState(!viewOnly);
  const [workbookPreferenceConfigured, setWorkbookPreferenceConfigured] = useState(false);
  const [workbookPreferencesOpen, setWorkbookPreferencesOpen] = useState(false);
  const [workbookPreferenceMessage, setWorkbookPreferenceMessage] = useState("");
  const editorRefs = useRef<Record<string, EditorHandle | null>>({});
  const workbookPreferenceKey = `caseit:view-only-workbooks:v1:${userId}`;
  const readWorkbookSheets = useCallback((id: string) => editorRefs.current[id]?.getSheets(), []);
  const visibleWorkbooks = viewOnly
    ? workbooks.filter((workbook) => loadedWorkbookIds.includes(workbook.id))
    : workbooks;
  const listDirty = JSON.stringify(workbooks) !== JSON.stringify(baseline);
  const anyDirty = listDirty || deleted.length > 0 || Object.values(editorStates).some((state) => state.dirty);
  const selectedState = selectedId ? editorStates[selectedId] : undefined;
  const controlsDisabled = busy || savingAll || undoingAll || refetchingList || editingList || Boolean(pendingMove) || Boolean(selectedState?.busy);
  const statusMessage = listError || selectedState?.status || listStatus;
  const statusIsError = Boolean(listError) || /^(Could not|The workbook changed|The saved|You do not|Your session)/.test(statusMessage);
  useDismissOnOutsideClick(deleteMenu, deleteOpen, () => setDeleteOpen(false));
  useDismissOnOutsideClick(
    workbookSelectionMenu,
    workbookPreferencesOpen && workbookPreferenceConfigured && loadedWorkbookIds.length > 0,
    () => setWorkbookPreferencesOpen(false),
  );

  useEffect(() => {
    const controller = new AbortController();
    const cancelLoad = () => controller.abort();
    window.addEventListener("caseit-admin-signout", cancelLoad);
    async function loadList() {
      try {
        const result = await fetchWorkbooks(controller.signal);
        if (!controller.signal.aborted) {
          setBaseline(result);
          setWorkbooks(result);
          setSavedWorkbooks(result);
          setWorkbookListError("");
          if (viewOnly) {
            try {
              const preference = readWorkbookPreference(workbookPreferenceKey, result);
              setLoadedWorkbookIds(preference.workbookIds);
              setDraftWorkbookIds(preference.workbookIds);
              setLoadedSheetSelections(preference.sheetSelections);
              setDraftSheetSelections(preference.sheetSelections);
              setWorkbookPreferenceConfigured(preference.configured);
              setWorkbookPreferencesOpen(!preference.configured || preference.workbookIds.length === 0);
            } catch (error) {
              console.error("Could not load the saved workbook selection.", error);
              setWorkbookPreferenceMessage("The saved workbook selection could not be read. Choose your workbooks again.");
              setLoadedWorkbookIds([]);
              setDraftWorkbookIds([]);
              setLoadedSheetSelections({});
              setDraftSheetSelections({});
              setWorkbookPreferencesOpen(true);
            } finally {
              setWorkbookPreferenceReady(true);
            }
          }
        }
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("Could not load workbooks.", error);
        setListError(error instanceof Error ? error.message : "Could not load workbooks.");
        setWorkbookListError("Could not load workbooks. Use Sync to try again.");
      } finally {
        if (!controller.signal.aborted) setLoadingList(false);
      }
    }
    void loadList();
    return () => {
      controller.abort();
      window.removeEventListener("caseit-admin-signout", cancelLoad);
    };
  }, [setSavedWorkbooks, setWorkbookListError, viewOnly, workbookPreferenceKey]);

  useEffect(() => {
    if (!loadingList) setLiveWorkbooks(workbooks);
  }, [workbooks, loadingList, setLiveWorkbooks]);

  useEffect(() => {
    setWorkbookSheetReader(readWorkbookSheets);
    return () => setWorkbookSheetReader(null);
  }, [readWorkbookSheets, setWorkbookSheetReader]);

  function selectWorkbook(id: string) {
    if (controlsDisabled) return;
    setDeleteOpen(false);
    setVisitedIds((previous) => previous.includes(id) ? previous : [...previous, id]);
    setSelectedId(id);
  }

  function addWorkbook() {
    if (viewOnly || controlsDisabled || loadingList || workbooks.length >= 500) return;
    setDeleteOpen(false);
    const workbook = { id: crypto.randomUUID(), name: "New workbook" };
    setWorkbooks((current) => [...current, workbook]);
    setVisitedIds((current) => [...current, workbook.id]);
    setSelectedId(workbook.id);
    setListError("");
    setListStatus("");
  }

  function deleteWorkbook() {
    if (viewOnly) return;
    if (!selectedId) return;
    if (moves.length) {
      setListError("Save or undo sheet moves before deleting a workbook.");
      return;
    }
    const id = selectedId;
    const saved = baseline.some((item) => item.id === id);
    const revision = saved ? editorRefs.current[id]?.revision() : null;
    if (saved) {
      if (!revision || revision === "pending") {
        setListError("Could not delete the workbook without a loaded revision. Sync and try again.");
        return;
      }
    }
    const name = workbooks.find((item) => item.id === id)?.name;
    if (!name) return;
    setDeleted((items) => [...items, { id, name, revision: revision ?? null }]);
    setWorkbooks((items) => items.filter((item) => item.id !== id));
    setSelectedId(null);
    setListError("");
    setListStatus("");
  }

  async function saveAll() {
    if (viewOnly) return;
    setSavingAll(true);
    setListError("");
    setListStatus("");
    try {
      if (listDirty) {
        await saveWorkbookList(baseline, workbooks, deleted.flatMap((item) => item.revision ? [{ id: item.id, revision: item.revision }] : []));
        setBaseline(workbooks);
        setSavedWorkbooks(workbooks);
        setWorkbookListError("");
      }
      const deletedIds = new Set(deleted.map((item) => item.id));
      setDeleted([]);
      setVisitedIds((ids) => ids.filter((id) => !deletedIds.has(id)));
      setEditorStates((states) => Object.fromEntries(Object.entries(states).filter(([id]) => !deletedIds.has(id))));
      const saveOrder = orderWorkbookSaves(visitedIds, moves);
      if (!saveOrder) throw new Error("Save or undo the current sheet moves before moving sheets in both directions.");
      for (const id of saveOrder) {
        if (deleted.some((item) => item.id === id)) continue;
        if (editorStates[id]?.dirty && !(await editorRefs.current[id]?.save())) {
          const name = workbooks.find((workbook) => workbook.id === id)?.name ?? "A workbook";
          throw new Error(`${name} could not be saved. Previously saved changes remain saved; other drafts are preserved. Select the workbook for details.`);
        }
        setMoves((current) => current.filter((move) => move.source !== id));
      }
      setListStatus("Changes saved");
    } catch (error) {
      console.error("Could not save all workbook changes.", error);
      setListError(error instanceof Error ? error.message : "Could not save all workbook changes.");
    } finally {
      setSavingAll(false);
    }
  }

  function undoAll() {
    if (viewOnly) return;
    if (!window.confirm("Discard all unsaved changes across every workbook?")) return;
    startUndoAll(() => {
      setWorkbooks(baseline);
      setDeleted([]);
      setMoves([]);
      const savedIds = new Set(baseline.map((item) => item.id));
      visitedIds.filter((id) => savedIds.has(id)).forEach((id) => editorRefs.current[id]?.undo());
      setVisitedIds((ids) => ids.filter((id) => savedIds.has(id)));
      setEditorStates((states) => Object.fromEntries(Object.entries(states).filter(([id]) => savedIds.has(id))));
      setSelectedId((id) => id && savedIds.has(id) ? id : null);
      setListError("");
      setListStatus("");
    });
  }

  async function refetchAll() {
    setRefetchingList(true);
    setListError("");
    setListStatus("");
    const controller = new AbortController();
    const cancel = () => controller.abort();
    window.addEventListener("caseit-admin-signout", cancel);
    try {
      const latest = await fetchWorkbooks(controller.signal);
      if (controller.signal.aborted) return;
      setBaseline(latest);
      setWorkbooks(latest);
      setSavedWorkbooks(latest);
      setWorkbookListError("");
      if (viewOnly) {
        const availableIds = new Set(latest.map((workbook) => workbook.id));
        const reconciled = loadedWorkbookIds.filter((id) => availableIds.has(id));
        const reconciledSheets = Object.fromEntries(
          Object.entries(loadedSheetSelections).filter(([workbookId]) => reconciled.includes(workbookId)),
        );
        setLoadedWorkbookIds(reconciled);
        setDraftWorkbookIds(reconciled);
        setLoadedSheetSelections(reconciledSheets);
        setDraftSheetSelections(reconciledSheets);
        try {
          if (workbookPreferenceConfigured) {
            writeWorkbookPreference(workbookPreferenceKey, reconciled, reconciledSheets);
          }
        } catch (error) {
          console.error("Could not reconcile the saved workbook selection.", error);
          setWorkbookPreferenceMessage("The workbook list was updated, but this device's selection could not be saved.");
        }
        setVisitedIds((ids) => ids.filter((id) => reconciled.includes(id)));
        setEditorStates((states) => Object.fromEntries(
          Object.entries(states).filter(([id]) => reconciled.includes(id)),
        ));
      } else {
        setVisitedIds((ids) => ids.filter((id) => latest.some((item) => item.id === id)));
        setEditorStates((states) => Object.fromEntries(Object.entries(states).filter(([id]) => latest.some((item) => item.id === id))));
      }
      const visibleIds = new Set(viewOnly
        ? loadedWorkbookIds.filter((id) => latest.some((item) => item.id === id))
        : latest.map((item) => item.id));
      if (selectedId && visibleIds.has(selectedId)) {
        editorRefs.current[selectedId]?.refetch();
      } else {
        setSelectedId(null);
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      console.error("Could not re-fetch workbooks.", error);
      setListError(error instanceof Error ? error.message : "Could not sync workbooks.");
    } finally {
      window.removeEventListener("caseit-admin-signout", cancel);
      if (!controller.signal.aborted) setRefetchingList(false);
    }
  }

  const reportState = useCallback((id: string, state: EditorState) => {
    setEditorStates((current) => {
      const previous = current[id];
      if (previous && previous.dirty === state.dirty && previous.busy === state.busy
        && previous.ready === state.ready && previous.hasSheet === state.hasSheet && previous.status === state.status) return current;
      return { ...current, [id]: state };
    });
  }, []);

  function moveSheet(source: string, sheet: string, destination: string) {
    if (viewOnly || controlsDisabled || source === destination || !workbooks.some((workbook) => workbook.id === destination)) return;
    if (!orderWorkbookSaves(visitedIds, [...moves, { source, destination }])) {
      setListError("Save or undo the current sheet moves before moving sheets in both directions.");
      return;
    }
    setListError("");
    setListStatus("");
    setVisitedIds((ids) => ids.includes(destination) ? ids : [...ids, destination]);
    setPendingMove({ source, destination, sheet });
  }

  useEffect(() => {
    if (!pendingMove) return;
    const state = editorStates[pendingMove.destination];
    if (!state || state.busy) return;
    const source = editorRefs.current[pendingMove.source];
    const destination = editorRefs.current[pendingMove.destination];
    const sheet = source?.getSheet(pendingMove.sheet);
    if (!state.ready || !source || !destination || !sheet) {
      setListError("Could not move the sheet. Check that both workbooks are loaded and try again.");
      setPendingMove(null);
      return;
    }
    const error = destination.addSheet({ ...sheet, id: crypto.randomUUID() });
    if (error) {
      setListError(error);
    } else {
      source.removeSheet(sheet.id);
      setMoves((current) => [...current, { source: pendingMove.source, destination: pendingMove.destination }]);
      setListStatus(`Moved ${sheet.name}. Save changes to confirm.`);
    }
    setPendingMove(null);
  }, [pendingMove, editorStates]);

  function openWorkbookPreferences() {
    setDraftWorkbookIds(loadedWorkbookIds);
    setDraftSheetSelections(loadedSheetSelections);
    setWorkbookPreferenceMessage("");
    setWorkbookPreferencesOpen(true);
  }

  function saveWorkbookPreferences() {
    try {
      const availableIds = new Set(workbooks.map((workbook) => workbook.id));
      const nextIds = draftWorkbookIds.filter((id) => availableIds.has(id));
      const nextSheetSelections = Object.fromEntries(
        Object.entries(draftSheetSelections).filter(([workbookId]) => nextIds.includes(workbookId)),
      );
      writeWorkbookPreference(workbookPreferenceKey, nextIds, nextSheetSelections);
      setLoadedWorkbookIds(nextIds);
      setDraftWorkbookIds(nextIds);
      setLoadedSheetSelections(nextSheetSelections);
      setDraftSheetSelections(nextSheetSelections);
      setWorkbookPreferenceConfigured(true);
      setWorkbookPreferencesOpen(false);
      setWorkbookPreferenceMessage("");
      setVisitedIds((ids) => ids.filter((id) => nextIds.includes(id)));
      setEditorStates((states) => Object.fromEntries(
        Object.entries(states).filter(([id]) => nextIds.includes(id)),
      ));
      setSelectedId((id) => id && nextIds.includes(id) ? id : null);
      if (nextIds.length === 0) setWorkbookPreferencesOpen(true);
    } catch (error) {
      console.error("Could not save the workbook selection.", error);
      setWorkbookPreferenceMessage("Could not save this device's workbook selection. Check browser storage access and try again.");
    }
  }

  return (
    <section className="mt-8 overflow-hidden rounded-2xl border border-white/20 bg-black/20" aria-label="CaseIT workbook editor">
      {createPortal(
        <button className="admin-button admin-button-primary inline-flex min-h-11 items-center justify-center rounded-md px-4 py-2 text-sm font-semibold" disabled={controlsDisabled || anyDirty || loadingList} onClick={() => void refetchAll()} type="button">{refetchingList ? <LoadingSpinner label="Syncing..." /> : "Sync"}</button>,
        syncTarget,
      )}
      {viewOnly && selectionTarget && createPortal(
        <div
          ref={workbookSelectionMenu}
          className="relative"
          onKeyDown={(event) => {
            if (event.key === "Escape" && workbookPreferenceConfigured && loadedWorkbookIds.length > 0) {
              setWorkbookPreferencesOpen(false);
            }
          }}
        >
          <button
            aria-expanded={workbookPreferencesOpen}
            aria-controls={workbookPreferenceConfigured && loadedWorkbookIds.length > 0
              ? "loaded-workbook-dropdown"
              : "loaded-workbook-preferences"}
            className="admin-button inline-flex min-h-11 items-center justify-center rounded-md px-4 py-2 text-sm font-semibold"
            disabled={controlsDisabled || !workbookPreferenceReady}
            onClick={() => {
              if (workbookPreferencesOpen && workbookPreferenceConfigured && loadedWorkbookIds.length > 0) {
                setWorkbookPreferencesOpen(false);
              } else {
                openWorkbookPreferences();
              }
            }}
            type="button"
          >
            Loaded workbooks
          </button>
          {workbookPreferenceReady && workbookPreferencesOpen
            && workbookPreferenceConfigured && loadedWorkbookIds.length > 0 && (
            <div className="absolute left-0 z-40 mt-2 w-56 max-w-[calc(100vw-2rem)] text-left">
              <FadeIn>
                <ViewOnlyWorkbookSelector
                  canCancel={false}
                  compact
                  message={workbookPreferenceMessage}
                  onCancel={() => setWorkbookPreferencesOpen(false)}
                  onSave={saveWorkbookPreferences}
                  onSheetSelectionChange={(workbookId, sheetIds) => setDraftSheetSelections((selections) => {
                    const next = { ...selections };
                    if (sheetIds === undefined) delete next[workbookId];
                    else next[workbookId] = sheetIds;
                    return next;
                  })}
                  onWorkbookToggle={(workbookId, selected) => setDraftWorkbookIds((ids) => selected
                    ? ids.includes(workbookId) ? ids : [...ids, workbookId]
                    : ids.filter((id) => id !== workbookId))}
                  selectedWorkbookIds={draftWorkbookIds}
                  sheetSelections={draftSheetSelections}
                  workbooks={workbooks}
                />
              </FadeIn>
            </div>
          )}
        </div>,
        selectionTarget,
      )}
      {viewOnly && workbookPreferenceReady && workbookPreferencesOpen
        && (!workbookPreferenceConfigured || loadedWorkbookIds.length === 0) ? (
        <ViewOnlyWorkbookSelector
          canCancel={false}
          message={workbookPreferenceMessage}
          onCancel={() => setWorkbookPreferencesOpen(false)}
          onSave={saveWorkbookPreferences}
          onSheetSelectionChange={(workbookId, sheetIds) => setDraftSheetSelections((selections) => {
            const next = { ...selections };
            if (sheetIds === undefined) delete next[workbookId];
            else next[workbookId] = sheetIds;
            return next;
          })}
          onWorkbookToggle={(workbookId, selected) => setDraftWorkbookIds((ids) => selected
            ? ids.includes(workbookId) ? ids : [...ids, workbookId]
            : ids.filter((id) => id !== workbookId))}
          selectedWorkbookIds={draftWorkbookIds}
          sheetSelections={draftSheetSelections}
          workbooks={workbooks}
        />
      ) : (
        <>
      <div className="flex flex-col gap-5 border-b border-white/20 p-5 sm:p-6">
        {viewOnly && (
          <p className="text-sm text-white/80" role="status">
            Your account can view and export workbooks, but cannot make changes.
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          {!viewOnly && <button className="admin-button min-h-11 rounded-md px-4 py-2 text-sm font-semibold" disabled={controlsDisabled || !selectedState?.ready} onClick={() => selectedId && editorRefs.current[selectedId]?.importFile()} type="button">Import</button>}
          {!viewOnly && <button className="admin-button min-h-11 rounded-md px-4 py-2 text-sm font-semibold" disabled={controlsDisabled || !anyDirty} onClick={undoAll} type="button">{undoingAll ? <LoadingSpinner label="Undoing changes..." light /> : "Undo changes"}</button>}
          {!viewOnly && <button className="admin-button admin-button-primary min-h-11 rounded-md px-4 py-2 text-sm font-semibold" disabled={controlsDisabled || !anyDirty} onClick={() => void saveAll()} type="button">{savingAll ? <LoadingSpinner label="Saving..." /> : "Save changes"}</button>}
          <button className="admin-button min-h-11 rounded-md px-4 py-2 text-sm font-semibold" disabled={controlsDisabled || !selectedState?.ready || !selectedState.hasSheet} onClick={() => selectedId && editorRefs.current[selectedId]?.exportFile()} type="button">Export .xlsx</button>
          {!viewOnly && (
            <div ref={deleteMenu} className="relative" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setDeleteOpen(false); }} onKeyDown={(event) => { if (event.key === "Escape") setDeleteOpen(false); }}>
              <button aria-expanded={deleteOpen} aria-controls="delete-options" className="admin-button min-h-11 rounded-md px-4 py-2 text-sm font-semibold" disabled={controlsDisabled || !selectedId || !selectedState?.ready} onClick={() => setDeleteOpen((open) => !open)} type="button">Delete</button>
              {deleteOpen && (
                <FadeIn className="absolute right-0 z-20 mt-1 min-w-40">
                  <div id="delete-options" className="rounded-md border border-white/20 bg-neutral-900 p-1 text-white shadow-lg">
                    <button className="block min-h-11 w-full rounded px-3 text-left text-sm hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white disabled:opacity-50" disabled={controlsDisabled || !selectedState?.hasSheet} onClick={() => { if (selectedId) editorRefs.current[selectedId]?.deleteSheet(); setDeleteOpen(false); }} type="button">Delete sheet</button>
                    <button className="block min-h-11 w-full rounded px-3 text-left text-sm hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white disabled:opacity-50" disabled={controlsDisabled || !selectedId || !selectedState?.ready} onClick={() => { deleteWorkbook(); setDeleteOpen(false); }} type="button">Delete workbook</button>
                  </div>
                </FadeIn>
              )}
            </div>
          )}
        </div>
      </div>
      {statusMessage && (
        <div className="flex min-h-14 items-center border-b border-white/20 px-5 py-3 sm:px-6">
          <p aria-live="polite" className={`text-sm ${statusIsError ? "font-medium text-red-200" : "text-white/80"}`} role={statusIsError ? "alert" : "status"}>
            {statusMessage}
          </p>
        </div>
      )}
      {loadingList ? (
        <div className="p-6"><LoadingSpinner label="Loading workbooks..." light /></div>
      ) : (
        <>
          <div className="min-w-0 border-b border-white/20 px-4 pt-3">
            <EditableTabs items={visibleWorkbooks} label="Workbooks" selectedId={selectedId} disabled={controlsDisabled} readOnly={viewOnly}
              workbookDropTargets highlightedDropTarget={dropTarget}
              maxLength={120} onSelect={selectWorkbook} onEditingChange={setEditingList}
              trailingAction={viewOnly ? undefined : <button aria-label="Add workbook" className="min-h-11 shrink-0 rounded-md px-3 text-xl font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white disabled:opacity-50" disabled={controlsDisabled || workbooks.length >= 500} onClick={addWorkbook} title="Add workbook" type="button">+</button>}
              onRename={(id, name) => {
                if (!name) return "Workbook names cannot be empty.";
                setWorkbooks((current) => current.map((item) => item.id === id ? { ...item, name } : item));
                return null;
              }}
              onMove={(id, to) => setWorkbooks((current) => moveItem(current, current.findIndex((item) => item.id === id), to))} />
          </div>
          {!selectedId && <p className="p-6 text-sm text-white/80">
            {visibleWorkbooks.length
              ? "Select a workbook to view its sheets."
              : viewOnly
                ? workbooks.length ? "No workbooks are selected for this device." : "No workbooks are available."
                : "Add a workbook to get started."}
          </p>}
          {[...visibleWorkbooks, ...deleted].map((workbook) => (
            <div
              aria-labelledby={`workbook-tab-${workbook.id}`}
              hidden={selectedId !== workbook.id}
              id={`workbook-panel-${workbook.id}`}
              key={workbook.id}
              role="tabpanel"
            >
              {visitedIds.includes(workbook.id) && (
                <WorkbookEditor ref={(handle) => { editorRefs.current[workbook.id] = handle; }}
                  workbookId={workbook.id} globalBusy={savingAll || Boolean(pendingMove)}
                  isNew={!baseline.some((item) => item.id === workbook.id)}
                  key={`${workbook.id}:${viewOnly ? JSON.stringify(loadedSheetSelections[workbook.id]) : "all"}`}
                  selected={selectedId === workbook.id} onBusyChange={setBusy} onStateChange={reportState}
                  onSheetDrop={moveSheet} onSheetDrag={setDropTarget}
                  visibleSheetIds={viewOnly ? loadedSheetSelections[workbook.id] : undefined}
                  viewOnly={viewOnly} />
              )}
            </div>
          ))}
        </>
      )}
        </>
      )}
    </section>
  );
}

const WorkbookEditor = forwardRef<EditorHandle, {
  workbookId: string;
  selected: boolean;
  onBusyChange: (busy: boolean) => void;
  onStateChange: (id: string, state: EditorState) => void;
  globalBusy: boolean;
  isNew: boolean;
  onSheetDrop: (source: string, sheet: string, destination: string) => void;
  onSheetDrag: (destination: string | null) => void;
  visibleSheetIds?: string[];
  viewOnly: boolean;
}>(function WorkbookEditor({ workbookId, selected, onBusyChange, onStateChange, globalBusy, isNew, onSheetDrop, onSheetDrag, visibleSheetIds, viewOnly }, ref) {
  const { notifyWorkbookSheetsChanged } = useWorkbookList();
  const [workbookData, setWorkbookData] = useState<AdminWorkbookData>({ sheets: [] });
  const [activeSheetIndex, setActiveSheetIndex] = useState(0);
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isRefetching, setIsRefetching] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isRenaming, setIsRenaming] = useState(false);
  const [isUndoing, startUndoTransition] = useTransition();
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [hasLoadError, setHasLoadError] = useState(false);
  const [hasRemoteUpdate, setHasRemoteUpdate] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const loadControllerRef = useRef<AbortController | null>(null);
  const lastSavedWorkbookRef = useRef<AdminWorkbookData>({ sheets: [] });
  const savedSnapshotRef = useRef<WorkbookSnapshot | null>(null);
  const dirtySheetIdsRef = useRef(new Set<string>());
  const initiallyNew = useRef(isNew);

  const activeSheet = workbookData.sheets[activeSheetIndex];

  useEffect(() => {
    if (!isLoading && !hasLoadError) notifyWorkbookSheetsChanged();
  }, [workbookData, isLoading, hasLoadError, notifyWorkbookSheetsChanged]);

  useEffect(() => {
    let mounted = true;
    const controller = new AbortController();
    loadControllerRef.current = controller;
    const cancelLoad = () => controller.abort();
    window.addEventListener("caseit-admin-signout", cancelLoad);

    async function checkForRemoteUpdate(revision: string) {
      try {
        const manifest = await fetchManifest(workbookId, controller.signal);
        if (mounted && !controller.signal.aborted && savedSnapshotRef.current?.manifest.revision === revision) {
          setHasRemoteUpdate(manifest.revision !== revision);
        }
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("Could not check for workbook updates.", error);
        if (mounted) setStatus("Could not check for workbook updates.");
      }
    }

    async function loadWorkbook() {
      if (initiallyNew.current) {
        savedSnapshotRef.current = { manifest: { revision: "pending", sheets: [] }, workbook: { sheets: [] } };
        setIsLoading(false);
        return;
      }
      const cached = filterWorkbookSnapshot(
        (await readCachedSnapshot(workbookId)) ?? {
          manifest: { revision: "", sheets: [] },
          workbook: { sheets: [] },
        },
        visibleSheetIds,
      );
      if (cached.manifest.revision) {
        if (mounted && !controller.signal.aborted) {
          savedSnapshotRef.current = cached;
          setWorkbookData(cached.workbook);
          lastSavedWorkbookRef.current = cloneWorkbook(cached.workbook);
          setHasLoadError(false);
          setIsLoading(false);
          void checkForRemoteUpdate(cached.manifest.revision);
        }
        return;
      }

      try {
        const manifest = await fetchManifest(workbookId, controller.signal);
        const snapshot = await loadSnapshot(
          workbookId,
          filterSheetManifest(manifest, visibleSheetIds),
          null,
          controller.signal,
        );

        if (mounted && !controller.signal.aborted) {
          savedSnapshotRef.current = snapshot;
          setWorkbookData(snapshot.workbook);
          lastSavedWorkbookRef.current = cloneWorkbook(snapshot.workbook);
          setHasLoadError(false);
          setHasRemoteUpdate(false);
          if (visibleSheetIds === undefined) await cacheSnapshot(workbookId, snapshot);
        }
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("Could not load the admin workbook.", error);
        if (mounted) {
          setStatus(error instanceof Error ? error.message : "Could not load the workbook.");
          setHasLoadError(true);
        }
      } finally {
        if (mounted && !controller.signal.aborted) setIsLoading(false);
      }
    }

    void loadWorkbook();
    return () => {
      mounted = false;
      controller.abort();
      loadControllerRef.current = null;
      window.removeEventListener("caseit-admin-signout", cancelLoad);
    };
  }, [workbookId, visibleSheetIds]);

  useEffect(() => {
    if (selected) onBusyChange(isSaving || isImporting || isExporting || isUndoing || isRefetching || isRenaming);
  }, [selected, isSaving, isImporting, isExporting, isUndoing, isRefetching, isRenaming, onBusyChange]);

  useEffect(() => {
    onStateChange(workbookId, {
      dirty: hasUnsavedChanges,
      busy: isLoading || isSaving || isImporting || isExporting || isUndoing || isRefetching || isRenaming,
      ready: !isLoading && !hasLoadError,
      hasSheet: Boolean(activeSheet),
      status: status === "Unsaved changes" || isLoading || isSaving || isExporting ? "" : status,
    });
  }, [workbookId, hasUnsavedChanges, isLoading, isSaving, isImporting, isExporting, isUndoing, isRefetching, isRenaming, hasLoadError, activeSheet, status, onStateChange]);

  useEffect(() => {
    if (!selected || !savedSnapshotRef.current || savedSnapshotRef.current.manifest.revision === "pending") return;
    const controller = new AbortController();
    const cancelCheck = () => controller.abort();
    window.addEventListener("caseit-admin-signout", cancelCheck);
    const revision = savedSnapshotRef.current.manifest.revision;
    void fetchManifest(workbookId, controller.signal).then((manifest) => {
      if (!controller.signal.aborted && savedSnapshotRef.current?.manifest.revision === revision) {
        setHasRemoteUpdate(manifest.revision !== revision);
      }
    }).catch((error: unknown) => {
      if (controller.signal.aborted) return;
      console.error("Could not check for workbook updates.", error);
      setStatus("Could not check for workbook updates.");
    });
    return () => {
      controller.abort();
      window.removeEventListener("caseit-admin-signout", cancelCheck);
    };
  }, [selected, workbookId]);

  const columns = useMemo<Column<GridRow>[]>(
    () =>
      activeSheet?.columns.map((column) => ({
        key: column,
        name: column,
        renderCell: ({ row }) => {
          const value = row[column];
          const formatted = activeSheet.formattedDates?.[`${column}${row.id + 1}`];
          return formatted && value === formatted.value ? formatted.text : value;
        },
        renderEditCell: renderTextEditor,
        resizable: true,
        minWidth: 160,
        width: "minmax(160px, 1fr)",
        editable: !viewOnly && !isSaving && !isLoading && !isRefetching && !isUndoing && !isImporting && !isExporting && !globalBusy,
      })) ?? [],
    [activeSheet, isLoading, isRefetching, isSaving, isUndoing, isImporting, isExporting, globalBusy, viewOnly],
  );

  const renderers = useMemo<Renderers<GridRow, unknown>>(() => ({
    renderCell: (key, props) => {
      const style = activeSheet?.appearance?.[`${props.column.key}${props.row.id + 1}`];
      return <Cell key={key} {...props} style={{
        ...props.style,
        backgroundColor: style?.background,
        color: style?.color,
        fontFamily: style?.fontFamily,
        fontSize: style?.fontSize ? `${style.fontSize}pt` : undefined,
        fontWeight: style?.bold ? "bold" : undefined,
        fontStyle: style?.italic ? "italic" : undefined,
        textDecoration: [style?.underline && "underline", style?.strike && "line-through"].filter(Boolean).join(" ") || undefined,
        whiteSpace: "pre-wrap",
        overflowWrap: "anywhere",
        alignContent: "start",
        paddingBlock: 8,
        lineHeight: 1.35,
      }} />;
    },
  }), [activeSheet?.appearance]);

  function updateWorkbook(nextData: AdminWorkbookData, message = "Unsaved changes") {
    if (viewOnly) return;
    setWorkbookData(nextData);
    setHasUnsavedChanges(true);
    setStatus(message);
  }

  function handleUndoChanges() {
    startUndoTransition(() => {
      const restoredWorkbook = cloneWorkbook(lastSavedWorkbookRef.current);
      setWorkbookData(restoredWorkbook);
      setActiveSheetIndex((currentIndex) =>
        Math.min(currentIndex, Math.max(restoredWorkbook.sheets.length - 1, 0)),
      );
      setHasUnsavedChanges(false);
      dirtySheetIdsRef.current.clear();
      setStatus("");
    });
  }

  function handleDeleteSheet() {
    if (viewOnly || !activeSheet || isLoading || isRefetching || isSaving) return;

    removeSheet(activeSheet.id);
  }

  function removeSheet(id: string) {
    if (viewOnly) return;
    const sheets = workbookData.sheets.filter((sheet) => sheet.id !== id);
    setWorkbookData({ sheets });
    setActiveSheetIndex((index) => {
      const selectedId = workbookData.sheets[index]?.id;
      const selectedIndex = sheets.findIndex((sheet) => sheet.id === selectedId);
      return selectedIndex >= 0 ? selectedIndex : Math.min(index, Math.max(sheets.length - 1, 0));
    });
    setHasUnsavedChanges(true);
    setStatus("");
  }

  function addSheet(sheet: AdminSheetData): string | null {
    if (viewOnly) return "This account has view-only access.";
    if (workbookData.sheets.length >= 100) return "A workbook can contain at most 100 sheets.";
    const existing = new Set(workbookData.sheets.map((item) => item.name.toLowerCase()));
    const name = uniqueSheetName(sheet.name, existing, `Sheet${workbookData.sheets.length + 1}`);
    updateWorkbook({ sheets: [...workbookData.sheets, { ...sheet, name }] });
    return null;
  }

  function handleRowsChange(rows: GridRow[]) {
    if (viewOnly) return;
    if (!activeSheet) return;
    dirtySheetIdsRef.current.add(activeSheet.id);
    const sheets = workbookData.sheets.map((sheet, index) =>
      index === activeSheetIndex ? { ...sheet, rows } : sheet,
    );
    updateWorkbook({ sheets });
  }

  async function handleImport(event: React.ChangeEvent<HTMLInputElement>) {
    if (viewOnly) return;
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setIsImporting(true);
    try {
      const bytes = await file.arrayBuffer();
      const isXlsx = file.name.toLowerCase().endsWith(".xlsx");
      const xlsx = await import("xlsx");
      const workbook = xlsx.read(bytes, { type: "array", cellStyles: isXlsx, cellNF: isXlsx, sheetStubs: isXlsx });
      const appearance = isXlsx ? await readXlsxAppearance(bytes, workbook, xlsx) : {};
      const sourceName = file.name.replace(/\.[^.]+$/, "").trim() || "Workbook";
      const importedSheets = workbookToData(xlsx, workbook, appearance).sheets.map((sheet) => ({
        ...sheet,
        name: isXlsx ? sheet.name : `${sourceName} — ${sheet.name}`,
      }));

      if (importedSheets.length === 0) {
        setStatus("The selected file does not contain any sheets.");
        return;
      }

      const usedNames = new Set(workbookData.sheets.map((sheet) => sheet.name.toLowerCase()));
      const nextWorkbook = {
        sheets: [...workbookData.sheets, ...importedSheets.map((sheet, index) => ({
          ...sheet,
          name: uniqueSheetName(sheet.name, usedNames, `Sheet${workbookData.sheets.length + index + 1}`),
        }))],
      };
      setWorkbookData(nextWorkbook);
      setActiveSheetIndex(nextWorkbook.sheets.length - 1);
      setHasUnsavedChanges(true);
      setStatus(`Added ${importedSheets.length} sheet${importedSheets.length === 1 ? "" : "s"}`);
    } catch (error) {
      console.error("Could not read the selected workbook.", error);
      setStatus(error instanceof Error ? `Could not read that workbook: ${error.message}` : "Could not read that workbook.");
    } finally {
      setIsImporting(false);
    }
  }

  async function handleSave() {
    if (viewOnly) return false;
    setIsSaving(true);
    setStatus("");

    try {
      if (!savedSnapshotRef.current) throw new Error("Could not save without a loaded workbook.");
      if (savedSnapshotRef.current.manifest.revision === "pending") {
        const manifest = await fetchManifest(workbookId);
        if (manifest.sheets.length) throw new Error("The workbook changed. Export your draft, then undo changes and sync.");
        savedSnapshotRef.current = { manifest, workbook: { sheets: [] } };
      }
      const snapshot = await saveSnapshot(workbookId, workbookData, savedSnapshotRef.current, dirtySheetIdsRef.current);
      savedSnapshotRef.current = snapshot;

      setHasUnsavedChanges(false);
      lastSavedWorkbookRef.current = cloneWorkbook(workbookData);
      dirtySheetIdsRef.current.clear();
      setStatus("Workbook saved");
      setHasRemoteUpdate(false);
      if (visibleSheetIds === undefined) await cacheSnapshot(workbookId, snapshot);
      return true;
    } catch (error) {
      console.error("Could not save the admin workbook.", error);
      setStatus(error instanceof Error ? error.message : "Could not save the workbook. Please try again.");
      return false;
    } finally {
      setIsSaving(false);
    }
  }

  async function handleRefetch() {
    if (hasUnsavedChanges || isRefetching || isSaving) return;
    const signal = loadControllerRef.current?.signal;
    setIsRefetching(true);
    setStatus("");

    try {
      const manifest = await fetchManifest(workbookId, signal);
      const snapshot = await loadSnapshot(
        workbookId,
        filterSheetManifest(manifest, visibleSheetIds),
        savedSnapshotRef.current,
        signal,
      );
      savedSnapshotRef.current = snapshot;
      setWorkbookData(snapshot.workbook);
      lastSavedWorkbookRef.current = cloneWorkbook(snapshot.workbook);
      dirtySheetIdsRef.current.clear();
      setActiveSheetIndex(0);
      setHasRemoteUpdate(false);
      setHasLoadError(false);
      setStatus("Workbook synced");
      if (visibleSheetIds === undefined) await cacheSnapshot(workbookId, snapshot);
    } catch (error) {
      if (signal?.aborted) return;
      console.error("Could not re-fetch the admin workbook.", error);
      setStatus(error instanceof Error ? error.message : "Could not reload the workbook.");
    } finally {
      setIsRefetching(false);
    }
  }

  async function handleExport() {
    if (!activeSheet) return;
    setIsExporting(true);
    try {
      const xlsx = await import("xlsx");
      const workbook = dataToWorkbook(xlsx, { sheets: [activeSheet] });
      xlsx.writeFile(workbook, `${activeSheet.name.replace(/[\\/:*?"<>|]/g, "_") || "sheet"}.xlsx`);
    } catch (error) {
      console.error("Could not export the workbook.", error);
      setStatus(error instanceof Error ? error.message : "Could not export the workbook.");
    } finally {
      setIsExporting(false);
    }
  }

  useImperativeHandle(ref, () => ({
    save: handleSave,
    undo: handleUndoChanges,
    importFile: () => fileInputRef.current?.click(),
    refetch: () => { void handleRefetch(); },
    exportFile: handleExport,
    deleteSheet: handleDeleteSheet,
    revision: () => savedSnapshotRef.current?.manifest.revision ?? null,
    getSheets: () => workbookData.sheets.map(({ id, name }) => ({ id, name })),
    getSheet: (id) => workbookData.sheets.find((sheet) => sheet.id === id),
    addSheet,
    removeSheet,
  }));

  return (
    <div>
          <input
            ref={fileInputRef}
            accept=".xlsx,.xls,.csv"
            className="sr-only"
            disabled={viewOnly || isLoading || isRefetching || isSaving || isUndoing || isImporting || isExporting || hasLoadError}
            onChange={handleImport}
            type="file"
          />

      {hasRemoteUpdate && !isLoading && (
        <div className="flex flex-col gap-3 border-b border-white/20 bg-black/30 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="text-sm font-semibold text-white">A newer workbook is available.</p>
            <p className="mt-1 text-sm text-white/80">
              {hasUnsavedChanges
                ? "Save or discard your local edits before syncing."
                : "Sync to load the latest version from Supabase."}
            </p>
          </div>
        </div>
      )}

      {!isLoading && workbookData.sheets.length > 0 && (
        <EditableTabs items={workbookData.sheets} label="Workbook sheets" selectedId={activeSheet?.id ?? null} readOnly={viewOnly}
          disabled={globalBusy || isSaving || isRefetching || isImporting || isExporting || isUndoing} maxLength={31}
          onExternalDrag={onSheetDrag} onExternalDrop={(sheet, destination) => onSheetDrop(workbookId, sheet, destination)}
          onEditingChange={setIsRenaming}
          onSelect={(id) => setActiveSheetIndex(workbookData.sheets.findIndex((sheet) => sheet.id === id))}
          onRename={(id, name) => {
            if (!name || /[\\/*?:[\]]/.test(name)) return "Enter a valid sheet name without \\ / * ? : [ or ].";
            if (workbookData.sheets.some((sheet) => sheet.id !== id && sheet.name.toLowerCase() === name.toLowerCase())) return "Sheet names must be unique.";
            if (workbookData.sheets.find((sheet) => sheet.id === id)?.name === name) return null;
            updateWorkbook({ sheets: workbookData.sheets.map((sheet) => sheet.id === id ? { ...sheet, name } : sheet) });
            return null;
          }}
          onMove={(id, to) => {
            const sheets = moveItem(workbookData.sheets, workbookData.sheets.findIndex((sheet) => sheet.id === id), to);
            if (sheets === workbookData.sheets) return;
            setActiveSheetIndex(sheets.findIndex((sheet) => sheet.id === activeSheet?.id));
            updateWorkbook({ sheets });
          }} />
      )}

      <div className={`mx-4 mb-4 max-w-full overflow-hidden rounded-lg ${workbookData.sheets.length > 0 && !isLoading ? "border border-black/10 bg-white text-black" : "mx-5 mb-5 border border-white/20 bg-black/20 text-white sm:mx-6 sm:mb-6"}`}>
        {isLoading ? (
          <div className="flex min-h-[420px] items-center justify-center p-8">
            <LoadingSpinner label="Preparing workbook..." light />
          </div>
        ) : workbookData.sheets.length ? (
          workbookData.sheets.map((sheet, index) => (
            <div
              aria-labelledby={`sheet-tab-${sheet.id}`}
              hidden={index !== activeSheetIndex}
              id={`sheet-panel-${sheet.id}`}
              key={`${sheet.name}-${index}`}
              role="tabpanel"
            >
              {index === activeSheetIndex && (
                <div className="min-w-0 overflow-x-auto">
                  <DataGrid
                    columns={columns}
                    className="rdg-light"
                    style={{ height: "80dvh" }}
                    onCellClick={({ setActivePosition }) => setActivePosition(true)}
                    onCellDoubleClick={({ setActivePosition }) => setActivePosition(true)}
                    onRowsChange={handleRowsChange}
                    renderers={renderers}
                    rowHeight={(row) => getRowHeight(row, sheet)}
                    rowKeyGetter={(row) => row.id}
                    rows={sheet.rows}
                  />
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="flex min-h-64 flex-col items-center justify-center p-8 text-center">
            <p className="text-base font-semibold text-white">
              {hasLoadError ? "Workbook unavailable" : "No event workbook yet"}
            </p>
            <p className="mt-2 max-w-md text-sm leading-6 text-white/80">
            {hasLoadError ? status : "Import a workbook to begin editing."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
});
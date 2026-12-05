"use client";

import type { WorkbookInfo } from "@/lib/admin/adminDataService";

export default function AdminWorkbookSelector({
  workbooks,
  selectedIds,
  message,
  canCancel,
  onToggle,
  onSave,
  onCancel,
}: {
  workbooks: WorkbookInfo[];
  selectedIds: string[];
  message: string;
  canCancel: boolean;
  onToggle: (workbookId: string, selected: boolean) => void;
  onSave: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="p-5 sm:p-6" id="loaded-workbook-preferences">
      <div className="rounded-xl border border-white/20 bg-black/20 p-5 sm:p-6">
        <h2 className="text-xl font-bold text-white">Choose workbooks for this device</h2>
        <p className="mt-1 text-sm text-white/75">
          Only these workbooks will appear when the PWA opens. You can change the selection from the button beside Notifications.
        </p>
        {message && <p className="mt-4 text-sm text-red-200" role="alert">{message}</p>}
        <fieldset className="mt-5">
          <legend className="sr-only">Workbooks loaded on this device</legend>
          <div className="grid max-h-[55dvh] gap-2 overflow-y-auto sm:grid-cols-2">
            {workbooks.length === 0 && (
              <p className="text-sm text-white/80">No workbooks are currently available.</p>
            )}
            {workbooks.map((workbook) => (
              <label
                className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm transition-colors ${
                  selectedIds.includes(workbook.id)
                    ? "border-white/60 bg-white/15 text-white"
                    : "border-white/20 text-white/80 hover:border-white/40 hover:bg-white/10"
                }`}
                key={workbook.id}
              >
                <input
                  checked={selectedIds.includes(workbook.id)}
                  className="size-5 shrink-0 accent-white"
                  onChange={(event) => onToggle(workbook.id, event.target.checked)}
                  type="checkbox"
                />
                <span className="break-words">{workbook.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-5 flex flex-wrap gap-2">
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
    </div>
  );
}

"use client";

import { useState, useTransition } from "react";
import { updateRepairStatus, addRepairNote } from "@/app/admin/repair-orders/actions";
import { REPAIR_STATUS, REPAIR_STATUS_ORDER } from "@/lib/repair-status";
import { Icon } from "@/components/ui/Icon";
import type { RepairStatus } from "@/lib/types";

const ALL_STATUSES: RepairStatus[] = [...REPAIR_STATUS_ORDER, "canceled"];

export function StatusChanger({ roId, current }: { roId: string; current: RepairStatus }) {
  const [pending, startTransition] = useTransition();
  const [value, setValue] = useState<RepairStatus>(current);

  const apply = (next: RepairStatus) => {
    setValue(next);
    startTransition(() => {
      void updateRepairStatus(roId, next);
    });
  };

  // Suggest the next logical status as a one-click button.
  const idx = REPAIR_STATUS_ORDER.indexOf(current);
  const next = idx >= 0 && idx < REPAIR_STATUS_ORDER.length - 1 ? REPAIR_STATUS_ORDER[idx + 1] : null;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <select
          value={value}
          onChange={(e) => apply(e.target.value as RepairStatus)}
          disabled={pending}
          className="input flex-1"
        >
          {ALL_STATUSES.map((s) => (
            <option key={s} value={s}>
              {REPAIR_STATUS[s].label}
            </option>
          ))}
        </select>
        {pending && <Icon name="settings" className="h-5 w-5 animate-spin text-ink-400" />}
      </div>
      {next && next !== value && (
        <button
          onClick={() => apply(next)}
          disabled={pending}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink-800 disabled:opacity-60"
        >
          <Icon name="arrow-right" className="h-4 w-4" />
          Advance to {REPAIR_STATUS[next].label}
        </button>
      )}
    </div>
  );
}

export function NoteForm({ roId }: { roId: string }) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(true);

  const submit = () => {
    if (!message.trim()) return;
    startTransition(async () => {
      await addRepairNote(roId, message, visible);
      setMessage("");
    });
  };

  return (
    <div className="space-y-3">
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={3}
        placeholder="Add an update or note…"
        className="input resize-none"
      />
      <div className="flex items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm text-ink-600">
          <input
            type="checkbox"
            checked={visible}
            onChange={(e) => setVisible(e.target.checked)}
            className="h-4 w-4 rounded border-ink-300 text-brand-red focus:ring-brand-red"
          />
          Visible to customer
        </label>
        <button
          onClick={submit}
          disabled={pending || !message.trim()}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
        >
          <Icon name="send" className="h-4 w-4" /> Post
        </button>
      </div>
    </div>
  );
}

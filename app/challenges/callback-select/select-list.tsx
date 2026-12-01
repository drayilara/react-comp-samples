"use client";

// Spec: README.md (same folder). Edit this file only.

import { memo, useCallback, useEffect, useState } from "react";
import { logRender } from "./render-log";

type Item = { id: number; name: string };
type Mode = "multi" | "single";

const ITEMS: Item[] = [
  { id: 1, name: "Keyboard" },
  { id: 2, name: "Mouse" },
  { id: 3, name: "Monitor" },
  { id: 4, name: "Webcam" },
  { id: 5, name: "Headset" },
];

// PROVIDED, do not edit. Already memoized.
const Row = memo(function Row({ item, selected, onSelect }: { item: Item; selected: boolean; onSelect: (id: number) => void }) {
  useEffect(() => {
    logRender(item.name);
  });
  return (
    <li>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={selected} onChange={() => onSelect(item.id)} />
        {item.name}
      </label>
    </li>
  );
});

export function SelectList() {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [mode, setMode] = useState<Mode>("multi");
  const [refreshes, setRefreshes] = useState<number>(0);


  const select = useCallback(function select(id: number) {
    if (mode === "single") {
      setSelectedIds([id]);
      return;
    }
    setSelectedIds(latest => latest.includes(id) ? latest.filter((x) => x !== id) : [...latest, id]);
  }, [mode])

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setMode((m) => (m === "multi" ? "single" : "multi"))}
          className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
        >
          Mode: {mode}
        </button>
        <button
          type="button"
          onClick={() => setRefreshes((n) => n + 1)}
          className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
        >
          Refresh
        </button>
        <span className="text-sm text-neutral-500">Refreshed {refreshes} times</span>
      </div>
      <ul className="space-y-1">
        {ITEMS.map((item) => (
          <Row key={item.id} item={item} selected={selectedIds.includes(item.id)} onSelect={select} />
        ))}
      </ul>
      <p className="text-sm text-neutral-500">{selectedIds.length} selected</p>
    </div>
  );
}

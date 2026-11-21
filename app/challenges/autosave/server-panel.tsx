"use client";

import { useSyncExternalStore } from "react";
import { getServerSnapshot, subscribeToServer } from "./server";

/** PROVIDED: do not edit. Shows what the fake server has received. */
export function ServerPanel() {
  const snapshot = useSyncExternalStore(subscribeToServer, getServerSnapshot, () => "0|");
  const sep = snapshot.indexOf("|");
  const saves = snapshot.slice(0, sep);
  const text = snapshot.slice(sep + 1);
  return (
    <div className="rounded bg-amber-100 px-2 py-1 text-xs text-amber-900">
      Saves: <b data-saves>{saves}</b> · Server: &ldquo;<span data-server>{text}</span>&rdquo;
    </div>
  );
}

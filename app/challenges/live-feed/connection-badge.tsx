"use client";

import { useSyncExternalStore } from "react";
import { getOpenCount, subscribeToCount } from "./connection";

/** PROVIDED: do not edit. Shows how many connections are open right now. */
export function ConnectionBadge() {
  const count = useSyncExternalStore(subscribeToCount, getOpenCount, () => 0);
  return (
    <span className="inline-flex items-center rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900">
      Connections: <b className="ml-1" data-connections>{count}</b>
    </span>
  );
}

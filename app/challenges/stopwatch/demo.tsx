"use client";

import { useEffect, useState } from "react";
import { Stopwatch } from "./stopwatch";

// PROVIDED, do not edit: counts the intervals that are started and not yet cleared,
// so you can SEE whether your cleanup works.
declare global {
  interface Window {
    __activeIntervals?: Set<unknown>;
  }
}

function trackIntervals(): Set<unknown> {
  if (window.__activeIntervals) return window.__activeIntervals;
  const active = new Set<unknown>();
  const realSet = window.setInterval.bind(window);
  const realClear = window.clearInterval.bind(window);
  Object.defineProperty(window, "setInterval", {
    configurable: true,
    writable: true,
    value: (...args: Parameters<typeof setInterval>) => {
      const id = realSet(...args);
      active.add(id);
      return id;
    },
  });
  Object.defineProperty(window, "clearInterval", {
    configurable: true,
    writable: true,
    value: (id: Parameters<typeof clearInterval>[0]) => {
      active.delete(id);
      realClear(id);
    },
  });
  window.__activeIntervals = active;
  return active;
}

function ActiveIntervals() {
  const [count, setCount] = useState<number>(0);
  useEffect(() => {
    const active = trackIntervals();
    let stopped = false;
    // setTimeout is not tracked, so this badge never counts itself.
    function poll() {
      if (stopped) return;
      setCount(active.size);
      setTimeout(poll, 200);
    }
    poll();
    return () => {
      stopped = true;
    };
  }, []);
  return <p className="text-sm text-neutral-500">Active intervals: <strong>{count}</strong></p>;
}

export function Demo() {
  const [shown, setShown] = useState<boolean>(true);
  return (
    <div className="space-y-4">
      <ActiveIntervals />
      {shown ? <Stopwatch /> : <p className="text-sm text-neutral-500">Hidden</p>}
      <button
        type="button"
        className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
        onClick={() => setShown((s) => !s)}
      >
        {shown ? "Hide" : "Show"}
      </button>
    </div>
  );
}

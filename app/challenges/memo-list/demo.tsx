"use client";

import { useEffect, useState } from "react";
import { Leaderboard } from "./leaderboard";
import { renderCounts, resetRenderCounts } from "./render-log";

// PROVIDED, do not edit.
function Counts() {
  const [snapshot, setSnapshot] = useState<Record<string, number>>({});
  useEffect(() => {
    let stopped = false;
    function poll() {
      if (stopped) return;
      setSnapshot({ ...renderCounts });
      setTimeout(poll, 200);
    }
    poll();
    return () => {
      stopped = true;
    };
  }, []);
  const text = Object.entries(snapshot)
    .map(([name, n]) => `${name} ${n}`)
    .join("  ·  ");
  return (
    <div className="mb-4 flex items-center gap-3 text-sm text-neutral-500">
      <span>
        Row renders: <strong>{text || "none yet"}</strong>
      </span>
      <button
        type="button"
        className="rounded border border-neutral-300 px-2 py-0.5"
        onClick={() => {
          resetRenderCounts();
          setSnapshot({});
        }}
      >
        Reset counts
      </button>
    </div>
  );
}

export function Demo() {
  return (
    <>
      <Counts />
      <Leaderboard />
    </>
  );
}

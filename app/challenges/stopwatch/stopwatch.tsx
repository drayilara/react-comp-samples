"use client";

// Spec: README.md (same folder). Edit this file only.

import { useState, useEffect } from "react";

// PROVIDED: 75 -> "1:15"
function format(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export function Stopwatch() {
  const [running, setRunning] = useState<boolean>(true);
  const [elapsed, setElapsed] = useState<number>(0);

  // TODO: the effect
  useEffect(() => {
      if(!running) return;
      const id = setInterval(() => {
        setElapsed(latest => latest + 1);
      }, 1000)

      return () => clearInterval(id);
  }, [running])


  return (
    <div className="flex items-center gap-3">
      <span className="w-16 text-2xl tabular-nums">{format(elapsed)}</span>
      <button
        type="button"
        className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
        onClick={() => setRunning((r) => !r)}
      >
        {running ? "Pause" : "Resume"}
      </button>
    </div>
  );
}

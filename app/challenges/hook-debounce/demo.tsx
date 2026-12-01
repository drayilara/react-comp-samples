"use client";

import { useEffect, useState } from "react";
import { resetSearchLog, searchLog } from "./search-log";
import { SearchBox } from "./search-box";

// PROVIDED, do not edit.
function Counts() {
  const [snapshot, setSnapshot] = useState<{ count: number; last: string }>({ count: 0, last: "" });
  useEffect(() => {
    let stopped = false;
    function poll() {
      if (stopped) return;
      setSnapshot({ ...searchLog });
      setTimeout(poll, 150);
    }
    poll();
    return () => {
      stopped = true;
    };
  }, []);
  return (
    <div className="mb-4 flex items-center gap-3 text-sm text-neutral-500">
      <span>
        Searches sent: <strong>{snapshot.count}</strong>
        {snapshot.last ? ` (last: ${snapshot.last})` : ""}
      </span>
      <button
        type="button"
        className="rounded border border-neutral-300 px-2 py-0.5"
        onClick={() => {
          resetSearchLog();
          setSnapshot({ count: 0, last: "" });
        }}
      >
        Reset
      </button>
    </div>
  );
}

export function Demo() {
  return (
    <>
      <Counts />
      <SearchBox />
    </>
  );
}

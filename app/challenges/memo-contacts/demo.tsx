"use client";

import { useEffect, useState } from "react";
import { ContactList } from "./contact-list";
import { resetRenderCounts, totalRenders } from "./render-log";

// PROVIDED, do not edit.
function Counts() {
  const [total, setTotal] = useState<number>(0);
  useEffect(() => {
    let stopped = false;
    function poll() {
      if (stopped) return;
      setTotal(totalRenders());
      setTimeout(poll, 200);
    }
    poll();
    return () => {
      stopped = true;
    };
  }, []);
  return (
    <div className="mb-4 flex items-center gap-3 text-sm text-neutral-500">
      <span>
        Row renders since reset: <strong>{total}</strong>
      </span>
      <button
        type="button"
        className="rounded border border-neutral-300 px-2 py-0.5"
        onClick={() => {
          resetRenderCounts();
          setTotal(0);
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
      <ContactList />
    </>
  );
}

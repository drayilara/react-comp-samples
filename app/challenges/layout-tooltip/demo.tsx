"use client";

import { useEffect, useRef, useState } from "react";
import { frameLog, logFrame, resetFrameLog } from "./frame-log";
import { Tooltip } from "./tooltip";

// PROVIDED, do not edit.
// FrameProbe sits BEFORE the tooltip, so its passive effect runs after every layout effect
// and before any later passive effect. It samples where the tooltip is at that moment:
// a position set by useEffect is too late, a position set by useLayoutEffect is already there.
function FrameProbe({ anchorRef }: { anchorRef: React.RefObject<HTMLElement | null> }) {
  useEffect(() => {
    const tip = document.querySelector<HTMLElement>('[role="tooltip"]');
    const anchor = anchorRef.current;
    if (!tip || !anchor) return;
    const rect = anchor.getBoundingClientRect();
    const expectedTop = rect.top - tip.offsetHeight - 8;
    const expectedLeft = rect.left + rect.width / 2 - tip.offsetWidth / 2;
    logFrame(Math.abs(parseFloat(tip.style.top) - expectedTop) < 0.5 && Math.abs(parseFloat(tip.style.left) - expectedLeft) < 0.5);
  });
  return null;
}

function Counts() {
  const [snapshot, setSnapshot] = useState<{ samples: number; wrong: number }>({ samples: 0, wrong: 0 });
  useEffect(() => {
    let stopped = false;
    function poll() {
      if (stopped) return;
      setSnapshot({ ...frameLog });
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
        Wrong positions seen: <strong>{snapshot.wrong}</strong> of {snapshot.samples} samples
      </span>
      <button
        type="button"
        className="rounded border border-neutral-300 px-2 py-0.5"
        onClick={() => {
          resetFrameLog();
          setSnapshot({ samples: 0, wrong: 0 });
        }}
      >
        Reset
      </button>
    </div>
  );
}

export function Demo() {
  const anchorRef = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState<boolean>(false);
  const [long, setLong] = useState<boolean>(false);

  return (
    <div>
      <Counts />
      <FrameProbe anchorRef={anchorRef} />
      <div className="flex gap-2">
        <button type="button" onClick={() => setVisible((v) => !v)} className="rounded border border-neutral-300 px-3 py-1.5 text-sm">
          {visible ? "Hide tooltip" : "Show tooltip"}
        </button>
        <button type="button" onClick={() => setLong((l) => !l)} className="rounded border border-neutral-300 px-3 py-1.5 text-sm">
          Change text
        </button>
      </div>
      <div className="mt-28">
        <button ref={anchorRef} id="anchor" type="button" className="rounded bg-neutral-200 px-4 py-2 text-sm">
          Anchor
        </button>
      </div>
      {visible && <Tooltip anchorRef={anchorRef} text={long ? "A much longer tooltip message" : "Short tip"} />}
    </div>
  );
}

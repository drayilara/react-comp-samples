"use client";

import { useEffect, useRef } from "react";

/**
 * PROVIDED INSTRUMENTATION: do not edit.
 *
 * Shows how many times the component that renders it has committed (⟳ n).
 * It writes to the DOM directly, so updating the badge never causes a render itself.
 */
export function RenderCount() {
  const token = {}; // a new identity on every render
  const seenToken = useRef<object | null>(null);
  const count = useRef(0);
  const output = useRef<HTMLElement>(null);

  useEffect(() => {
    // StrictMode re-runs effects once on mount without a new render. Skip that duplicate.
    if (seenToken.current === token) return;
    seenToken.current = token;
    count.current += 1;
    if (output.current) output.current.textContent = String(count.current);
  });

  return (
    <span
      title="Renders committed"
      className="inline-flex items-center gap-1 rounded bg-amber-100 px-1.5 py-0.5 text-xs font-medium text-amber-900"
    >
      ⟳ <b ref={output} data-render-count />
    </span>
  );
}

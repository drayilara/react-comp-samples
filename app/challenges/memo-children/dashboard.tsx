"use client";

// Spec: README.md (same folder). Edit this file only.

import { memo, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { logRender } from "./render-log";

const METRICS = {
  revenue: { title: "Revenue", value: 1200 },
  costs: { title: "Costs", value: 800 },
};

type MetricKey = keyof typeof METRICS;

// PROVIDED, do not edit.
function Stat({ label, value }: { label: string; value: number }) {
  useEffect(() => {
    logRender("Stat");
  });
  return (
    <p>
      {label}: {value}
    </p>
  );
}

const Panel = memo(function Panel({ title, value }: { title: string; value: number }) {
  // PROVIDED: counts every time Panel re-renders. Keep it.
  useEffect(() => {
    logRender("Panel");
  });
  return (
    <section className="rounded border border-neutral-300 p-4">
      <h2 className="mb-2 font-semibold">{title}</h2>
      <Stat label="This month" value={value} />
    </section>
  );
});

export function Dashboard() {
  const [refreshes, setRefreshes] = useState<number>(0);
  const [metric, setMetric] = useState<MetricKey>("revenue");

  const current = METRICS[metric];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setRefreshes((n) => n + 1)}
          className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
        >
          Refresh
        </button>
        <button
          type="button"
          onClick={() => setMetric((m) => (m === "revenue" ? "costs" : "revenue"))}
          className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
        >
          Switch metric
        </button>
        <span className="text-sm text-neutral-500">Refreshed {refreshes} times</span>
      </div>
      <Panel title={current.title} value={current.value} />
    </div>
  );
}

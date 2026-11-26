"use client";

// Spec: README.md (same folder). Edit this file only.

import { useRef, useState } from "react";

type Section = { id: string; title: string; body: string };

const SECTIONS: Section[] = [
  { id: "start", title: "Getting started", body: "Create an account, then install the CLI." },
  { id: "install", title: "Installation", body: "Run the installer and restart your terminal." },
  { id: "usage", title: "Usage", body: "Run the init command inside your project folder." },
  { id: "billing", title: "Billing", body: "Invoices are sent on the first of every month." },
  { id: "faq", title: "FAQ", body: "Most questions are answered in the guides above." },
];

export function DocsNav() {
  const [showBilling, setShowBilling] = useState(true);
  const refMap = useRef(new Map<string, HTMLElement>()) // we have HTMLElement | null because its null until commit

  const visible = SECTIONS.filter((s) => showBilling || s.id !== "billing");

  function scrollTo(id: string) {
    const node = refMap.current.get(id);
    node?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="grid grid-cols-[10rem_1fr] gap-6">
      <nav aria-label="Sections" className="space-y-1">
        {visible.map((s) => (
          <button key={s.id} type="button" onClick={() => scrollTo(s.id)} className="block w-full rounded px-2 py-1 text-left text-sm hover:bg-neutral-100">
            {s.title}
          </button>
        ))}
        <label className="mt-4 flex items-center gap-2 text-xs text-neutral-600">
          <input type="checkbox" checked={showBilling} onChange={(e) => setShowBilling(e.target.checked)} />
          Show Billing
        </label>
      </nav>

      <div className="h-72 space-y-6 overflow-y-auto pr-2">
        {visible.map((s) => (
          <section ref={(node) => {
            if(node) refMap.current.set(s.id, node) // attached => commit adds node
            else refMap.current.delete(s.id) // detached => unmount removes node
          }} key={s.id} data-testid="section" className="min-h-48 rounded border border-neutral-200 p-3">
            <h2 className="font-semibold">{s.title}</h2>
            <p className="text-sm text-neutral-600">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

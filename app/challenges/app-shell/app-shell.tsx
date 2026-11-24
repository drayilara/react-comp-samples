"use client";

// Spec: README.md (same folder). Edit this file only.

import { useState } from "react";
import { RenderCount } from "./render-count";

const ROWS = [
  { id: 1, name: "Q1 revenue", value: "£120k" },
  { id: 2, name: "Q2 revenue", value: "£135k" },
  { id: 3, name: "Q3 revenue", value: "£151k" },
];

const btn = "rounded border border-neutral-300 px-2 py-1 text-sm hover:bg-neutral-100";

// composition: Report and Footer are rendered from ReportsPage, a stateless comp that has no parent in this sample
// Hence, once it creates Shell, Report and Footer, its done.
// However, Shell is stateful and when it re-rerenders, it needs children. children remain the same between Shell rerenders as it is rendered 
// elsewhere(ReportsPage), so the they are not rerendered at all, improving performance.
// if i had put them directly in Shell, they will be rerendered everytime a user toggles menu.
export function ReportsPage() {
  return <Shell title="Reports">
      <Report />
      <Footer />
  </Shell>;
}

function Shell({ title, children }: { title: string, children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(true);

  return (
    <div className="grid gap-6 sm:grid-cols-[10rem_1fr]">
      {menuOpen && (
        <nav aria-label="Menu" className="space-y-1 text-sm">
          <a href="#reports" className="block rounded px-2 py-1 hover:bg-neutral-100">
            Reports
          </a>
          <a href="#settings" className="block rounded px-2 py-1 hover:bg-neutral-100">
            Settings
          </a>
        </nav>
      )}
      <div className="space-y-4 sm:col-start-2">
        <header className="flex items-center gap-3">
          <button className={btn} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? "Hide menu" : "Show menu"}
          </button>
          <h1 className="text-xl font-semibold">{title}</h1>
          <span className="ml-auto">
            <RenderCount />
          </span>
        </header>
        {children}
      </div>
    </div>
  );
}

function Report() {
  return (
    <section className="space-y-1">
      <div className="flex items-center gap-2 text-sm font-medium">
        Quarterly report <RenderCount />
      </div>
      <ul className="text-sm">
        {ROWS.map((r) => (
          <li key={r.id} className="flex justify-between border-b border-neutral-100 py-1">
            <span>{r.name}</span>
            <span>{r.value}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Footer() {
  return (
    <footer className="flex items-center gap-2 text-xs text-neutral-500">
      Generated automatically <RenderCount />
    </footer>
  );
}

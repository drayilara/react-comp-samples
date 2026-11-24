"use client";

// Spec: README.md (same folder). Edit this file only.

import { useState } from "react";
import { RenderCount } from "./render-count";

const ROWS = [
  { id: 1, name: "Q1 revenue", value: "£120k" },
  { id: 2, name: "Q2 revenue", value: "£135k" },
  { id: 3, name: "Q3 revenue", value: "£151k" },
  { id: 4, name: "Q4 forecast", value: "£170k" },
];

const btn = "rounded border border-neutral-300 px-2 py-1 text-sm hover:bg-neutral-100";

export function ReportsPage() {
  // Reports no longer has any state, or context so it wont re-render => children diffs will remain the same in Shell
  // 
  // const [query, setQuery] = useState("");
  // const [menuOpen, setMenuOpen] = useState(true);

  return (
    <Shell title="Reports">
      <SearchBox render={(query) => <Report query={query}/>}/>
      <Footer />
    </Shell>
  );
}

function Shell({
  title,
  children
}: {
  title: string;
  children: React.ReactNode
}) {

  // collocate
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

function SearchBox({render}: {render: (query: string) => React.ReactNode}) {

  // collocate
  const [query, setQuery] = useState("");

  // I intentionally used the render prop pattern, i comment is the easiest path. <Report query={query}/> 

  return (
    <>
      <input
      aria-label="Search"
      placeholder="Filter rows"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      className="w-full rounded border border-neutral-300 px-2 py-1"
      />
      {/* <Report query={query}/> */}
      {render(query)}
    </>
    
  );
}


function Report({ query }: { query: string }) {
  const rows = ROWS.filter((r) => r.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <section className="space-y-1">
      <div className="flex items-center gap-2 text-sm font-medium">
        Quarterly report <RenderCount />
      </div>
      <ul className="text-sm">
        {rows.map((r) => (
          <li key={r.id} className="flex justify-between border-b border-neutral-100 py-1">
            <span>{r.name}</span>
            <span>{r.value}</span>
          </li>
        ))}
      </ul>
      {rows.length === 0 && <p className="text-sm text-neutral-500">No matching rows</p>}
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

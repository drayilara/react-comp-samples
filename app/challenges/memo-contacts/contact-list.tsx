"use client";

// Spec: README.md (same folder). Edit this file only.

import { useEffect, useState, memo } from "react";
import { CONTACTS } from "./contacts";
import type { Contact } from "./contacts";
import { logRender } from "./render-log";

// issues -

// this row renders a contact
const Row = memo(function Row({ name, email }: { name: string, email: string }) {
  // PROVIDED: counts every time this row re-renders. Keep it.
  useEffect(() => {
    logRender(name);
  });
  return (
    <li className="py-0.5">
      {name} <span className="text-neutral-500">· {email}</span>
    </li>
  );
})

export function ContactList() {
  const [query, setQuery] = useState<string>("");
  const [order, setOrder] = useState<"asc" | "desc">("asc");
  const [dark, setDark] = useState<boolean>(false);

  // this derived state does not change - filter returns the same object, sort maintains the same object, changes their order, onlu
  // array is new => so I can memoise Row
  const visible = CONTACTS.filter((c) => c.name.toLowerCase().includes(query.trim().toLowerCase())).sort((a, b) =>
    order === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name),
  );

  return (
    <div
      data-theme={dark ? "dark" : "light"}
      className={dark ? "space-y-3 rounded bg-neutral-900 p-4 text-white" : "space-y-3 rounded border border-neutral-200 p-4"}
    >
      <div className="flex items-center gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search contacts"
          aria-label="Search contacts"
          className="rounded border border-neutral-300 px-3 py-1.5 text-sm text-black"
        />
        <button
          type="button"
          onClick={() => setOrder((o) => (o === "asc" ? "desc" : "asc"))}
          className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
        >
          Sort {order === "asc" ? "A→Z" : "Z→A"}
        </button>
        <button type="button" onClick={() => setDark((d) => !d)} className="rounded border border-neutral-300 px-3 py-1.5 text-sm">
          Toggle theme
        </button>
      </div>
      <p className="text-sm text-neutral-500">
        Showing {visible.length} of {CONTACTS.length}
      </p>
      <ul className="max-h-80 overflow-auto text-sm">
        {visible.map((c) => (
          <Row key={c.id} email={c.email} name={c.name} />
        ))}
      </ul>
    </div>
  );
}

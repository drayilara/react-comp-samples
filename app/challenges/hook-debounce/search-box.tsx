"use client";

import { useEffect, useState } from "react";
import { logSearch } from "./search-log";
import { useDebounce } from "./use-debounce";

// PROVIDED, do not edit. Sends one "search" each time the debounced term settles.
export function SearchBox() {
  const [query, setQuery] = useState<string>("");
  const debounced = useDebounce(query, 400);

  useEffect(() => {
    if (debounced) logSearch(debounced);
  }, [debounced]);

  return (
    <div className="space-y-2">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search…"
        aria-label="Search"
        className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
      />
      <p className="text-sm">Searching for: {debounced || "—"}</p>
    </div>
  );
}

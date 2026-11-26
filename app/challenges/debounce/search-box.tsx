"use client";

// Spec: README.md (same folder). Edit this file only.

import { useState, useRef } from "react";

type Props = {
  onSearch: (query: string) => void;
  delay?: number;
};

export function SearchBox({ onSearch, delay = 400 }: Props) {
  const [query, setQuery] = useState("");

  // problem: this is reinitialised to undefined for every render<it does not survive a render>, use Ref instead
  // let timer: ReturnType<typeof setTimeout> | undefined;

   const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setQuery(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => onSearch(value), delay);
  }

  function searchNow() {
    clearTimeout(timer.current);
    onSearch(query);
  }

  return (
    <div className="flex max-w-md gap-2">
      <input
        value={query}
        onChange={handleChange}
        placeholder="Search…"
        aria-label="Search"
        className="flex-1 rounded border border-neutral-300 px-3 py-1.5"
      />
      <button type="button" onClick={searchNow} className="rounded border border-neutral-300 px-3 py-1.5 text-sm">
        Search now
      </button>
    </div>
  );
}

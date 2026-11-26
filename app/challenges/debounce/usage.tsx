"use client";

// PROVIDED: do not edit.

import { useState } from "react";
import { SearchBox } from "./search-box";

export function Usage() {
  const [fired, setFired] = useState<string[]>([]);

  return (
    <div className="space-y-4">
      <SearchBox onSearch={(query) => setFired((list) => [...list, query])} />
      <div>
        <h2 className="text-sm font-semibold text-neutral-500">Searches fired: {fired.length}</h2>
        <ol className="mt-1 list-decimal pl-5 text-sm">
          {fired.map((query, i) => (
            <li key={i}>“{query}”</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

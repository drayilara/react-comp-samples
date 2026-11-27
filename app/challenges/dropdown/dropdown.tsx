"use client";

// Spec: README.md (same folder). Edit this file only.

import { useState, useEffect, useRef } from "react";

type Props = { label: string; items: string[] };

export function Dropdown({ label, items }: Props) {
  const [open, setOpen] = useState<boolean>(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // why: these listeners live on document, outside React, so they exist only while open and the cleanup removes them.
  useEffect(() => {
    if (!open) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    function onMouseDown(e: MouseEvent) {
      // node.contains(otherNode) => tells me if otherNode is a child of node at depth(also includes node) i.e node.contains(node) => true
      if (e.target instanceof Node && !rootRef.current?.contains(e.target)) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative inline-block">
      <button
        type="button"
        aria-expanded={open}
        className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
        onClick={() => setOpen((o) => !o)}
      >
        {label}
      </button>
      {open && (
        <ul className="absolute left-0 z-10 mt-1 w-40 rounded border border-neutral-300 bg-white py-1 shadow">
          {items.map((item) => (
            <li key={item}>
              <button type="button" className="w-full px-3 py-1.5 text-left text-sm hover:bg-neutral-100">
                {item}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
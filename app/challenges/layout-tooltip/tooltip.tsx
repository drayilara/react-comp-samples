"use client";

// Spec: README.md (same folder). Edit this file only.

import { useRef, useLayoutEffect } from "react";
import type { RefObject } from "react";

type Props = { anchorRef: RefObject<HTMLElement | null>; text: string };

export function Tooltip({ anchorRef, text }: Props) {
  const tipRef = useRef<HTMLDivElement>(null);

  // TODO: place the tooltip 8px above the anchor, horizontally centred on it
 useLayoutEffect(() => {
    const anchor = anchorRef.current;
    const tip = tipRef.current;
    if (!anchor || !tip) return;

    const a = anchor.getBoundingClientRect();
    const t = tip.getBoundingClientRect();

    const left = a.left + a.width / 2 - t.width / 2;
    const top = a.top - t.height - 8;

    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
  }, [anchorRef, text]);


  return (
    <div
      ref={tipRef}
      role="tooltip"
      className="fixed rounded bg-black px-2 py-1 text-xs text-white"
    >
      {text}
    </div>
  );
}

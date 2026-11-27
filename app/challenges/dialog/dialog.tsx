"use client";

// Spec: README.md (same folder). Edit this file only.

import { useEffect, useRef } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
};

export function Dialog({ open, onClose, title, children }: Props) {
  // TODO: the ref and the effects
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {

    if(!open) return

    // lock scroll on page
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"

    function onKeyUp(e: KeyboardEvent){
      if(e.key === "Escape") {
        onClose()
      }
    }

    function onMouseDown(e: MouseEvent){
        // if you are not clicking on the dialog itself, close the dialog
        if(e.target instanceof Node && !root.current?.contains(e.target)) {
            onClose()
        }
    }

    document.addEventListener("keyup", onKeyUp)
    document.addEventListener("mousedown", onMouseDown)


    return () => {
      document.removeEventListener("keyup", onKeyUp)
      document.removeEventListener("mousedown", onMouseDown)
      // release the scroll
       document.body.style.overflow = previous
    }
  }, [open])

  if (!open) return null;

  return (
    <div  className="fixed inset-0 z-20 flex items-center justify-center bg-black/50">
      <div ref={root} className="w-80 rounded-lg bg-white p-4 shadow-xl">
        <h2 className="mb-2 text-lg font-semibold">{title}</h2>
        {children}
      </div>
    </div>
  );
}

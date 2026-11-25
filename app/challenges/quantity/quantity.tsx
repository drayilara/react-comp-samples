"use client";

// Spec: README.md (same folder). Edit this file only.

import { useState } from "react";

type Props = { initial?: number; max?: number };

export function QuantityPicker({ initial = 0, max = 10 }: Props) {
  // state is mirrored from props
  const [qty, setQty] = useState(initial);

  // why: qty is this renders snapshot
  // latest is its latest value in reacts memory
  // Do not close over this snapshot, close over the latest
  function increment() {
    setQty((latest) => Math.min(max, latest + 1));
  }

  function decrement() {
    setQty((latest) => Math.max(0, latest - 1));
  }

  function addThree() {
    increment();
    increment();
    increment();
  }

  function addLater() {
    setTimeout(increment, 2000);
  }


  const btn = "rounded border border-neutral-300 px-3 py-1.5 text-sm";

  return (
    <div className="space-y-3">
      <p className="text-lg">
        Quantity: <strong data-testid="qty">{qty}</strong> <span className="text-sm text-neutral-500">(max {max})</span>
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={btn} onClick={decrement} aria-label="Decrease">−</button>
        <button type="button" className={btn} onClick={increment} aria-label="Increase">+</button>
        <button type="button" className={btn} onClick={addThree}>+3</button>
        <button type="button" className={btn} onClick={addLater}>Add 1 in 2s</button>
      </div>
    </div>
  );
}

"use client";

// Challenge spec: README.md (same folder). Edit this file only.

import {  useState } from "react";
import { RenderCount } from "./render-count";

type Item = { id: number; name: string; price: number; qty: number }; // price in pence

const INITIAL_ITEMS: Item[] = [
  { id: 1, name: "Mechanical keyboard", price: 3499, qty: 1 },
  { id: 2, name: "USB-C cable", price: 899, qty: 1 },
  { id: 3, name: "Desk mat", price: 1999, qty: 0 },
];

const FREE_SHIPPING_THRESHOLD = 5000;

const money = (pence: number) => `£${(pence / 100).toFixed(2)}`;

const btn =
  "rounded border border-neutral-300 px-2 py-0.5 hover:bg-neutral-100 disabled:opacity-40 disabled:hover:bg-transparent";

export function Cart() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [total, setTotal] = useState(INITIAL_ITEMS.reduce((sum, i) => sum + i.price * i.qty, 0))
  const [count, setCount] = useState(INITIAL_ITEMS.reduce((sum, i) => sum + i.qty, 0));

  /* this could be improved by not reading from items directly, and using derived state not the closure */
  function changeQty(id: number, delta: number) {
    const newItems = items.map((i) =>
        i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i,
      )
    
      setItems(newItems);
      setTotal(newItems.reduce((sum, i) => sum + i.price * i.qty, 0))
      setCount(newItems.reduce((sum, i) => sum + i.qty, 0));
  }


  const remaining =  FREE_SHIPPING_THRESHOLD - total


  return (
    <section className="space-y-4">
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-3 rounded-lg border border-neutral-200 p-3"
          >
            <div className="flex-1">
              <div className="font-medium">{item.name}</div>
              <div className="text-sm text-neutral-500">{money(item.price)}</div>
            </div>

            <button
              aria-label={`Decrease ${item.name}`}
              disabled={item.qty === 0}
              onClick={() => changeQty(item.id, -1)}
              className={btn}
            >
              −
            </button>
            <span
              aria-label={`Quantity of ${item.name}`}
              className="w-6 text-center tabular-nums"
            >
              {item.qty}
            </span>
            <button
              aria-label={`Increase ${item.name}`}
              onClick={() => changeQty(item.id, 1)}
              className={btn}
            >
              +
            </button>
            <button
              aria-label={`Add three ${item.name}`}
              onClick={() => {
                changeQty(item.id, 1);
                changeQty(item.id, 1);
                changeQty(item.id, 1);
              }}
              className={btn}
            >
              +3
            </button>
          </li>
        ))}
      </ul>

      <div className="space-y-1 rounded-lg bg-neutral-50 p-3 text-sm">
        <div className="flex items-center justify-between">
          <span>Items: {count}</span>
          <RenderCount />
        </div>
        <div className="font-medium">Subtotal: {money(total)}</div>
        {/* TODO(you): shipping message goes here */}
        <p>
          {
            remaining <= 0 ? `Free shipping unlocked`  : `Add ${money(remaining)} to get free shipping`
          }
        </p>
      </div>
    </section>
  );
}

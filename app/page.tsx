"use client"

import {useState} from "react"

export default function List() {
  const [items, setItems] = useState(['A', 'B', 'C']);
  return (
    <>
      <button onClick={() => setItems(items.slice(1))}>Remove first</button>
      {items.map((item, i) => (
        <div key={i}>{item}</div>   // ❌ index key
      ))}
    </>
  );
}
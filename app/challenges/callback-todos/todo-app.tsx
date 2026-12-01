"use client";

// Spec: README.md (same folder). Edit this file only.

import { memo, useEffect, useState, useCallback } from "react";
import { logRender } from "./render-log";

type Todo = { id: number; title: string; done: boolean };

const INITIAL: Todo[] = [
  { id: 1, title: "Write tests", done: false },
  { id: 2, title: "Review PR", done: true },
  { id: 3, title: "Ship it", done: false },
  { id: 4, title: "Update docs", done: false },
];

// PROVIDED, do not edit. Already memoized.
const Row = memo(function Row({ todo, onToggle }: { todo: Todo; onToggle: (id: number) => void }) {
  useEffect(() => {
    logRender(todo.title);
  });
  return (
    <li>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
        {todo.title}
      </label>
    </li>
  );
});

export function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>(INITIAL);
  const [refreshes, setRefreshes] = useState<number>(0);

  const left = todos.filter((t) => !t.done).length;


  const toggle = useCallback((id: number) => {
    setTodos(latest => latest.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }, [])

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setRefreshes((n) => n + 1)}
          className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
        >
          Refresh
        </button>
        <span className="text-sm text-neutral-500">Refreshed {refreshes} times</span>
      </div>
      <ul className="space-y-1">
        {todos.map((t) => (
          <Row key={t.id} todo={t} onToggle={toggle} />
        ))}
      </ul>
      <p className="text-sm text-neutral-500">{left} left</p>
    </div>
  );
}

"use client";

// PROVIDED, do not edit. Reads the list with the key ["todos"].

import { useQuery } from "@tanstack/react-query";

type Todo = { id: number; title: string };

async function getTodos(): Promise<Todo[]> {
  const res = await fetch("/challenges/todo-add/api/todos");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export function TodoList() {
  const { data, status } = useQuery({ queryKey: ["todos"], queryFn: getTodos });
  if (status === "pending") return <p>Loading…</p>;
  if (status === "error") return <p>Could not load the list.</p>;
  return (
    <ul className="list-disc space-y-1 pl-5">
      {data.map((t) => (
        <li key={t.id}>{t.title}</li>
      ))}
    </ul>
  );
}

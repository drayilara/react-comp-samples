"use client";

// Spec: README.md (same folder). Edit this file only.

import { useState } from "react";
import type { FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

type Todo = { id: number; title: string };

const API = "/challenges/todo-add/api/todos";

// TODO: the function that POSTs one new todo

async function updateTodos(todo: {title: string}) {
      const res = await fetch(API, {
        method: "POST",
        body: JSON.stringify(todo)
      })
      if(!res.ok) throw new Error(`HTTP Error: ${res.status}`);
      return res.json();
}

export function AddTodo() {
  const [title, setTitle] = useState<string>("");
  const client = useQueryClient()

  // TODO: the mutation
  const mutation = useMutation({
    mutationFn: updateTodos,
    // on success, you want the cache to update itself and then publish to all subs, saving you a lot of code you will have to write by hand
    // this also invalidates by prefix, so it will invalidate any key that matches that prefix.
    onSuccess: () => void client.invalidateQueries({queryKey: ["todos"]})
  })

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // TODO
    mutation.mutate({title})
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex items-center gap-2">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New todo"
        aria-label="New todo"
        className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
      />
      <button disabled={mutation.isPending} type="submit" className="rounded border border-neutral-300 px-3 py-1.5 text-sm disabled:opacity-50">
        Add
      </button>
      {/* TODO: error */}
      {mutation.isError && <div>An error occurred: {mutation.error.message}</div>}
    </form>
  );
}

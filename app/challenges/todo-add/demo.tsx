"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AddTodo } from "./todo-form";
import { TodoList } from "./todo-list";

// PROVIDED, do not edit. Own QueryClient, so every visit starts with an empty cache.
export function Demo() {
  const [client] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={client}>
      <AddTodo />
      <TodoList />
    </QueryClientProvider>
  );
}

"use client";

// Spec: README.md (same folder). Edit this file only.

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

type User = { id: number; name: string };

const API = "/challenges/user-query/api/users";

const CHOICES = [
  { id: 1, label: "Ada (slow)" },
  { id: 2, label: "Grace" },
  { id: 3, label: "Alan" },
  { id: 4, label: "Nobody (404)" },
];

// TODO: the function that fetches one user
async function getUser(id: number, signal: AbortSignal) {
    const res = await fetch(`${API}/${id}`, {signal});
    if(!res.ok) throw new Error(`HTTP Error: ${res.status}`);
    return res.json() // must return a promise.
}


export function UserViewer() {
  const [userId, setUserId] = useState<number>(1);

  const {error, status, data} = useQuery({
    queryKey: ["users", userId],
    queryFn: ({signal}) => getUser(userId, signal),
    staleTime: 30_000,
    retry: false
  })

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {CHOICES.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={c.id === userId}
            className="rounded border border-neutral-300 px-3 py-1.5 text-sm aria-pressed:bg-neutral-200"
            onClick={() => setUserId(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>
        {status === "pending" && <p>Loading...</p>}
        {status === "error" && <p>{error.message}</p>}
        {status === "success" && <p>{data.name}</p>}
    </div>
  );
}

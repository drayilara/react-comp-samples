"use client";

// Spec: README.md (same folder). Edit this file only.

import { useState, useEffect } from "react";

type User = { id: number; name: string };

const API = "/challenges/user-card/api/users";

const CHOICES = [
  { id: 1, label: "Ada (slow)" },
  { id: 2, label: "Grace (fast)" },
  { id: 3, label: "Nobody (404)" },
];

type Status = {state : "loading" } | {state: "error", message: string} | {state: "success", user: User};

export function UserViewer() {
  const [userId, setUserId] = useState<number>(1);
  const [status, setStatus] = useState<Status>({state: "loading"});

  // TODO: the state for the request, the effect, and what to render for loading / error / success
  useEffect(() => {

    const controller = new AbortController();

    async function getUser() {
        try{
          const res = await fetch(`${API}/${userId}`, {signal: controller.signal});
          if(!res.ok) throw new Error(`HTTP Error: ${res.status}`)
          const data = await res.json();
          setStatus({state: "success", user: data});
        }catch(error) {
          if(controller.signal.aborted) return; // we cancelled this request ourselves, fetch throws AbortError
          error instanceof Error ? setStatus({state: "error", message: error.message}) : setStatus({state: "error", message: "Unknown"})
        }
    }

    void getUser() // fire and discard

     return () => controller.abort() // cancel previous requests to prevent race conditions where stale responses wash away the latest one.
  }, [userId])


  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {CHOICES.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={c.id === userId}
            className="rounded border border-neutral-300 px-3 py-1.5 text-sm aria-pressed:bg-neutral-200"
            onClick={() => {
              setUserId(c.id)
              setStatus({state: "loading"})
            }}
          >
            {c.label}
          </button>
        ))}
      </div>
        {status.state === "loading" && <p>Loading...</p> }
        {status.state === "error" && <p>{status.message}</p> }
        {status.state === "success" && <p>{status.user.name}</p> }
      
    </div>
  );
}

"use client";

// Spec: README.md (same folder). Edit this file only.

import { useEffect, useState, memo } from "react";
import type { FormEvent } from "react";
import { logRender } from "./render-log";

type Player = { id: number; name: string; score: number };

const INITIAL: Player[] = [
  { id: 1, name: "Ada", score: 12 },
  { id: 2, name: "Grace", score: 9 },
  { id: 3, name: "Alan", score: 7 },
];

const Row = memo(function Row({ item }: { item: Player }) {
  // PROVIDED: counts every time this row re-renders. Keep it.
  useEffect(() => {
    logRender(item.name);
  });
  return <li>{item.name} — {item.score} pts</li>;
})

export function Leaderboard() {
  const [players, setPlayers] = useState<Player[]>(INITIAL);

  function handleAdd(e: FormEvent, draft: string, reset: () => void) {
    e.preventDefault();
    const name = draft.trim();
    if (!name) return;
    setPlayers((prev) => [...prev, { id: prev.length + 1, name, score: 0 }]);
    reset()
  }


  return (
    <div className="space-y-4">
      <PlayerInput onSubmit={handleAdd}/>
      <ul className="list-disc space-y-1 pl-5">
        {players.map((item) => (
          <Row key={item.id} item={item} />
        ))}
      </ul>
    </div>
  );
}


function PlayerInput({onSubmit}: {onSubmit: (e: React.FormEvent, draft: string, rest: () => void) => void}) {

  const [draft, setDraft] = useState("")

  function reset() {
    setDraft("")
  }

  return (
    <form onSubmit={(e) => onSubmit(e, draft, reset)} className="flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="New player"
          aria-label="New player"
          className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
        />
        <button type="submit" className="rounded border border-neutral-300 px-3 py-1.5 text-sm">
          Add
        </button>
      </form>
  )
}
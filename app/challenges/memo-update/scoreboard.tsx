"use client";

// Spec: README.md (same folder). Edit this file only.

import { memo, useEffect, useState } from "react";
import { logRender } from "./render-log";

type Player = { id: number; name: string; score: number };

const INITIAL: Player[] = [
  { id: 1, name: "Ada", score: 12 },
  { id: 2, name: "Grace", score: 9 },
  { id: 3, name: "Alan", score: 7 },
];

// PROVIDED, do not edit. Already memoized.
const Row = memo(function Row({ player }: { player: Player }) {
  useEffect(() => {
    logRender(player.name);
  });
  return (
    <li>
      {player.name} — {player.score} pts
    </li>
  );
});

export function Scoreboard() {
  const [players, setPlayers] = useState<Player[]>(INITIAL);
  const [selectedId, setSelectedId] = useState<number>(1);

  const total = players.reduce((sum, p) => sum + p.score, 0);

  function award() {
    setPlayers((prev) => prev.map((p) => (p.id === selectedId ? {...p, score: p.score + 1} : p)));
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <select
          aria-label="Player"
          value={selectedId}
          onChange={(e) => setSelectedId(Number(e.target.value))}
          className="rounded border border-neutral-300 px-2 py-1.5 text-sm"
        >
          {players.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        <button type="button" onClick={award} className="rounded border border-neutral-300 px-3 py-1.5 text-sm">
          Award +1
        </button>
      </div>
      <ul className="list-disc space-y-1 pl-5">
        {players.map((p) => (
          <Row key={p.id} player={p} />
        ))}
      </ul>
      <p className="text-sm text-neutral-500">Total: {total}</p>
    </div>
  );
}

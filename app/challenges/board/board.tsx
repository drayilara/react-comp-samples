"use client";

// Spec: README.md (same folder). Edit this file only.

import { useState } from "react";

type Card = { id: number; title: string; done: boolean; tags: string[] };
type Column = { id: "todo" | "doing" | "done"; name: string; cards: Card[] };
type Board = Column[];

const INITIAL: Board = [
  {
    id: "todo",
    name: "To do",
    cards: [
      { id: 1, title: "Write README", done: false, tags: [] },
      { id: 2, title: "Fix login bug", done: false, tags: ["bug"] },
    ],
  },
  { id: "doing", name: "Doing", cards: [{ id: 3, title: "Review PR", done: false, tags: [] }] },
  { id: "done", name: "Done", cards: [{ id: 4, title: "Set up repo", done: true, tags: [] }] },
];

export function BoardEditor() {
  const [board, setBoard] = useState<Board>(INITIAL);
  const [history, setHistory] = useState<Board[]>([]);

  // PROVIDED: every change goes through here, so Undo can step back many times.
  function commit(next: Board) {
    setHistory((h) => [...h, board]);
    setBoard(next);
  }

  // PROVIDED: restores the version before the last change.
  function undo() {
    const last = history[history.length - 1];
    if (!last) return;
    setBoard(last);
    setHistory((h) => h.slice(0, -1));
  }

  // PROVIDED: back to the starting board.
  function reset() {
    setBoard(INITIAL);
    setHistory([]);
  }

  function toggleDone(columnId: Column["id"], cardId: number) {
    const card = board.find((c) => c.id === columnId)?.cards.find((c) => c.id === cardId);
    if (!card) return;
    card.done = !card.done;
    commit([...board]);
  }

  function addTag(columnId: Column["id"], cardId: number, tag: string) {
    const card = board.find((c) => c.id === columnId)?.cards.find((c) => c.id === cardId);
    if (!card || card.tags.includes(tag)) return;
    card.tags.push(tag);
    commit([...board]);
  }

  function moveRight(columnId: Column["id"], cardId: number) {
    const from = board.findIndex((c) => c.id === columnId);
    if (from === -1 || from === board.length - 1) return;
    const index = board[from].cards.findIndex((c) => c.id === cardId);
    if (index === -1) return;
    const [card] = board[from].cards.splice(index, 1);
    board[from + 1].cards.push(card);
    commit([...board]);
  }

  const btn = "rounded border border-neutral-300 px-2 py-1 text-xs disabled:opacity-40";

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button type="button" className={btn} onClick={undo} disabled={history.length === 0}>Undo</button>
        <button type="button" className={btn} onClick={reset}>Reset</button>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {board.map((column, columnIndex) => (
          <section key={column.id} aria-label={column.name} className="space-y-2 rounded border border-neutral-200 p-2">
            <h3 className="text-sm font-semibold">{column.name}</h3>
            {column.cards.map((card) => (
              <article key={card.id} className="space-y-1 rounded border border-neutral-200 p-2 text-sm" data-testid="card">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={card.done} onChange={() => toggleDone(column.id, card.id)} />
                  <span data-testid="title">{card.title}</span>
                </label>
                <div className="flex flex-wrap gap-1">
                  {card.tags.map((tag) => (
                    <span key={tag} data-testid="tag" className="rounded bg-neutral-100 px-1.5 text-xs">{tag}</span>
                  ))}
                </div>
                <div className="flex gap-1">
                  <button type="button" className={btn} aria-label={`Tag ${card.title} urgent`} disabled={card.tags.includes("urgent")} onClick={() => addTag(column.id, card.id, "urgent")}>+ urgent</button>
                  <button type="button" className={btn} aria-label={`Move ${card.title} right`} disabled={columnIndex === board.length - 1} onClick={() => moveRight(column.id, card.id)}>→</button>
                </div>
              </article>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

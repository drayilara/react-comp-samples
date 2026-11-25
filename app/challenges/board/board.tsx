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

const btn = "rounded border border-neutral-300 px-2 py-1 text-xs disabled:opacity-40";

export function BoardEditor() {
  const [board, setBoard] = useState<Board>(INITIAL);
  const [history, setHistory] = useState<Board[]>([]); // it can step back multiple times, hence it holds multiple versions of board as Board[]

  // PROVIDED: every change goes through here, so Undo can step back many times.
  function commit(next: Board) {
    setHistory((h) => [...h, board]); // copy over refs of board objects, append new object
    setBoard(next); // 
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

  // the hanlder implementations return new top level objects
  // Object.is causes re-render but every board is basically an a array of references
  // they mutate each reference and then spread them into the new array queued
  // board and history eventually share those refs because ultimately history containts snapshots of boards over time
  // the solution is to decouple the refs, so history does not get mutated as columns change.
  
  // function toggleDone(columnId: Column["id"], cardId: number) {
  //   const card = board.find((c) => c.id === columnId)?.cards.find((c) => c.id === cardId);
  //   if (!card) return;
  //   card.done = !card.done; 
  //   commit([...board]); 
  // }

  // function addTag(columnId: Column["id"], cardId: number, tag: string) {
  //   const card = board.find((c) => c.id === columnId)?.cards.find((c) => c.id === cardId);
  //   if (!card || card.tags.includes(tag)) return;
  //   card.tags.push(tag);
  //   commit([...board]);
  // }

  // function moveRight(columnId: Column["id"], cardId: number) {
  //   const from = board.findIndex((c) => c.id === columnId);
  //   if (from === -1 || from === board.length - 1) return;
  //   const index = board[from].cards.findIndex((c) => c.id === cardId);
  //   if (index === -1) return;
  //   const [card] = board[from].cards.splice(index, 1);
  //   board[from + 1].cards.push(card);
  //   commit([...board]);
  // }


    function toggleDone(columnId: Column["id"], cardId: number) {

    const column = board.find(column => column.id === columnId)
    if(!column) return;
    const card = column.cards.find(c => c.id === cardId);
    const columnCards = column.cards;

    if(!card) return;

    const updatedCards = columnCards?.map(c => c.id === card.id ? {...c, done: !c.done} : c);

    const updatedBoard = board.map(col => col.id === columnId ? {...col, cards: updatedCards} : col)

    commit(updatedBoard); 
  }

  function addTag(columnId: Column["id"], cardId: number, tag: string) {

    const column = board.find(column => column.id === columnId)
    if(!column) return;
    const card = column.cards.find((c) => c.id === cardId);


    if (!card || card.tags.includes(tag)) return;

    const updatedCards = column.cards.map(c => c.id === cardId ? {...c, tags: [...c.tags, tag]} : c)

    const updatedBoard = board.map(col => col.id === columnId ? {...col, cards: updatedCards} : col)
  
    commit(updatedBoard);
  }

  function moveRight(columnId: Column["id"], cardId: number) {
    const fromColIndex = board.findIndex((c) => c.id === columnId); // index of the current column
    if (fromColIndex === -1 || fromColIndex === board.length - 1) return; // not in board or already completed ? return

    const fromCardIndex = board[fromColIndex].cards.findIndex((c) => c.id === cardId); // index of a card

    if (fromCardIndex === -1) return; // item not in cards

    // find and remove from current column
    const card = board[fromColIndex].cards[fromCardIndex];
    const updatedFromCards = board[fromColIndex].cards.filter(c => c.id !== card.id);

    // append to next column
    const toColIndex = fromColIndex + 1;
    const updatedToCards = [...board[toColIndex].cards, card]

    // construct new board
    const updatedBoard = board.map((c, i) => {
      if(fromColIndex === i) {
        return {...c, cards: updatedFromCards}
      }

      if(toColIndex === i) {
        return {...c, cards: updatedToCards}
      }

      return c
    })

    commit(updatedBoard);
  }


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

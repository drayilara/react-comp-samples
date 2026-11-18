"use client";


import { useState, memo, useCallback } from "react";
import { RenderCount } from "./render-count";

type Task = { id: number; title: string; version: number };

function Row({
    task,
    isFirst,
    isLast,
    deleteTask,
    move
  }: {
    move: (id: number, dir: number) => void
    isFirst: boolean;
    isLast: boolean;
    task: Task;
    deleteTask: (id: number) => void;
  }) {

    // this state is preserved because of stable keys, react is able to track each row and its state.
    // it onlu copies over props when parent changes, type is same among all list items, state in each is preserved and props is covered over.
    // this is the use of stable keys in reconcialtion.
    const [note, setNote] = useState("")

    return (
      <li className="flex items-start gap-3 rounded-lg border border-neutral-200 p-3">
        <span title="Task id" className="w-8 pt-0.5 text-xs text-neutral-500">
          #{task.id}
        </span>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <span className="font-medium">{task.title}</span>
            <RenderCount />
          </div>
          <textarea
            aria-label={`Notes for ${task.title}`}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Notes…"
            rows={2}
            className="w-full rounded border border-neutral-300 p-2 text-sm"
          />
        </div>

        <div className="flex flex-col gap-1 text-sm">
          <div className="flex gap-1">
            <button
              aria-label={`Move ${task.title} up`}
              disabled={isFirst}
              onClick={() => {
                // TODO(you): swap with the previous task
                move(task.id, -1)

              }}
              className={btn}
            >
              ↑
            </button>
            <button
              aria-label={`Move ${task.title} down`}
              disabled={isLast}
              onClick={() => {
                // TODO(you): swap with the next task
                move(task.id, 1)
              }}
              className={btn}
            >
              ↓
            </button>
          </div>
          <button
            aria-label={`Reset note for ${task.title}`}
            onClick={() => {
              // TODO(you): clear this row's note
              setNote("")
            }}
            className={btn}
          >
            Reset
          </button>
          <button
            aria-label={`Remove ${task.title}`}
            onClick={() => deleteTask(task.id)}
            className={btn}
          >
            Remove
          </button>
        </div>
      </li>
    );
  }

  const MemoRow = memo(Row);

const INITIAL_TASKS: Task[] = [
  { id: 1, title: "Write tests", version: 0 },
  { id: 2, title: "Fix flaky build", version: 0 },
  { id: 3, title: "Review PR", version: 0 },
  { id: 4, title: "Update docs", version: 0 },
  { id: 5, title: "Ship v1", version: 0 },
];

let taskId = INITIAL_TASKS.length

const btn =
  "rounded border border-neutral-300 px-2 py-0.5 hover:bg-neutral-100 disabled:opacity-40 disabled:hover:bg-transparent";

export function TaskBoard() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [draft, setDraft] = useState("");
  const [compact, setCompact] = useState(false);

  function addTask() {
    const title = draft.trim();
    if (!title) return;
    taskId++
    setTasks((prev) => [{ id: taskId, title, version: 0 }, ...prev]);
    setDraft("");
  }

  const deleteTask = useCallback(function(id: number) {
    setTasks(prev => prev.filter((t) => t.id !== id));
  }, [])

  const move = useCallback(function(id: number, dir: -1 | 1) {
  setTasks(prev => {
    const i = prev.findIndex(t => t.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= prev.length) return prev; // no-op ▶ React skips the re-render
    const next = [...prev];
    [next[i], next[j]] = [next[j], next[i]];             // mutating your own copy is fine
    return next;
  });
}, [])




  return (
    <section className="space-y-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          addTask();
        }}
        className="flex gap-2"
      >
        <input
          aria-label="New task"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="New task…"
          className="flex-1 rounded border border-neutral-300 px-3 py-1.5"
        />
        <button type="submit" className={btn}>
          Add
        </button>
      </form>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={compact}
          onChange={(e) => setCompact(e.target.checked)}
        />
        Compact
      </label>

      <ul className={compact ? "space-y-1" : "space-y-3"}>
        {tasks.map((task, i) => (
          <MemoRow
            deleteTask={deleteTask}
            key={task.id}
            task={task}
            move={move}
            isFirst={i === 0}
            isLast={i === tasks.length - 1}
          />
        ))}
      </ul>
    </section>
  );
}

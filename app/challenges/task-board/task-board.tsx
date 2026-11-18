"use client";

// Challenge spec: README.md (same folder). Edit this file only.

import { useState } from "react";
import { RenderCount } from "./render-count";

type Task = { id: number; title: string; version: number };

const INITIAL_TASKS: Task[] = [
  { id: 1, title: "Write tests", version: 0 },
  { id: 2, title: "Fix flaky build", version: 0 },
  { id: 3, title: "Review PR", version: 0 },
  { id: 4, title: "Update docs", version: 0 },
  { id: 5, title: "Ship v1", version: 0 },
];

let nextId = INITIAL_TASKS.length + 1;

const btn =
  "rounded border border-neutral-300 px-2 py-0.5 hover:bg-neutral-100 disabled:opacity-40 disabled:hover:bg-transparent";

export function TaskBoard() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [draft, setDraft] = useState("");
  const [compact, setCompact] = useState(false);

  function addTask() {
    const title = draft.trim();
    if (!title) return;
    setTasks((prev) => [{ id: nextId++, title, version: 0 }, ...prev]);
    setDraft("");
  }

  function deleteTask(id: number) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  function Row({
    task,
    isFirst,
    isLast,
  }: {
    task: Task;
    isFirst: boolean;
    isLast: boolean;
  }) {
    const [note, setNote] = useState("");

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
          <Row
            key={i}
            task={task}
            isFirst={i === 0}
            isLast={i === tasks.length - 1}
          />
        ))}
      </ul>
    </section>
  );
}

"use client";

// Spec: README.md (same folder). Edit this file only.

import { useState } from "react";
import { RenderCount } from "./render-count";

type Task = { id: number; title: string; done: boolean };
type Filter = "all" | "active" | "done";

const INITIAL: Task[] = [
  { id: 1, title: "Buy milk", done: true },
  { id: 2, title: "Book dentist", done: false },
  { id: 3, title: "Call Sam", done: false },
];

let nextId = 4;

const btn =
  "rounded border border-neutral-300 px-2 py-1 text-sm hover:bg-neutral-100 aria-pressed:bg-neutral-200 aria-pressed:font-semibold";

export function Tasks() {
  const [tasks, setTasks] = useState(INITIAL);

  // tracks input change for search => should live in taskForm, so it does not re-render unrelated components
  // const [draft, setDraft] = useState("");

  // this can be derived => controls filters
  // const [shown, setShown] = useState(INITIAL.length);

  // lifted
  const [filter, setFilter] = useState<Filter>("all");

  // notice that this callback is named for the event it reports
  function handleSubmit(title: string) {
    const id = nextId + 1
    setTasks((prev) => [...prev, { id, title, done: false }]);
  }

  function handleToggle(id: number) {
      setTasks((prev) => prev.map((x) => (x.id === id ? { ...x, done: !x.done } : x)))
  }

  function handleFilter(f: Filter) {
    setFilter(f)
  }

  function handleRemoveComplete() {
      setTasks((prev) => prev.filter((t) => !t.done))
  }

  function handleDelete(id: number) {
      setTasks((prev) => prev.filter((x) => x.id !== id))
  }

  const left = tasks.filter((t) => !t.done).length;

  const visible = tasks.filter(
    (t) => filter === "all" || (filter === "done" ? t.done : !t.done),
  );

  const shown = filter === "all" ? tasks.length 
                  :
                  filter === "done" ? tasks.filter(item => item.done).length 
                  :
                  tasks.filter(item => !item.done).length
  
  const total = tasks.length;

  


  return (
    <div className="space-y-4">
      <TaskForm onSubmit={handleSubmit} />
      <TaskList visible={visible} onDelete={handleDelete}  onToggle={handleToggle} filter={filter} onFilter={handleFilter} />
      <Footer left={left} shown={shown} total={total} onRemoveComplete={handleRemoveComplete} />
    </div>
  );
}

type SetTasks = React.Dispatch<React.SetStateAction<Task[]>>;

function TaskForm({
  onSubmit,
}: {
  onSubmit: (title: string) => void;
}) {

  // collocated drafts here and controlled here.
  const [draft, setDraft] = useState("");


  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const title = draft.trim();
    if (!title) return;

    // tasks belong to the Tasks component, it should not be controlled here, it leads to "hunting" down the road.
    // setTasks((prev) => [...prev, { id, title, done: false }]);
    // pass a call back instead
    onSubmit(title)
    setDraft("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        aria-label="New task"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Add a task"
        className="flex-1 rounded border border-neutral-300 px-2 py-1"
      />
      <button type="submit" className={btn}>
        Add
      </button>
    </form>
  );
}

function TaskList({
  visible,
  onDelete,
  onToggle,
  filter,
  onFilter
}: {
  visible: Task[];
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
  filter: string;
  onFilter: (f: Filter) => void
}) {

  // this filter is shared by TaskList and Footer, hence it needs to be lifted into Tasks
  // const [filter, setFilter] = useState<Filter>("all");

  // the effect reruns whenever visible.length changes or onShownChange changes(which is basically whne Tasks is re-rendered)

  // useEffect(() => {
  //   onShownChange(visible.length);
  // }, [visible.length, onShownChange]);

  return (
    <section>
      <div className="mb-2 flex items-center gap-2">
        {(["all", "active", "done"] as const).map((f) => (
          <button key={f} className={btn} aria-pressed={filter === f} onClick={() => onFilter(f)}>
            {f}
          </button>
        ))}
        <span className="ml-auto">
          <RenderCount />
        </span>
      </div>
      <ul className="space-y-1">
        {visible.map((t) => (
          <li key={t.id} className="flex items-center gap-2">
            <input
              type="checkbox"
              aria-label={`Toggle ${t.title}`}
              checked={t.done}
              onChange={() => onToggle(t.id)}
            />
            <span className={`flex-1 ${t.done ? "text-neutral-400 line-through" : ""}`}>{t.title}</span>
            <button
              className={btn}
              aria-label={`Delete ${t.title}`}
              onClick={() => onDelete(t.id)}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Footer({
  left,
  onRemoveComplete,
  shown,
  total
}: {
  left: number;
  onRemoveComplete: () => void;
  shown: number;
  total: number
}) {

  return (
    <footer className="flex items-center gap-3 text-sm text-neutral-600">
      <span>{left} left</span>
      <span>
        {shown} of {total} shown
      </span>
      <button className={btn} onClick={onRemoveComplete}>
        Clear completed
      </button>
      <span className="ml-auto">
        <RenderCount />
      </span>
    </footer>
  );
}

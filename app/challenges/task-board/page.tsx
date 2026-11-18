import { TaskBoard } from "./task-board";

export const metadata = { title: "Challenge: Task Board" };

export default function Page() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-xl font-semibold">Task Board</h1>
      <p className="mb-4 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/task-board/</code>. The ⟳ badge counts
        committed renders per row.
      </p>
      <TaskBoard />
    </main>
  );
}

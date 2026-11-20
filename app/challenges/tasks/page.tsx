import { Tasks } from "./tasks";

export const metadata = { title: "Challenge: Tasks" };

export default function Page() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="mb-1 text-xl font-semibold">Tasks</h1>
      <p className="mb-4 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/tasks/</code>. The ⟳ badges count renders.
      </p>
      <Tasks />
    </main>
  );
}

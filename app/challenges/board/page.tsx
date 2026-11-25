import { BoardEditor } from "./board";

export const metadata = { title: "Challenge: Board" };

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="mb-1 text-xl font-semibold">Board</h1>
      <p className="mb-4 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/board/</code>.
      </p>
      <BoardEditor />
    </main>
  );
}

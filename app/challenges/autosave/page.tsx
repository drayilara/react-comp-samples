import { NoteEditor } from "./note-editor";

export const metadata = { title: "Challenge: Autosave" };

export default function Page() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="mb-1 text-xl font-semibold">Note</h1>
      <p className="mb-4 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/autosave/</code>.
      </p>
      <NoteEditor />
    </main>
  );
}

import { Usage } from "./usage";

export const metadata = { title: "Challenge: Debounced search" };

export default function Page() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-1 text-xl font-semibold">Debounced search</h1>
      <p className="mb-4 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/debounce/</code>.
      </p>
      <Usage />
    </main>
  );
}

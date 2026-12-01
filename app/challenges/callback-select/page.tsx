import { Demo } from "./demo";

export const metadata = { title: "Challenge: Second useCallback" };

export default function Page() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-1 text-xl font-semibold">Second useCallback</h1>
      <p className="mb-4 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/callback-select/</code>.
      </p>
      <Demo />
    </main>
  );
}

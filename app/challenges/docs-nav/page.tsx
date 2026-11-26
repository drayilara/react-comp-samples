import { DocsNav } from "./docs-nav";

export const metadata = { title: "Challenge: Docs navigation" };

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="mb-1 text-xl font-semibold">Docs navigation</h1>
      <p className="mb-6 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/docs-nav/</code>.
      </p>
      <DocsNav />
    </main>
  );
}

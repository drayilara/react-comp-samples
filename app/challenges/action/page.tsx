import { Usage } from "./usage";

export const metadata = { title: "Challenge: Action (link or button)" };

export default function Page() {
  return (
    <main id="top" className="mx-auto max-w-2xl p-6">
      <h1 className="mb-1 text-xl font-semibold">Action</h1>
      <p className="mb-4 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/action/</code>.
      </p>
      <Usage />
    </main>
  );
}

import { Timer } from "./timer";

export const metadata = { title: "Challenge: Timer" };

export default function Page() {
  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-1 text-xl font-semibold">Timer</h1>
      <p className="mb-4 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/timer/</code>.
      </p>
      <Timer />
    </main>
  );
}

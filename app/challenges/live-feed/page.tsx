import { LiveFeed } from "./live-feed";

export const metadata = { title: "Challenge: Live Feed" };

export default function Page() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="mb-1 text-xl font-semibold">Live feed</h1>
      <p className="mb-4 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/live-feed/</code>.
      </p>
      <LiveFeed />
    </main>
  );
}

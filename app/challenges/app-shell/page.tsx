import { ReportsPage } from "./app-shell";

export const metadata = { title: "Challenge: App Shell" };

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <p className="mb-4 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/app-shell/</code>. The ⟳ badges count renders.
      </p>
      <ReportsPage />
    </main>
  );
}

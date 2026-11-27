import { UserViewer } from "./user-card";

export const metadata = { title: "Challenge: User card" };

export default function Page() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-1 text-xl font-semibold">User card</h1>
      <p className="mb-4 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/user-card/</code>.
      </p>
      <UserViewer />
    </main>
  );
}

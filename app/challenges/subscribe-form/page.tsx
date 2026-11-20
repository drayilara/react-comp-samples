import { SubscribeForm } from "./subscribe-form";

export const metadata = { title: "Challenge: Subscribe Form" };

export default function Page() {
  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-1 text-xl font-semibold">Subscribe</h1>
      <p className="mb-4 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/subscribe-form/</code>.
      </p>
      <SubscribeForm />
    </main>
  );
}

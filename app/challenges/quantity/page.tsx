import { QuantityPicker } from "./quantity";

export const metadata = { title: "Challenge: Quantity picker" };

export default function Page() {
  return (
    <main className="mx-auto max-w-2xl space-y-8 p-6">
      <div>
        <h1 className="mb-1 text-xl font-semibold">Quantity picker</h1>
        <p className="text-sm text-neutral-500">
          Spec: <code>README.md</code> in <code>app/challenges/quantity/</code>.
        </p>
      </div>
      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-neutral-500">A. Starts at 0</h2>
        <QuantityPicker />
      </section>
      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-neutral-500">B. Starts at 9 (close to the max)</h2>
        <QuantityPicker initial={9} />
      </section>
    </main>
  );
}

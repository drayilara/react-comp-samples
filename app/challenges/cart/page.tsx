import { Cart } from "./cart";

export const metadata = { title: "Challenge: Cart" };

export default function Page() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-xl font-semibold">Cart</h1>
      <p className="mb-4 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/cart/</code>. The ⟳ badge counts how
        many times <code>Cart</code> has committed a render.
      </p>
      <Cart />
    </main>
  );
}

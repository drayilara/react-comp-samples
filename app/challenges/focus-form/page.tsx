import { ContactForm } from "./contact-form";

export const metadata = { title: "Challenge: Focus the first error" };

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="mb-1 text-xl font-semibold">Focus the first error</h1>
      <p className="mb-6 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/focus-form/</code>.
      </p>
      <div className="grid gap-8 sm:grid-cols-2">
        <section>
          <h2 className="mb-2 text-sm font-semibold text-neutral-500">Form A</h2>
          <ContactForm />
        </section>
        <section>
          <h2 className="mb-2 text-sm font-semibold text-neutral-500">Form B</h2>
          <ContactForm />
        </section>
      </div>
    </main>
  );
}

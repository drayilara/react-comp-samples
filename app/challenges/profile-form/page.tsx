import { ProfileForm } from "./profile-form";

export const metadata = { title: "Challenge: Profile Form" };

export default function Page() {
  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-1 text-xl font-semibold">Profile</h1>
      <p className="mb-4 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/profile-form/</code>.
      </p>
      <ProfileForm />
    </main>
  );
}

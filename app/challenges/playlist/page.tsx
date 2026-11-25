import { PlaylistEditor } from "./playlist";

export const metadata = { title: "Challenge: Playlist editor" };

export default function Page() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-1 text-xl font-semibold">Playlist editor</h1>
      <p className="mb-4 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/playlist/</code>.
      </p>
      <PlaylistEditor />
    </main>
  );
}

import { AudioPlayer } from "./audio-player";

export const metadata = { title: "Challenge: Audio player" };

export default function Page() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-1 text-xl font-semibold">Audio player</h1>
      <p className="mb-4 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/audio-player/</code>.
      </p>
      <AudioPlayer />
    </main>
  );
}

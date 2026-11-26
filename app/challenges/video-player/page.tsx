import { VideoPlayer } from "./video-player";

export const metadata = { title: "Challenge: Video player" };

export default function Page() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-1 text-xl font-semibold">Video player</h1>
      <p className="mb-4 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/video-player/</code>.
      </p>
      <VideoPlayer />
    </main>
  );
}

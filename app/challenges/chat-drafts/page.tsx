import { Chat } from "./chat";

export const metadata = { title: "Challenge: Chat Drafts" };

export default function Page() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-1 text-xl font-semibold">Chat</h1>
      <p className="mb-4 text-sm text-neutral-500">
        Spec: <code>README.md</code> in <code>app/challenges/chat-drafts/</code>.
      </p>
      <Chat />
    </main>
  );
}

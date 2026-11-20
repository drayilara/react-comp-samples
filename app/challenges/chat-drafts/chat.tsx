"use client";

// Spec: README.md (same folder). Edit this file only.

import { useState } from "react";

type Conversation = { id: number; name: string; messages: string[], draft: string };

const INITIAL: Conversation[] = [
  { id: 1, name: "Ava", messages: ["Are we still on for Friday?"], draft: "" },
  { id: 2, name: "Ben", messages: ["Sent you the invoice."], draft: "" },
  { id: 3, name: "Cleo", messages: [], draft: "" },
];

const btn =
  "rounded border border-neutral-300 px-3 py-1.5 hover:bg-neutral-100 disabled:opacity-40";

export function Chat() {
  const [conversations, setConversations] = useState(INITIAL);
  const [activeId, setActiveId] = useState(1);


  function send(text: string) {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId ? { ...c, messages: [...c.messages, text,], draft: "" } : c,
      ),
    );
  }

  function updateDraft(id: number, event: React.ChangeEvent<HTMLInputElement>) {
      const text = event.target.value;
      setConversations((prev: any) => {
      return prev.map((item: Conversation) => item.id === id ? {...item, draft: text}: item)
    })
  }

  const active = conversations.find((c) => c.id === activeId)!;

  return (
    <div className="grid gap-4 sm:grid-cols-[10rem_1fr]">
      <ul className="space-y-1">
        {conversations.map((c) => (
          <li key={c.id}>
            <button
              className={`${btn} w-full text-left ${c.id === activeId ? "bg-neutral-100 font-semibold" : ""}`}
              onClick={() => setActiveId(c.id)}
            >
              {c.name}
            </button>
          </li>
        ))}
      </ul>

      <section>
        <h2 className="mb-2 font-semibold">{active.name}</h2>
        <ul aria-label="Messages" className="mb-3 min-h-16 space-y-1 text-sm">
          {active.messages.map((m, i) => (
            <li key={i} className="rounded bg-neutral-100 px-2 py-1">
              {m}
            </li>
          ))}
        </ul>
        <Composer active={active} onSend={send} updateDraft={updateDraft} />
      </section>
    </div>
  );
}

function Composer({ onSend, active, updateDraft }: any) {
  // this is currently shared between conversations
  // const [text, setText] = useState("");

  // keying composer does not solve the problem
  // if i key by conversation, conv change > key change > Composer instance destroyed > mount > text = "" every time
  // that means that whenver i switch conversation, my draft essentially is empty or cleared

  // an easy solution is that drafts are part of conversation, put it in conversation state instead

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!active.draft.trim()) return; // this handles "dont send empty"
    onSend(active.trim());
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        aria-label="Message"
        value={active.draft}
        onChange={(e) => updateDraft(active.id, e)}
        placeholder="Write a message"
        className="flex-1 rounded border border-neutral-300 px-2 py-1"
      />
      <button type="submit" className={btn}>
        Send
      </button>
    </form>
  );
}

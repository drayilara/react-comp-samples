"use client";

// Spec: README.md (same folder). Edit this file only.

import { useEffect, useState } from "react";
import { connect } from "./connection";
import { ConnectionBadge } from "./connection-badge";

const ROOMS = ["general", "random", "help"];

const btn =
  "rounded border border-neutral-300 px-2 py-1 text-sm hover:bg-neutral-100 aria-pressed:bg-neutral-200 aria-pressed:font-semibold";

export function LiveFeed() {
  const [roomId, setRoomId] = useState("general");
  const [visible, setVisible] = useState(true);


  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        {ROOMS.map((r) => (
          <button key={r} className={btn} aria-pressed={roomId === r} onClick={() => {
            setRoomId(r);
          }}>
            {r}
          </button>
        ))}
        <button className={`${btn} ml-auto`} onClick={() => {
           setVisible((v) => !v)
        }}>
          {visible ? "Hide feed" : "Show feed"}
        </button>
      </div>
      <ConnectionBadge />
      {visible && <Room key={roomId} roomId={roomId} />}
    </div>
  );
}

function Room({ roomId }: { roomId: string }) {

  const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    // we need a cleanup.
    // - LiveFeed re-renders when i change rooms, pass down roomId, Room consumes, sees roomId changed
    // attempts to cleanup, but no clean up exist, by giving it a cleanup, here is what happens to room
    // My parent rerender, so I have to do the same, oh roomId has changed 
    // Object.is(oldId, newId) => change
    // update: cleanup 👇🏿 > render Room(state, props, context) => JSX > Setup effect with the new room, basically connects you to new room.
    // notive this pattern we call connect, it returns disconnect and that disconnect is what we are returning from the effect.
    return connect(roomId, (message) => setMessages(prev => [...prev, message]));
  }, [roomId]);

  return (
    <ul aria-label="Messages" className="min-h-24 space-y-1 text-sm">
      {messages.map((m, i) => (
        <li key={i} className="rounded bg-neutral-100 px-2 py-1">
          {m}
        </li>
      ))}
    </ul>
  );
}

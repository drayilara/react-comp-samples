"use client";

import { useEffect, useState } from "react";
import { Dropdown } from "./dropdown";

// PROVIDED, do not edit: counts the listeners on `document` that are added and not yet removed
// (only interaction events), so you can SEE whether your cleanup works.
declare global {
  interface Document {
    __liveListeners?: Set<string>;
  }
}

const TRACKED = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "click", "touchstart", "touchend"];
const ids = new WeakMap<object, number>();
let nextId = 1;

function keyOf(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions | EventListenerOptions): string {
  let id = ids.get(listener);
  if (id === undefined) {
    id = nextId++;
    ids.set(listener, id);
  }
  const capture = typeof options === "boolean" ? options : (options?.capture ?? false);
  return `${type}|${id}|${capture}`;
}

function trackListeners(): Set<string> {
  if (document.__liveListeners) return document.__liveListeners;
  const live = new Set<string>();
  const realAdd = document.addEventListener.bind(document);
  const realRemove = document.removeEventListener.bind(document);
  Object.defineProperty(document, "addEventListener", {
    configurable: true,
    writable: true,
    value: (type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions) => {
      if (!listener) return;
      if (TRACKED.includes(type)) live.add(keyOf(type, listener, options));
      realAdd(type, listener, options);
    },
  });
  Object.defineProperty(document, "removeEventListener", {
    configurable: true,
    writable: true,
    value: (type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions) => {
      if (!listener) return;
      live.delete(keyOf(type, listener, options));
      realRemove(type, listener, options);
    },
  });
  document.__liveListeners = live;
  return live;
}

function LiveListeners() {
  const [count, setCount] = useState<number>(0);
  useEffect(() => {
    const live = trackListeners();
    let stopped = false;
    function poll() {
      if (stopped) return;
      setCount(live.size);
      setTimeout(poll, 200);
    }
    poll();
    return () => {
      stopped = true;
    };
  }, []);
  return <p className="text-sm text-neutral-500">Document listeners: <strong>{count}</strong></p>;
}

export function Demo() {
  return (
    <div className="space-y-6">
      <LiveListeners />
      <div className="flex gap-3">
        <Dropdown label="Account" items={["Profile", "Settings", "Sign out"]} />
        <Dropdown label="Help" items={["Docs", "Contact support"]} />
      </div>
      <p className="text-sm text-neutral-500">Click here, or anywhere else on the page, to test &quot;outside&quot;.</p>
    </div>
  );
}

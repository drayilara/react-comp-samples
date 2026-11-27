"use client";

import { useEffect, useState } from "react";
import { Dialog } from "./dialog";

// PROVIDED, do not edit: shows the listeners on `document` that are added and not yet removed
// (interaction events only) and the current body overflow, so you can SEE whether your cleanup works.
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

function Badges() {
  const [count, setCount] = useState<number>(0);
  const [overflow, setOverflow] = useState<string>("");
  useEffect(() => {
    const live = trackListeners();
    let stopped = false;
    function poll() {
      if (stopped) return;
      setCount(live.size);
      setOverflow(document.body.style.overflow);
      setTimeout(poll, 200);
    }
    poll();
    return () => {
      stopped = true;
    };
  }, []);
  return (
    <div className="sticky top-0 z-10 space-y-1 bg-white py-2 text-sm text-neutral-500">
      <p>Document listeners: <strong>{count}</strong></p>
      <p>Body overflow: <strong>{overflow || "(empty)"}</strong></p>
    </div>
  );
}

export function Demo() {
  const [open, setOpen] = useState<boolean>(false);

  // The page starts with overflow "scroll", so the dialog has a real value to put back.
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "scroll";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <div>
      <Badges />
      <button
        type="button"
        className="rounded border border-neutral-300 px-3 py-1.5 text-sm"
        onClick={() => setOpen(true)}
      >
        Open settings
      </button>
      <div className="mt-6 h-[200vh] rounded bg-gradient-to-b from-neutral-100 to-neutral-300 p-4 text-sm text-neutral-600">
        Scroll this page. It should not move while the dialog is open.
      </div>
      <Dialog open={open} onClose={() => setOpen(false)} title="Settings">
        <p className="mb-3 text-sm text-neutral-600">Clicking in here keeps the dialog open.</p>
        <button type="button" className="rounded border border-neutral-300 px-3 py-1.5 text-sm">
          Save
        </button>
      </Dialog>
    </div>
  );
}

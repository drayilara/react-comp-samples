"use client";

import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { UserViewer } from "./user-query";

// PROVIDED, do not edit.
// 1. This page has its own QueryClient, so every visit starts with an empty cache.
// 2. The badge counts the requests this challenge's API receives, so you can SEE the cache working.
declare global {
  interface Window {
    __userQueryCounter?: { requests: number };
  }
}

function trackRequests(): { requests: number } {
  if (window.__userQueryCounter) return window.__userQueryCounter;
  const counter = { requests: 0 };
  const realFetch = window.fetch.bind(window);
  Object.defineProperty(window, "fetch", {
    configurable: true,
    writable: true,
    value: (...args: Parameters<typeof fetch>) => {
      const input = args[0];
      const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
      if (url.includes("/challenges/user-query/api/")) counter.requests += 1;
      return realFetch(...args);
    },
  });
  window.__userQueryCounter = counter;
  return counter;
}

function RequestsBadge() {
  const [count, setCount] = useState<number>(0);
  useEffect(() => {
    const counter = trackRequests();
    let stopped = false;
    function poll() {
      if (stopped) return;
      setCount(counter.requests);
      setTimeout(poll, 200);
    }
    poll();
    return () => {
      stopped = true;
    };
  }, []);
  return <p className="mb-4 text-sm text-neutral-500">Requests sent: <strong>{count}</strong></p>;
}

export function Demo() {
  const [client] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={client}>
      <RequestsBadge />
      <UserViewer />
    </QueryClientProvider>
  );
}

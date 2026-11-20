// PROVIDED: do not edit. A fake live connection (stands in for a WebSocket).
// connect() opens a connection and returns a function that closes it.
// Each open connection delivers a message every second: "<room> #1", "<room> #2", ...

let open = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function connect(roomId: string, onMessage: (message: string) => void): () => void {
  let n = 0;
  let closed = false;
  open++;
  emit();
  const id = setInterval(() => onMessage(`${roomId} #${++n}`), 1000);
  return () => {
    if (closed) return;
    closed = true;
    clearInterval(id);
    open--;
    emit();
  };
}

export function subscribeToCount(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getOpenCount() {
  return open;
}

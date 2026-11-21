// PROVIDED: do not edit. A fake server that stores one note (stands in for an API).
// saveNote() takes 1.5 seconds to complete. "saves" counts how many times it was CALLED.

let serverText = "Meeting notes";
let saves = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export async function saveNote(text: string): Promise<void> {
  saves++;
  emit();
  await new Promise((resolve) => setTimeout(resolve, 1500));
  serverText = text;
  emit();
}

export const INITIAL_TEXT = "Meeting notes";

export function subscribeToServer(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getServerSnapshot() {
  return `${saves}|${serverText}`;
}

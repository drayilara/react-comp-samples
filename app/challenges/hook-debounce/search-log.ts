// PROVIDED, do not edit. Counts the "searches" the demo sends.
export const searchLog: { count: number; last: string } = { count: 0, last: "" };

export function logSearch(term: string): void {
  searchLog.count += 1;
  searchLog.last = term;
}

export function resetSearchLog(): void {
  searchLog.count = 0;
  searchLog.last = "";
}

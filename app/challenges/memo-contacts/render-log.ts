// PROVIDED, do not edit. Counts how many times each row has re-rendered.
export const renderCounts: Record<string, number> = {};

export function logRender(name: string): void {
  renderCounts[name] = (renderCounts[name] ?? 0) + 1;
}

export function resetRenderCounts(): void {
  for (const key of Object.keys(renderCounts)) delete renderCounts[key];
}

export function totalRenders(): number {
  return Object.values(renderCounts).reduce((sum, n) => sum + n, 0);
}

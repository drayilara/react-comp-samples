// PROVIDED, do not edit. The demo samples the tooltip after every commit.
export const frameLog: { samples: number; wrong: number } = { samples: 0, wrong: 0 };

export function logFrame(correct: boolean): void {
  frameLog.samples += 1;
  if (!correct) frameLog.wrong += 1;
}

export function resetFrameLog(): void {
  frameLog.samples = 0;
  frameLog.wrong = 0;
}

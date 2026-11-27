# Challenge: Stopwatch

A stopwatch that starts on its own and can be paused. One idea: **an effect that starts something must also stop it.**

Open `/challenges/stopwatch`. Edit only `stopwatch.tsx`. The badge above it (`Active intervals`) is provided so you can *see* whether your cleanup works.

## Check these

| # | Do this | You should see |
|---|---------|----------------|
| 1 | Load the page, wait 3 seconds | `0:03`, one second per second (not faster), badge shows **1** |
| 2 | Click **Pause** | The time freezes and the badge shows **0** |
| 3 | Click **Resume** | It continues from where it stopped, one second per second, badge **1** |
| 4 | Click **Hide** while it runs | The badge shows **0** |
| 5 | Click **Show** | A fresh stopwatch at `0:00`, running, badge **1** |

## Rules

| # | Rule |
|---|------|
| 1 | One `useEffect`, with the honest dependency array `[running]` |
| 2 | The timer id is a local `const` inside the effect, no `useRef` |
| 3 | Update with the updater form: `setElapsed((s) => ...)` |
| 4 | One line `// why: ...` above the effect saying why it returns a cleanup |
| 5 | No `any`, no `as` casts |

## Provided

`format()`, both state variables, the Pause/Resume button and `demo.tsx` (the badge and Hide/Show). You write the effect and nothing else.

## Done when

All five rows behave as above, the badge never shows more than **1**, and `npx tsc --noEmit` is clean on your file.

# Challenge: Timer

**Concept:** `useEffect` with cleanup, and updating state from a timer
**Time:** 10 min · no AI

Run `npm run dev`, open `/challenges/timer`, and edit **`timer.tsx` only**.

## Build this

A timer that counts up in seconds.

1. It shows `0s` and starts **stopped**.
2. The first button is a toggle. **Start** begins counting `1s`, `2s`, `3s`… (one per second) and its label becomes **Stop**. Click it to pause. Click again to resume **from where it stopped**.
3. **Reset** stops the timer and goes back to `0s`. The first button then says **Start** again.
4. Never leave a timer running in the background: not while stopped, not after Reset, not after leaving the page. (Dev mode runs effects twice on purpose to check this.)

That's the whole spec. No laps, no formatting, nothing else.

## Example

| Action | Shows |
|---|---|
| Start, wait 3 s | `3s` |
| Stop, wait 2 s | `3s` |
| Start, wait 2 s | `5s` |
| Reset | `0s` |

<details>
<summary>Hint (open only if you're stuck)</summary>

Keep two pieces of state: the seconds, and whether it's running.
The interval belongs in a `useEffect` that depends on "running". If not running, do nothing.
Otherwise start the interval, and **return a function that clears it**.
Inside the interval, update with `setSeconds(s => s + 1)`.

</details>

## Say these out loud

1. What does the function you return from the effect do, and when does React call it?
2. Why `setSeconds(s => s + 1)` and not `setSeconds(seconds + 1)`?

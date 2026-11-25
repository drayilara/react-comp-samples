# Challenge: Quantity picker (snapshots and updaters)

The picker already renders and compiles. Three of its behaviours are wrong. Fix them.
Edit `quantity.tsx` only.

## Behaviour

| Button | Should do |
|--------|-----------|
| `−` | Subtract 1, never below 0 |
| `+` | Add 1, never above `max` (10) |
| `+3` | Add 3 per click by calling `increment()` three times, stopping at `max` |
| `Add 1 in 2s` | Adds 1 two seconds after the click. Clicking it three times quickly adds 3 in total |

## Check each row (open `/challenges/quantity`)

| # | Where | Do this | Expected |
|---|-------|---------|----------|
| 1 | Picker A | Click `+` twice, `−` three times | Ends at 0, never negative |
| 2 | Picker A | Click `+3` once | Quantity goes from 0 to 3 |
| 3 | Picker A | Click `Add 1 in 2s` three times fast, then wait | Nothing happens at first, then it ends at 3 more than before |
| 4 | Picker B | Click `+3` once | Goes from 9 to 10, not 12 |
| 5 | Picker B | Click `Add 1 in 2s` three times fast, then wait | Ends at 10, not 12 |
| 6 | Terminal | `npx tsc --noEmit` | No errors under `app/challenges/quantity/` |

## Rules

| # | Rule |
|---|------|
| 1 | Keep one `useState`. No `useRef`, no `useEffect`, no extra state |
| 2 | `increment` and `decrement` stay the only places that change the quantity. `+3` must still call `increment()` three times |
| 3 | No `any`, no `as` |
| 4 | One comment above `increment` that starts with `// why:` and says why you pass a function to the setter, on the same line |

## Done when

| Condition |
|-----------|
| Rows 1 to 5 behave as expected |
| `npx tsc --noEmit` is clean for this folder |
| ESLint reports nothing for `quantity.tsx` |

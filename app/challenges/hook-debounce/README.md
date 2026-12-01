# useDebounce

Implement a reusable hook that delays a fast-changing value. Edit `use-debounce.ts` only.
Run it at `/challenges/hook-debounce`. The demo search box uses your hook and counts the searches it sends.

## Description

```ts
const debounced = useDebounce(value, delay);
```

Returns `value`, but only after it has **stopped changing** for `delay` milliseconds.

## Requirements

| Requirement |
|-------------|
| The first render returns `value` immediately (no waiting) |
| After `value` changes, the returned value updates only once `delay` ms pass with no further change |
| Each new change restarts the wait, so in a burst only the last value gets through |
| Unmounting cancels any pending update (no timer left running) |
| Changing `delay` is respected |
| Generic: `useDebounce<T>(value: T, delay: number): T` |

## Check it (press **Reset** first)

| # | You do | You should see |
|---|--------|----------------|
| 1 | Open the page | Empty box, `Searching for: —`, `Searches sent: 0` |
| 2 | Type `react` quickly (keys under 0.4 s apart) | `Searching for: —` while typing. About 0.4 s after the last key it shows `react`. **Searches sent: 1** (right now it sends one per keystroke) |
| 3 | Type `r`, wait a second, then type `e` | Two searches: `r`, then `re` |

## Rules

| Rule |
|------|
| The effect cleans up its own timer |
| Honest dependency array: everything the effect reads is listed |
| No `useRef` / `useCallback` / `useMemo` (you don't need them) |
| One-line `// why:` above the effect: why the cleanup matters |
| No `any` / `as` |

## Provided (don't edit)

| File | What |
|------|------|
| `search-box.tsx` | The demo search box that calls `useDebounce(query, 400)` |
| `search-log.ts` | The counter the demo writes to |
| `demo.tsx`, `page.tsx` | The counter, **Reset**, and the page |

## Done when

All 3 rows behave as above, rules are met, `tsc` and `eslint` are clean.

# First memo

Make typing in the box stop re-rendering the rows. Edit `leaderboard.tsx` only.
Run it at `/challenges/memo-list`. The **Row renders** line counts how often each row re-renders.

## Check it (press **Reset counts** first)

| # | You do | You should see |
|---|--------|----------------|
| 1 | Open the page | Three rows: `Ada — 12 pts`, `Grace — 9 pts`, `Alan — 7 pts` |
| 2 | Press **Reset counts**, then type several letters in the box | **No count moves.** (Right now they climb on every keystroke) |
| 3 | Press **Reset counts**, type `Zed`, click **Add** | `Zed — 0 pts` appears, box clears. Only `Zed` has a count (it may read 2 in dev, StrictMode mounts twice). Ada, Grace and Alan stay empty |

## Rules

| Rule |
|------|
| `Row` is wrapped in `memo`, with no second argument (no custom comparison) |
| Find and fix whatever else stops `memo` from skipping. It is something about how `Row` is called |
| Keep the provided `useEffect` that calls `logRender`, and the visible text of each row |
| No `useMemo` / `useCallback` / `useRef` (those are the next lessons) |
| One-line `// why:` above `Row`: what must be true of its props for `memo` to skip |
| No `any` / `as` |

## Provided (don't edit)

| File | What |
|------|------|
| `render-log.ts` | The counter the `Row` effect writes to |
| `demo.tsx`, `page.tsx` | The counts line, the **Reset counts** button, and the page |

## Done when

All 3 rows behave as above, rules are met, `tsc` and `eslint` are clean.

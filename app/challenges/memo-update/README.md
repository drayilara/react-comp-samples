# Memo and updates

`Row` is already memoized. Awarding a point still re-renders every row. Fix it in `scoreboard.tsx`; the only code you should need to change is `award`.
Run it at `/challenges/memo-update`. The **Row renders** line counts re-renders per row.

## Check it (press **Reset counts** first)

| # | You do | You should see |
|---|--------|----------------|
| 1 | Open the page | `Ada — 12 pts`, `Grace — 9 pts`, `Alan — 7 pts`, `Total: 28` |
| 2 | Press **Reset counts**, change the dropdown to Grace | **No count moves** |
| 3 | Click **Award +1** | `Grace — 10 pts`, `Total: 29`. **Only Grace** has a count (1). Ada and Alan stay empty. (Right now all three move) |
| 4 | Reset counts, pick Ada, click **Award +1** twice | `Ada — 14 pts`, `Total: 31`. Only Ada's count moves |

## Rules

| Rule |
|------|
| Do not touch `Row`: it stays `memo(...)` with no comparison function |
| Players you did not award must be the **same objects** as before the update |
| Update state immutably: never change a player object in place |
| No `useMemo` / `useCallback` / `useRef` |
| One-line `// why:` above your update: why unchanged players are returned as-is |
| No `any` / `as` |

## Provided (don't edit)

| File | What |
|------|------|
| `render-log.ts` | The counter the `Row` effect writes to |
| `demo.tsx`, `page.tsx` | The counts line, the **Reset counts** button, and the page |

## Done when

All 4 rows behave as above, rules are met, `tsc` and `eslint` are clean.

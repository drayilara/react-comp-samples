# Memo and children

`Panel` is wrapped in `memo`, yet it re-renders on every **Refresh**. Make it skip. Edit `dashboard.tsx` only.
Run it at `/challenges/memo-children`. The **Row renders** line counts re-renders per component (`Panel`, `Stat`).

## Check it (press **Reset counts** first)

| # | You do | You should see |
|---|--------|----------------|
| 1 | Open the page | A **Revenue** panel with `This month: 1200`, and `Refreshed 0 times` |
| 2 | Press **Reset counts**, click **Refresh** three times | `Refreshed 3 times`, and **no count moves** (right now `Panel` and `Stat` climb) |
| 3 | Click **Switch metric** | **Costs** panel with `This month: 800`. `Panel` and `Stat` each at 1 |
| 4 | Reset counts, click **Refresh**, then **Switch metric** | Back to **Revenue** / `1200`. `Panel` and `Stat` at 1 (only the switch rendered them) |

## Rules

| Rule |
|------|
| `Panel` stays wrapped in `memo`, with no comparison function |
| The `refreshes` and `metric` state stays in `Dashboard` (don't move it into a new component) |
| Keep the provided `logRender` effects, and the visible text |
| No `useMemo` / `useCallback` / `useRef` |
| One-line `// why:` above `Panel`: why `memo` was not skipping before |
| No `any` / `as` |

## Provided (don't edit)

| File | What |
|------|------|
| `render-log.ts` | The counter the effects write to |
| `demo.tsx`, `page.tsx` | The counts line, the **Reset counts** button, and the page |

## Done when

All 4 rows behave as above, rules are met, `tsc` and `eslint` are clean.

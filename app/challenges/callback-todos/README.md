# First useCallback

`Row` is memoized, yet every row re-renders on every **Refresh** and on every tick. Make ticking one todo re-render only that row. Edit `todo-app.tsx` only; the code to change is `toggle`.
Run it at `/challenges/callback-todos`. The **Row renders** line counts re-renders per row.

## Check it (press **Reset counts** first)

| # | You do | You should see |
|---|--------|----------------|
| 1 | Open the page | Four todos, `Review PR` ticked, `3 left` |
| 2 | Click **Refresh** three times | `Refreshed 3 times`, and **no row count moves** (right now all four climb) |
| 3 | Reset counts, tick **Write tests** | It's checked, `2 left`, and **only** `Write tests` has a count (1) |
| 4 | Reset counts, tick **Ship it** | **Both** it and `Write tests` stay ticked, `1 left`, only `Ship it` has a count (1) |
| 5 | Untick **Review PR** | Unticked, `2 left`. The others stay as they were |

## Rules

| Rule |
|------|
| Do not touch `Row` (it stays `memo(...)`) |
| `toggle` is wrapped in `useCallback` with an **empty** dependency array: one identity for every render |
| It must not read `todos` from the closure |
| Todos you did not toggle keep the exact same object |
| `refreshes` state stays in `TodoApp` |
| No `useMemo` / `useRef` |
| One-line `// why:` above `toggle`: why the dependency array can be empty |
| No `any` / `as` |

## Provided (don't edit)

| File | What |
|------|------|
| `render-log.ts` | The counter the `Row` effect writes to |
| `demo.tsx`, `page.tsx` | The counts line, the **Reset counts** button, and the page |

## Done when

All 5 rows behave as above, rules are met, `tsc` and `eslint` are clean.

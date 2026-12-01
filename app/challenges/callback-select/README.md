# Second useCallback

Each row is `memo`'d, but every **Refresh** and every selection re-renders all five. Make `select` stable, and keep it correct when the mode changes. Edit `select-list.tsx` only; the code to change is `select`.
Run it at `/challenges/callback-select`. The **Row renders** line counts re-renders per row.

## How selection works

| Mode | Clicking an item |
|------|------------------|
| `multi` | toggles it on or off, keeping the others |
| `single` | replaces the whole selection with just that item |

## Check it (press **Reset counts** before each step)

| # | You do | You should see |
|---|--------|----------------|
| 1 | Open the page | Five items, `0 selected`, `Mode: multi` |
| 2 | Click **Refresh** three times | `Refreshed 3 times`, **no row count moves** |
| 3 | Tick **Keyboard**, reset counts, tick **Mouse** | Both selected, `2 selected`, **only `Mouse`** has a count |
| 4 | Click **Mode** (now single), reset counts, tick **Webcam** | Only `Webcam` is selected, `1 selected`. Exactly `Keyboard`, `Mouse` and `Webcam` have counts (those are the rows whose state changed) |
| 5 | Click **Mode** (back to multi), reset counts, tick **Headset** | `Webcam` and `Headset` selected, `2 selected`, only `Headset` has a count |

## Rules

| Rule |
|------|
| Do not touch `Row` (it stays `memo(...)`) |
| `select` is wrapped in `useCallback` with the dependency array exactly `[mode]` |
| `select` must not read `selectedIds` from the closure (use the updater form) |
| `mode` and `refreshes` state stay in `SelectList` |
| No `useMemo` / `useRef` |
| One-line `// why:` above `select`: why the deps are `[mode]` and not `[]` |
| No `any` / `as` |

## Provided (don't edit)

| File | What |
|------|------|
| `render-log.ts` | The counter the `Row` effect writes to |
| `demo.tsx`, `page.tsx` | The counts line, the **Reset counts** button, and the page |

## Done when

All 5 rows behave as above, rules are met, `tsc` and `eslint` are clean.

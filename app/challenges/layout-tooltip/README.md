# First useLayoutEffect

The tooltip should sit 8px above the **Anchor** button, centred on it. Right now it is stuck in the top-left corner. Position it in `tooltip.tsx` (the only file you edit).
Run it at `/challenges/layout-tooltip`.

The page counts **Wrong positions seen**: after every commit it samples where the tooltip is at the moment passive effects run (that is, after every layout effect). A position that isn't there yet at that moment counts as wrong.

## Check it (press **Reset** first)

| # | You do | You should see |
|---|--------|----------------|
| 1 | Click **Show tooltip** | `Short tip` directly above **Anchor**, 8px gap, centred. **Wrong positions seen: 0** |
| 2 | Click **Reset**, then **Change text** | A longer message. It still sits 8px above and is still centred. Wrong stays **0** |
| 3 | Click **Reset**, **Hide tooltip**, **Show tooltip**, **Change text** | Positioned correctly each time. Wrong stays **0** |

## Rules

| Rule |
|------|
| Position it inside a `useLayoutEffect`, by writing `style.top` and `style.left` on the tooltip element through its ref |
| No state: no `useState`, no `setState` (the position goes straight onto the element) |
| No `useEffect` anywhere in the file |
| Honest dependency array. The tooltip's size depends on its text |
| One-line `// why:` above the effect: why it can't be a `useEffect` |
| No `any` / `as` |

## Provided (don't edit)

| File | What |
|------|------|
| `demo.tsx` | The buttons, the **Anchor**, the probe, and the counter |
| `frame-log.ts` | The sample counter |
| `page.tsx` | The page |

## Done when

All 3 rows behave as above, rules are met, `tsc` and `eslint` are clean.

# Challenge: Dropdown

A dropdown that closes on **Escape** or on a **click outside**. One idea: **subscribe to the outside world only while you need it, and unsubscribe when you're done.**

Open `/challenges/dropdown`. Edit only `dropdown.tsx`. The badge (`Document listeners`) is provided so you can *see* whether your cleanup works.

## Check these

| # | Do this | You should see |
|---|---------|----------------|
| 1 | Click **Account** | The panel opens and the badge goes above 0 |
| 2 | Press Escape (any other key does nothing) | It closes and the badge returns to **0** |
| 3 | Open it, click anywhere outside | It closes and the badge returns to **0** |
| 4 | Open it, click an item inside the panel | It stays open |
| 5 | Open it, click **Account** again | It closes and stays closed (no flicker back open) |
| 6 | Open **Account**, then click **Help** | Account closes and Help opens |

## Rules

| # | Rule |
|---|------|
| 1 | One `useEffect`, listening on `document`, with the honest dependency array `[open]` |
| 2 | Decide "inside or outside" with a typed `useRef` and `.contains(...)`, no ids and no `querySelector` |
| 3 | No `any`, no `as`: narrow `e.target` with `instanceof Node` |
| 4 | One line `// why: ...` above the effect saying why the listeners and the cleanup exist |

## Provided

The `open` state, the trigger toggle, the panel markup, and `demo.tsx` (the badge and two dropdowns). You write the ref, attach it, and write the effect.

## Done when

All six rows behave as above. The badge shows the **same number every time it's open** (never growing) and **0** every time it's closed, even after opening and closing many times. `npx tsc --noEmit` is clean on your file.

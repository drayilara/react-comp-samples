# Challenge: Debounced search (a ref as a mutable box)

`SearchBox` should call `onSearch` once the user has stopped typing for `delay` ms.
It already tries to, but every keystroke fires a search. Fix it. Edit `search-box.tsx` only.

## Behaviour

| Action | Should do |
|--------|-----------|
| Type | The input shows the text. `onSearch(text)` fires **once**, `delay` ms after the **last** keystroke |
| Type again before the delay is up | The earlier pending search is cancelled |
| `Search now` | Fires `onSearch` immediately with the current text and cancels any pending one |

## Check each row (open `/challenges/debounce`)

| # | Do this | Expected |
|---|---------|----------|
| 1 | Type `react` quickly, then stop | `Searches fired: 1`, `“react”` |
| 2 | Type `a`, wait, type `b`, wait | Two searches: `“reacta”` style entries, one per pause |
| 3 | Type `abc`, then click `Search now` straight away | One search fires immediately |
| 4 | After row 3, wait one second | Still no second search |
| 5 | Terminal: `npx tsc --noEmit` | No errors under `app/challenges/debounce/` |

## Rules

| # | Rule |
|---|------|
| 1 | Keep one `useState` (the text). The timer id must **not** be state and not a plain variable. No `useEffect` |
| 2 | Only touch the ref inside event handlers, never while rendering |
| 3 | No `any`, no `as` |
| 4 | One comment above the ref that starts with `// why:` and says why it is a ref and not a variable or state, on the same line |

## Done when

| Condition |
|-----------|
| Rows 1 to 4 behave as expected |
| `npx tsc --noEmit` is clean for this folder |
| ESLint reports nothing for `search-box.tsx` |

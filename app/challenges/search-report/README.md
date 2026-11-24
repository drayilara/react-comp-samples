# Challenge: Search report (who owns the state?)

`search-report.tsx` is the layout from the last challenge, plus a search box that filters the report.
`Shell` already takes `children`, but the ⟳ badges show everything still re-renders.
Fix it **without** `memo`, `useMemo` or `useCallback`. `render-count.tsx` is provided; don't edit it.

Edit `search-report.tsx` only. Don't change the UI or text.

## Badge order (left to right on the page)

| Badge | Component |
|-------|-----------|
| 1st (top right) | `Shell` |
| 2nd | `Report` |
| 3rd | `Footer` |

## What should re-render

| Event | Shell | Report | Footer |
|-------|:-----:|:------:|:------:|
| Toggle the menu | yes | no | no |
| Type in the search box | no | **yes** (it reads the query) | no |

## Check each row (reload the page before the first one)

| # | Do this | Expected badges (Shell, Report, Footer) |
|---|---------|------------------------------------------|
| 1 | Load the page. | `1, 1, 1` |
| 2 | Click **Hide menu**. | `2, 1, 1` |
| 3 | Type `q`, then `1` (the box now says `q1`). | `2, 3, 1`. Only `Q1 revenue` is listed. |
| 4 | Click **Show menu**. | `3, 3, 1` |

## Rules

| # | Rule |
|---|------|
| 1 | No `memo`, `useMemo`, `useCallback`, and no Context |
| 2 | `ReportsPage` must hold no state |
| 3 | Above each piece of state you move, one comment that starts with `// composition:` or `// colocated:` and gives the reason on the same line |

## Done when

| Condition |
|---|
| Rows 1 to 4 show the expected badges |
| The page looks and behaves the same as before |
| ESLint reports nothing for `search-report.tsx` |

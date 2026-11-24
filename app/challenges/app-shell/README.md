# Challenge: App shell (composition and re-renders)

`app-shell.tsx` is a layout with a collapsible menu. The menu button works.
The ⟳ badges show that opening or closing the menu re-renders the whole report too.
Fix it **without** `memo`, `useMemo` or `useCallback`. `render-count.tsx` is provided; don't edit it.

Edit `app-shell.tsx` only. Don't change the UI or text.

## Badge order (left to right on the page)

| Badge | Component |
|-------|-----------|
| 1st (top right) | `Shell` |
| 2nd | `Report` |
| 3rd | `Footer` |

## Check each row (reload the page before the first one)

| # | Do this | Expected badges (Shell, Report, Footer) |
|---|---------|------------------------------------------|
| 1 | Load the page. | `1, 1, 1` |
| 2 | Click **Hide menu**. | `2, 1, 1`. The menu is gone and the button says `Show menu`. |
| 3 | Click **Show menu**. | `3, 1, 1`. The menu is back. |

## Rules

| # | Rule |
|---|------|
| 1 | No `memo`, `useMemo`, `useCallback` |
| 2 | The menu state stays in `Shell` (don't move it elsewhere) |
| 3 | One comment above your fix that starts with `// composition:` and gives the reason on the same line |

## Done when

| Condition |
|---|
| Rows 1, 2 and 3 show the expected badges |
| The page looks and behaves the same as before |
| ESLint reports nothing for `app-shell.tsx` |

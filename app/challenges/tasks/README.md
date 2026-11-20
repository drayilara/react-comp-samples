# Challenge: Tasks (who owns the state?)

`tasks.tsx` behaves correctly. The ⟳ badges show it is doing too much work to get there.
Fix the **ownership and wiring** of state without changing behaviour.

Edit `tasks.tsx` only. `render-count.tsx` is provided instrumentation. Don't change the UI or text.

## Watch the ⟳ badges (list and footer)

| # | Do this | Expected | Now |
|---|---------|----------|-----|
| 1 | Reload. Click the **done** filter once. | List ⟳ +1, footer ⟳ +1 | list +2 |
| 2 | Type `abc` in the add box (don't submit). | Both badges unchanged | both +3 |

## Behaviour that must keep working

- Filter buttons filter the list. The footer reads `X of Y shown` and `N left` correctly.
- Adding a task appends it and clears the box, even while a filter is on.
- Toggle, delete and **Clear completed** work.

## Rules

1. No `useEffect`.
2. No prop named `set…` (e.g. `setTasks`). Children get values and event callbacks only.
3. Above each state you move, a one-line comment: `// lifted: why` or `// colocated: why`.

## Done when

Rows 1 and 2 match **Expected**, and the rules hold.

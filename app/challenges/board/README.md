# Challenge: Board (immutable updates, three levels deep)

Same idea as the playlist, but deeper: board → column → card → tags.
The screen already looks right. **Undo and Reset are both broken.** Find out why, then fix the three
edit functions. Edit `board.tsx` only. `commit`, `undo` and `reset` are provided. Do not change them.

## Behaviour

| Control | Should do |
|---------|-----------|
| Checkbox on a card | Toggle that card's `done` |
| `+ urgent` | Add the tag `urgent` to that card (once) |
| `→` | Move the card to the end of the next column |
| Undo | Step back one change, as many times as you like |
| Reset | Back to the starting board |

## Check each row (open `/challenges/board`)

| # | Do this | Expected |
|---|---------|----------|
| 1 | Tick **Write README**, then Undo | It is unticked again |
| 2 | Click `+ urgent` on **Review PR**, then Undo | The tag disappears |
| 3 | Click `+ urgent` on **Fix login bug**, then Undo | Its original `bug` tag is still there and only `urgent` is gone |
| 4 | Click → on **Write README**, then Undo | It is back at the top of To do |
| 5 | Make three different changes, then click Undo three times | You are back at the starting board and Undo is disabled |
| 6 | Make a few changes, click Reset, change something again, click Reset | The starting board both times |
| 7 | Terminal: `npx tsc --noEmit` | No errors under `app/challenges/board/` |

## Rules

| # | Rule |
|---|------|
| 1 | Copy only the levels on the path to the change. Leave other columns and cards as they are. No `structuredClone`, `JSON.parse` or libraries like `immer` |
| 2 | Never edit `board`, a column, a card or a `tags` array in place |
| 3 | No `any`, no `as` |
| 4 | One comment above `addTag` that starts with `// why:` and says why `tags` needs a new array, on the same line |

You may add one small helper if you repeat yourself.

## Done when

| Condition |
|-----------|
| Rows 1 to 6 behave as expected |
| `npx tsc --noEmit` is clean for this folder |
| ESLint reports nothing for `board.tsx` |

# Challenge: Contacts (state design)

`contacts.tsx` works at first glance. Four bugs are hiding in how its state is designed.
Find them, fix the **design** (not the symptoms).

Edit `contacts.tsx` only. Don't change the UI or text.

## Reproduce

| # | Do this | Expected |
|---|---------|----------|
| 1 | Select **Ada**, rename her to `Ada L.`, Save. Then click her ☆/★. Then delete her. | Header always shows her current name and star. After delete, the editor closes. |
| 2 | Select **Ada**, then select **Alan**. | The input shows `Alan Turing`. Saving renames Alan, not Ada. |
| 3 | Delete a ★ contact, then ★ another one. | `★ N favorites` always matches the list. |
| 4 | Type `gra` in search, delete **Grace**, clear search. | Grace is gone everywhere. |

## Rules

1. No `useEffect`.
2. Store only what can't be computed from other state.
3. Above each fix, leave a one-line comment naming the bug: `// duplicated`, `// mirrored prop` or `// derived`.

## Done when

All four rows behave as expected, and `Contacts` has no more than 3 `useState` calls.

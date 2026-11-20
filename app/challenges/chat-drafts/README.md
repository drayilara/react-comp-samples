# Challenge: Chat drafts (state identity)

`chat.tsx` is a working chat. Messages send fine. One thing is wrong with the message box.

Edit `chat.tsx` only. Don't change the UI or text.

## Reproduce

1. Select **Ava**, type `hi` (don't send).
2. Select **Ben**.

The box still says `hi`. It should be empty.

## Required behaviour

| # | Do this | Expected |
|---|---------|----------|
| 1 | Type `hi` in Ava, switch to Ben. | Ben's box is empty. |
| 2 | Type `yo` in Ben, go back to Ava, then back to Ben. | Ava's box says `hi`. Ben's says `yo`. Each conversation keeps its own draft. |
| 3 | Send in Ava. | Message appears in Ava only. Ava's draft clears. Ben's draft stays `yo`. |
| 4 | Send a blank or spaces-only message. | Nothing is sent. |

## Rules

1. No `key` on `Composer`.
2. `Composer` has no `useState`.
3. No `useEffect`.
4. Above your fix, leave a one-line comment answering: **why doesn't `key={activeId}` solve row 2?**

## Done when

All four rows pass.

# Challenge: Live feed (lifecycle + stale state)

`live-feed.tsx` shows messages from a chat room. Each room delivers one message per second.
`connection.ts` and `connection-badge.tsx` are provided. Don't edit them.

Edit `live-feed.tsx` only. Don't change the UI or text.

## Check each row (reload the page before each one)

| # | Do this | Expected |
|---|---------|----------|
| 1 | Load the page, wait 3 seconds. | `Connections: 1`. Messages `general #1`, `general #2`, `general #3`, in order. |
| 2 | Click **random**. | `Connections: 1`. The list is empty at once, then shows `random #1`, `random #2`... Nothing from `general`. |
| 3 | Click **Hide feed**, then **Show feed**. | `Connections: 0` while hidden, `1` when shown. List starts empty. |

## Rules

1. Don't change `connection.ts` or `connection-badge.tsx`.
2. No `eslint-disable`.
3. Above each fix, one comment: `// lifecycle: why` or `// state: why`.

## Done when

All three rows match **Expected**, and ESLint reports nothing for `live-feed.tsx`.

# Challenge: User card

Fetch a user from a real endpoint. One idea: **a fetch is an effect with three outcomes and a race, and the cleanup is what keeps it honest.**

Open `/challenges/user-card`. Edit only `user-card.tsx`. The endpoint (`api/users/[id]/route.ts`) is provided and has built-in delays: Ada takes 2.5 s, Grace 0.3 s, and anyone else is a 404.

## Check these

| # | Do this | You should see |
|---|---------|----------------|
| 1 | Load the page | `Loading…`, then after about 2.5 s **Ada Lovelace** in a heading |
| 2 | Load the page and click **Grace (fast)** straight away | `Loading…`, then **Grace Hopper**. Wait 3 s: Ada never replaces her |
| 3 | Repeat row 2 with DevTools Network open | The abandoned Ada request shows as **cancelled** |
| 4 | Click **Nobody (404)** | A visible error that mentions `404`, and no name |
| 5 | Click any user while another is showing | `Loading…` shows at once, never the previous person's name |

## Rules

| # | Rule |
|---|------|
| 1 | One state value for the request: a union on `status` (`loading`, `error`, `success`), not three separate states |
| 2 | Check `res.ok`: a 404 is not a network failure |
| 3 | Cancel with an `AbortController` in the effect's cleanup, and an aborted request is **not** an error |
| 4 | Reset to `loading` in the click handler, not inside the effect |
| 5 | One line `// why: ...` above the effect. No `any`, no `as` |

## Provided

`User`, `API`, `CHOICES`, the buttons and `userId`, and the endpoint. You write the `State` type, the state, the effect and what to render.

## Done when

All five rows behave as above, `npx tsc --noEmit` and `npx eslint app/challenges/user-card` are both clean, and you can explain in one sentence why the race happens.

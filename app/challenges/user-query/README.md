# First useQuery

Replace the two `// TODO`s in `user-query.tsx` with a query that loads one user. Edit that file only.
Run it at `/challenges/user-query`. The page has its own `QueryClient` and a **Requests sent** badge.

## Check it (watch the badge)

| # | You do | You should see |
|---|--------|----------------|
| 1 | Open the page | `Loading…`, then **Ada Lovelace**. Note the badge (it may read 2 in dev: StrictMode mounts twice and the first request is cancelled) |
| 2 | Click **Grace** | `Loading…` (never Ada's name), then **Grace Hopper**. Badge +1 |
| 3 | Click **Ada (slow)** again | **Ada Lovelace** instantly, no `Loading…`. Badge unchanged |
| 4 | Click **Nobody (404)** | An error that mentions 404 right away. Badge +1 only (no retries) |
| 5 | Click **Ada (slow)** in a fresh tab, then **Grace** before she loads | Grace wins. Ada's abandoned request shows as cancelled in the Network tab |

## Rules

| Rule | |
|------|--|
| Object form `useQuery({ ... })` | |
| `queryKey` contains everything the `queryFn` reads | |
| `queryFn` throws on `!res.ok` and forwards `signal` to `fetch` | |
| Branch on `status` (`pending` / `error` / `success`) | |
| `staleTime: 30_000` and `retry: false` | |
| One-line `// why:` above the query: why `userId` is in the key | |
| No `useEffect`, no `useState` for data, no `any`/`as` | |

## Provided (don't edit)

| File | What |
|------|------|
| `api/users/[id]/route.ts` | Fake API. 1 = Ada (1.5 s), 2 and 3 = fast, anything else = 404 |
| `demo.tsx` | Fresh `QueryClient` + the request badge |
| `page.tsx` | Renders the demo |

## Done when

All 5 rows behave as above, rules are met, and `tsc` / `eslint` are clean.

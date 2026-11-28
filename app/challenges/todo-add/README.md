# First useMutation

Fill in the `// TODO`s in `todo-form.tsx` so the form adds a todo. Edit that file only.
Run it at `/challenges/todo-add`. The list above is provided and already reads the key `["todos"]`.

## Check it (keep the Network tab open)

| # | You do | You should see |
|---|--------|----------------|
| 1 | Open the page | The two seed todos |
| 2 | Type `Buy milk`, click **Add** | Button reads `Adding…` and is disabled for ~0.6 s, input still holds the text. Clicking again sends no second POST |
| 3 | Wait | One `POST`, then one `GET`. **Buy milk** appears in the list with no reload, input clears, button back to `Add` |
| 4 | Type `fail`, click **Add** | An error mentioning 500. Input keeps `fail`. List unchanged, **no** GET after the POST |

## Rules

| Rule |
|------|
| Object form `useMutation({ ... })` with a `mutationFn` that POSTs JSON `{ title }` |
| `mutationFn` throws on `!res.ok` |
| On success, `queryClient.invalidateQueries({ queryKey: ["todos"] })` (get the client from `useQueryClient`) |
| Use `isPending` for the disabled button and the `Adding…` label |
| Show the mutation's error, using `isError` / `error` |
| Clear the input only after success |
| One-line `// why:` above the mutation: why invalidate instead of pushing the new todo into local state |
| No `useEffect`, no `setQueryData`, no `any` / `as` |

## Provided (don't edit)

| File | What |
|------|------|
| `todo-list.tsx` | Reads the list with `useQuery`, key `["todos"]` |
| `api/todos/route.ts` | GET list, POST add (0.6 s delay). Title `fail` returns 500 |
| `demo.tsx`, `page.tsx` | Own `QueryClient`, renders the form and the list |

## Done when

All 4 rows behave as above, rules are met, `tsc` and `eslint` are clean.

# Challenge: Dashboard (props and composition)

`dashboard.tsx` renders a page with a sidebar. It looks right and works.
The problem is how the data gets there: `user` is passed through components that never use it.
Restructure it so only the components that need `user` mention it. The page must look **identical**.

Edit `dashboard.tsx` only. Don't change the UI or text.

## Check each row

| # | Do this | Expected |
|---|---------|----------|
| 1 | Open `/challenges/dashboard`. | Same as before: Overview / Projects / Billing links, badge `AL Ada Lovelace Pro` at the bottom of the sidebar, heading `Overview`, `Welcome back, Ada Lovelace.` |
| 2 | In `dashboard.tsx`, change `plan` in `USER` to `"Free"` and reload. | Billing link is gone and the badge shows `Free`. Nothing else changes. |
| 3 | Search for `user` inside `Layout` and inside `Sidebar`. | No matches in either (not in props, not in the body). |

## Rules

| # | Rule |
|---|------|
| 1 | No Context (`createContext` / `useContext`) |
| 2 | `title` stays a normal prop on `Layout` (the component uses it itself) |
| 3 | Every slot you add gets one comment that starts with `// composition:` and gives the reason on the same line |

## Done when

| Condition |
|---|
| All three rows match **Expected** |
| `user` is mentioned only by `Dashboard` and `UserBadge` |
| ESLint reports nothing for `dashboard.tsx` |

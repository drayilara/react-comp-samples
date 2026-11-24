# Challenge: Action (link or button)

One component, two shapes. With an `href` it is a link (`<a>`). Without one it is a button (`<button>`).
Each shape accepts its own native props, and TypeScript must know which shape it is looking at.

Edit `action.tsx` only. `usage.tsx` is provided. Do not edit it.

## API

| Prop | Type | Notes |
|------|------|-------|
| `variant` | `"primary" \| "secondary"` | Optional, default `"secondary"`. Never reaches the DOM |
| `href` | `string` | **Present → renders `<a>`. Absent → renders `<button>`** |
| link props | everything `<a>` accepts | `target`, `rel`, `download`, `onClick` (anchor event) ... only with `href` |
| button props | everything `<button>` accepts | `disabled`, `type`, `onClick` (button event) ... only without `href` |
| `className`, `ref` | native | `className` is merged with yours. `ref` reaches the real element |

A button defaults to `type="button"`.

## Check each row (open `/challenges/action`)

| # | Where | Do this | Expected |
|---|-------|---------|----------|
| 1 | Link row | Inspect both items in DevTools | `<a href=...>`. The second has `target="_blank"` and `rel="noreferrer"` |
| 2 | Button row | Click the first, then the disabled one | Counter goes up by 1. Disabled one does nothing and is greyed |
| 3 | Button row | Inspect the first | `<button type="button">` |
| 4 | Variant row | Look, then inspect | Primary is blue for link and button. No `variant` attribute in the HTML |
| 5 | Terminal | `npx tsc --noEmit` | No errors under `app/challenges/action/` |

## Rules

| # | Rule |
|---|------|
| 1 | No `any`, no `as` casts, no extra libraries |
| 2 | Borrow native props with `React.ComponentProps`, never retype them by hand |
| 3 | Decide link-or-button by checking `props.href` **before** you destructure |
| 4 | One comment above the props type that starts with `// props:` and says how TypeScript tells the two shapes apart, on the same line |

## Done when

| Condition |
|-----------|
| Rows 1 to 4 behave as expected |
| `npx tsc --noEmit` is clean for this folder (`usage.tsx` compiles, and its `@ts-expect-error` lines still reject bad usage) |
| ESLint reports nothing for `action.tsx` |

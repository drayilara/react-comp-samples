# Challenge: Button (typing props, variants, forwarding)

`button.tsx` is a design-system button. It uses a boolean per option and forwards almost nothing.
`usage.tsx` is provided. It is written against the API below, so it won't compile until you finish.

Edit `button.tsx` only. Don't change `usage.tsx`.

## The API to build

| Prop | Type | Default |
|------|------|---------|
| `variant` | `"primary" \| "secondary" \| "danger"` | `"secondary"` |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` |
| `loading` | `boolean` | `false` |
| `type` | native | `"button"` |
| everything else | whatever a native `<button>` accepts, including `ref` | none |

The old props (`primary`, `danger`, `small`, `large`) go away.

## Check each row (open `/challenges/button`)

| # | Where | Do this | Expected |
|---|-------|---------|----------|
| 1 | Variants | Look | Three visibly different buttons |
| 2 | Sizes | Look | Three visibly different sizes |
| 3 | Click | Click `Click me` | `Clicks: 1` |
| 4 | Loading and disabled | Click all three | `Clicks` does not change. `Save` and `Still loading` read `Loading…` |
| 5 | Inside a form | Click `Cancel`, then `Send` | `Submits` stays 0 after Cancel, becomes 1 after Send |
| 6 | Native props | Look, then hover `Hover me` | `Full width` stretches and is still styled like a button. Tooltip says `Hello` |
| 7 | Ref | Click `Focus Save` | The `Save` button gets the focus ring |
| 8 | Terminal | `npx tsc --noEmit` | No errors under `app/challenges/button/` |

## Rules

| # | Rule |
|---|------|
| 1 | No `any`, no extra libraries (no `clsx`) |
| 2 | Don't list native props by hand. Reuse the button's own types |
| 3 | A `className` passed by the caller is **added to**, not **instead of**, the button's own look |
| 4 | One comment above the props type that starts with `// props:` and gives the reason on the same line |

## Done when

| Condition |
|---|
| Rows 1 to 7 behave as expected |
| `npx tsc --noEmit` is clean for this folder (`usage.tsx` compiles, and its `@ts-expect-error` lines still reject bad usage) |
| ESLint reports nothing for `button.tsx` |

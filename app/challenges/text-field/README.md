# Challenge: Text field (typing props)

`text-field.tsx` is a labelled input. Its props are typed `any`, so nothing is checked and a few things are quietly broken.
`usage.tsx` is provided. It is written against the API below, so `npx tsc --noEmit` fails until you finish.

Edit `text-field.tsx` only. Don't change `usage.tsx`.

## The API to build

| Prop | Type | Notes |
|------|------|-------|
| `label` | `string` | Required |
| `value` | `string` | Required (controlled only) |
| `onChange` | `(value: string) => void` | Receives the **text**, not the event. Required |
| `error` | `string` | Optional. Shown under the input |
| `size` | `"sm" \| "md" \| "lg"` | Optional, default `"md"`. Replaces the native number `size` |
| everything else | whatever a native `<input>` accepts, including `ref` | `placeholder`, `type`, `maxLength`, `disabled`, ... |

## Check each row (open `/challenges/text-field`)

| # | Where | Do this | Expected |
|---|-------|---------|----------|
| 1 | Label | Click the word `Name` | The input gets the focus. Two fields never share an id |
| 2 | onChange | Type capitals in `Email` | `You typed:` shows lowercase text (your `onChange` got a string) |
| 3 | Error | Inspect the `Code` input in DevTools | `aria-invalid="true"` and `aria-describedby` equals the error paragraph's `id`. Fields **without** an error have neither attribute |
| 4 | Sizes | Look | Three visibly different sizes. The `<input>` has **no** `size` attribute |
| 5 | Native props | Type 6 characters in `Max 5`. Look at `Disabled` | Stops at 5. Disabled one is greyed and can't be edited |
| 6 | Ref | Click `Focus Name` | The `Name` input gets the focus ring |
| 7 | Terminal | `npx tsc --noEmit` | No errors under `app/challenges/text-field/` |

## Rules

| # | Rule |
|---|------|
| 1 | No `any`, no extra libraries |
| 2 | Borrow the native props, don't retype them by hand |
| 3 | Use `Omit` only for props you **replace**. Name exactly the ones that need it |
| 4 | One comment above the props type that starts with `// props:` and says which props you replaced and why, on the same line |

## Done when

| Condition |
|---|
| Rows 1 to 6 behave as expected |
| `npx tsc --noEmit` is clean for this folder (`usage.tsx` compiles, and its `@ts-expect-error` lines still reject bad usage) |
| ESLint reports nothing for `text-field.tsx` |

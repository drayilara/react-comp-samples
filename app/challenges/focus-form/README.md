# Challenge: Focus the first error (a ref as a DOM handle)

On submit, the form should move the keyboard focus to the first invalid field **in that form**.
It already tries to, but something is wrong when two forms share a page. Fix it.
Edit `contact-form.tsx` only. `validate` is provided. Do not change it.

## Behaviour

| Action | Should do |
|--------|-----------|
| Send with errors | Show the errors and focus the first invalid field, in the order Name, Email, Message |
| Send with everything valid | Show `Thanks, <name>. Message sent.` and no errors |
| Clear | Empty every field, hide errors and the thanks message, and focus Name |

## Check each row (open `/challenges/focus-form`)

| # | Do this | Expected |
|---|---------|----------|
| 1 | In **Form B**, click Send with everything empty | Focus lands on **Form B's** Name, not Form A's |
| 2 | In Form B, type a name, then Send | Focus lands on Form B's Email |
| 3 | Add an email with an `@`, then Send | Focus lands on Form B's Message |
| 4 | Write a message of 10+ characters, then Send | `Thanks, <name>. Message sent.`, no errors |
| 5 | Click Clear in Form B | Fields empty, thanks message gone, focus on Form B's Name. Form A never changed |
| 6 | Terminal: `npx tsc --noEmit` | No errors under `app/challenges/focus-form/` |

## Rules

| # | Rule |
|---|------|
| 1 | Use refs. No `document.`, `getElementById`, `querySelector`, and no `useEffect` |
| 2 | Type each ref for its element: inputs as `HTMLInputElement`, the textarea as `HTMLTextAreaElement` |
| 3 | No `any`, no `as`. Remove the hard-coded `id`s |
| 4 | One comment above the refs that starts with `// why:` and says why a ref beats an id here, on the same line |

## Done when

| Condition |
|-----------|
| Rows 1 to 5 behave as expected |
| `npx tsc --noEmit` is clean for this folder |
| ESLint reports nothing for `contact-form.tsx` |

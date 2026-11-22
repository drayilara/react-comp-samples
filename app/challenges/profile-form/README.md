# Challenge: Profile form (state that drifts)

`profile-form.tsx` is a settings form. Save is only allowed when something changed and the form is valid.
It works on the first try, then it starts telling lies.

Edit `profile-form.tsx` only. Don't change the UI or text.

## The rules of the form

- **Unsaved changes** banner: shown whenever the form differs from the last saved values.
- **Save**: enabled only when the form differs from the last saved values **and** has no errors.
- **Reset**: puts the form back to the last saved values.
- Errors: `Name is required` (blank name) and `Enter a valid email` (no `@`).

## Check each row (reload the page before each one)

| # | Do this | Expected |
|---|---------|----------|
| 1 | Change the name to `Ada L`, then change it back to `Ada Lovelace`. | No banner. Save disabled. |
| 2 | Clear the name. Then click **Reset**. | Name is back. No error text. No banner. Save disabled. |
| 3 | Type `x` in the email box. Then click **Reset**. | Error shows while typing. After Reset, no error text. |
| 4 | Toggle the newsletter box and click **Save**. Toggle it twice more. | After Save: no banner. After the first toggle: banner. After the second: no banner. |
| 5 | Save the name `Grace Hopper`. Change it to `Ada Lovelace`, then back to `Grace Hopper`. | Banner appears, then disappears. |

## Rules

1. No `useEffect`.
2. No more than **two** `useState` calls in `ProfileForm`.
3. Above each fix, one comment that **starts with** `// state:` or `// derived:` and gives the reason on the same line.

## Done when

All five rows match **Expected**, and ESLint reports nothing for `profile-form.tsx`.

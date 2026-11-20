# Challenge: Subscribe Form

**Concept:** declarative thinking, `UI = f(state)`
**Time:** 15 min · no AI

Run `npm run dev`, open `/challenges/subscribe-form`, and edit **`subscribe-form.tsx` only**.
`subscribe(email)` in `subscribe.ts` is provided. It takes 1 second and **fails if the email contains `fail`**.

## Build this

1. An email input and a **Subscribe** button. Subscribe is disabled unless the email contains `@`.
2. **While subscribing:** the button says `Subscribing…`, and both the input and the button are disabled.
3. **On success:** replace the whole form with `Subscribed ✓` and a **Use another email** button. That button brings back an empty form.
4. **On failure:** keep the form and the typed email, show `Something went wrong. Try again.` under the input, and let the user submit again.

## Rules

- Event handlers may only set state. No `document.*`, no refs.
- Track the process with **one** `status` value, not several booleans.
- Don't store anything you can compute.

## Try it

`you@example.com` succeeds. `fail@example.com` fails.

## Say these out loud

1. Which values did you store, and which did you compute? Why?
2. Draw the states and what the screen shows in each one.
3. What contradictory screen could happen with separate `isSubmitting`, `isError` and `isSuccess` booleans?

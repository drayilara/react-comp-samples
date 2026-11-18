# Challenge: Cart

**Topics:** derived state · batching · stale closures · purity
**Time box:** 15 min · no AI · talk out loud

Run `npm run dev` and open `/challenges/cart`. Edit **`cart.tsx` only** (`render-count.tsx` is provided).

The amber **⟳ n** badge counts how many times `Cart` has committed a render. Prices are in pence.

---

## Tasks

1. **Derive, don't sync.** On load the summary is briefly wrong, and every click on **+** or **−**
   commits twice. Fix the root cause: `Items` and `Subtotal` must be computed during render from
   `items`. Delete the extra state and the effect.
2. **"+3" adds only 1.** It calls `changeQty` three times. Find out why only one lands, and fix it
   in `changeQty`.
3. **Free shipping.** Below £50.00 show `Add £X.XX more for free shipping`.
   At £50.00 or more show `Free shipping unlocked`. No new state.

## Expected results

Each line starts from a **fresh page load**.

| Action | Result |
|---|---|
| Load | `Items: 2` · `Subtotal: £43.98` · `Add £6.02 more for free shipping` · ⟳ 1 |
| Click **+** on USB-C cable | `Items: 3` · `Subtotal: £52.97` · `Free shipping unlocked` · ⟳ 2 |
| Click **+3** on Desk mat | quantity 3 · `Items: 5` · `Subtotal: £103.95` · ⟳ 2 |
| Click **−** on Mechanical keyboard | quantity 0 · `Items: 1` · `Subtotal: £8.99` · `Add £41.01 more for free shipping` · ⟳ 2 |

**Rules**
- `items` is the only `useState` in `Cart`.
- No `useEffect`.
- Don't edit `render-count.tsx`.

## Say these out loud

- Why was the first paint wrong, and why did each click commit twice?
- Trace the three `changeQty` calls in "+3". What does each one see?
- Is there any case where `total` should be its own state?

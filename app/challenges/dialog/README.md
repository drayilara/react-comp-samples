# Challenge: Dialog

A modal dialog that closes on **Escape** or a click outside, and **locks the page scroll** while it is open. One idea: **an effect's cleanup must undo exactly what its setup did.**

Open `/challenges/dialog`. Edit only `dialog.tsx`. The two badges (`Document listeners`, `Body overflow`) are provided so you can *see* whether your cleanups work.

## Check these

| # | Do this | You should see |
|---|---------|----------------|
| 1 | Click **Open settings** | The dialog appears **and stays open**, the badge shows `hidden`, and the page behind will not scroll |
| 2 | Click the title, the text, the empty space in the panel, or **Save** | It stays open |
| 3 | Press Escape (any other key does nothing) | It closes, overflow is back to **scroll**, listeners are **0** |
| 4 | Open it, click the dimmed area outside the panel | It closes, overflow is back to **scroll**, listeners are **0** |
| 5 | Open and close it five times, any way you like | Listeners are the same number every time it is open, **0** every time it is closed, and overflow always ends on **scroll** |

## Rules

| # | Rule |
|---|------|
| 1 | Two effects, one per concern: the **listeners** effect and the **scroll lock** effect |
| 2 | Honest dependency arrays: the listeners effect reads `open` and `onClose`, the scroll lock reads only `open` |
| 3 | The scroll lock puts back the value it **found**, not a hard-coded `""` |
| 4 | Decide "inside or outside" with a typed `useRef` and `.contains(...)`, narrowing `e.target` with `instanceof Node` |
| 5 | One line `// why: ...` above **each** effect |
| 6 | No `any`, no `as` |

## Provided

The props, the markup, and `demo.tsx` (the badges and the trigger). You write the ref and the two effects, and attach the ref.

## Done when

All five rows behave as above and `npx tsc --noEmit` is clean on your file.

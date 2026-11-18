# Challenge: Task Board

**Topics:** rendering · reconciliation · keys · purity/StrictMode · state placement · memoization
**Time box:** 45 min · no AI · talk out loud as if an interviewer is watching

Run `npm run dev` and open `/challenges/task-board`. Edit **`task-board.tsx` only**
(`render-count.tsx` is provided instrumentation).

The amber **⟳ n** badge on each row counts how many times that row has *committed a render*.
On a fresh page load every row shows `⟳ 1`.

---

## Part 1: Fix these symptoms

Find the **root cause** of each, not just a patch. Be ready to explain each with an old-vs-new tree.

1. Type a note in any row, then type in **New task** (or tick **Compact**). The note disappears.
2. *(Only visible once symptom 1 is fixed. Ask yourself why.)* Type a note in the first row, then click **Remove** on that row. The note now shows on the row below.
3. Add three tasks. The `#id` labels skip numbers (dev server only). In the order you add them they must be `#6`, `#7`, `#8`.



## Part 2: Build

4. **↑ / ↓** swap a task with its neighbour. Disabled at the ends. Notes must follow their task. Do not mutate state.
5. **Reset** clears *that row's* note. Constraints: `note` stays local to the row (don't lift it into the board), and no `useEffect`.

## Part 3: Make it cheap

Once Parts 1 and 2 work, rows must not re-render needlessly. Every line below starts from a **fresh page load**.

| Action | Expected ⟳ |
|---|---|
| Type "hello" in New task | all rows stay 1 |
| Toggle Compact | all rows stay 1 |
| Type 3 characters in the "Fix flaky build" note | that row 4, others 1 |
| Move "Review PR" up | **all rows stay 1** (the order still changes on screen) |
| Move "Fix flaky build" up (to the top) | it 2, "Write tests" 2, others 1 |
| Move "Update docs" down (to the bottom) | it 2, "Ship v1" 2, others 1 |
| Add "X" | X 1, "Write tests" 2, others 1 |
| Remove "Review PR" | all remaining rows stay 1 |
| Remove "Write tests" | "Fix flaky build" 2, others 1 |
| Type a note on "Review PR", then Reset | its note is empty and ⟳ 1, others 1 |

**Rules**
- No index keys.
- No `useEffect` for syncing or resetting state.
- `Row` props can't include its index (`isFirst` / `isLast` are the only position-derived props).
- Don't edit `render-count.tsx`.

## Part 4: Say these out loud

- Why does "Move Review PR up" cause **zero** row renders while the DOM order changes?
- Draw the old and new trees for symptom 2. What did React match, and what did it keep?
- Why do ids skip only in dev? What is StrictMode proving about your code?
- Resetting with a key vs resetting with an effect: what's the difference in renders and in correctness?
- If rows were keyed by `task.title` and two tasks shared a title, what breaks?
- Would `memo` still help if the board passed `onDelete={() => deleteTask(task.id)}` to each row? Why or why not?

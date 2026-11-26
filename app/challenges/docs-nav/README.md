# Challenge: Docs navigation (refs for many elements)

Clicking a link on the left should scroll to its section on the right.
It does not: every link jumps to the same section. Fix it. Edit `docs-nav.tsx` only.

## Behaviour

| Action | Should do |
|--------|-----------|
| Click a link | Scroll **that link's** section into view: `behavior: "smooth"`, `block: "start"` |
| Untick `Show Billing` | The Billing link and the Billing section disappear. Other links keep working |
| Tick it again | Billing is back, and its link scrolls to the section that is now on the page |

## Check each row (open `/challenges/docs-nav`)

| # | Do this | Expected |
|---|---------|----------|
| 1 | Click Getting started, Installation, Usage, Billing, FAQ in turn | The panel on the right scrolls to the matching section each time |
| 2 | Click FAQ, then Getting started | It scrolls back up, not stuck on the last section |
| 3 | Untick Show Billing, then click FAQ | Billing is gone and FAQ still scrolls correctly |
| 4 | Tick Show Billing, then click Billing | It scrolls to Billing |
| 5 | Terminal: `npx tsc --noEmit` | No errors under `app/challenges/docs-nav/` |

## Rules

| # | Rule |
|---|------|
| 1 | Use refs. No `document.`, `getElementById`, `querySelector`, and no `useEffect` |
| 2 | One ref that holds a `Map<string, HTMLElement>`, filled by a ref callback on each section. Delete the entry when the section unmounts |
| 3 | No `any`, no `as` |
| 4 | One comment above the ref that starts with `// why:` and says why one ref holding a Map beats one ref per section, on the same line |

## Done when

| Condition |
|-----------|
| Rows 1 to 4 behave as expected |
| `npx tsc --noEmit` is clean for this folder |
| ESLint reports nothing for `docs-nav.tsx` |

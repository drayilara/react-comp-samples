# Contact list

A searchable, sortable list of 200 contacts. It works, but every keystroke, sort and theme toggle re-renders every row. Make the list efficient. Edit `contact-list.tsx` only.
Run it at `/challenges/memo-contacts`. **Row renders since reset** counts every row re-render.

## Requirements

| Requirement |
|-------------|
| Typing in the search box re-renders **no** row that stays visible |
| Flipping the sort order re-renders **no** row (rows only change position) |
| Toggling the theme re-renders **no** row |
| Search, sort, header (`Showing X of 200`) and theme keep working exactly as now |

## Check it (press **Reset counts** before each)

| # | You do | You should see |
|---|--------|----------------|
| 1 | Open the page | 200 rows, A→Z, `Showing 200 of 200` |
| 2 | Type `ad` (two keystrokes) | `Showing 20 of 200`. Counter stays at **0** (right now it climbs by hundreds) |
| 3 | Click **Sort A→Z** | Order flips. Counter stays at **0** |
| 4 | Click **Toggle theme** | Theme changes. Counter stays at **0** |
| 5 | Clear the search box | All 200 rows are back, in the current order |

## Rules

| Rule |
|------|
| Search state, sort state and theme state stay in `ContactList` |
| Keep `Row` rendering the same text, and keep the provided `logRender` effect |
| Don't edit `contacts.ts` or `render-log.ts` |
| No `useMemo` / `useCallback` / `useRef` |
| One-line `// why:` comment explaining your fix |
| No `any` / `as` |

## Provided (don't edit)

| File | What |
|------|------|
| `contacts.ts` | The 200 contacts, built once at module load |
| `render-log.ts` | The counter the `Row` effect writes to |
| `demo.tsx`, `page.tsx` | The counter, **Reset counts**, and the page |

## Done when

All 5 rows behave as above, rules are met, `tsc` and `eslint` are clean.

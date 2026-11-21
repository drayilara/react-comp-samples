# Challenge: Autosave (lifecycle + state design)

`note-editor.tsx` autosaves a note one second after you stop typing.
It looks fine, but the status line and the save count don't always tell the truth.
`server.ts` and `server-panel.tsx` are provided. Don't edit them.

Edit `note-editor.tsx` only. Don't change the UI or text.

## What the page shows

- **Status** (under the box): `Saving…` while a save is in flight, otherwise `Unsaved changes` if the box differs from the last saved text, otherwise `All changes saved`.
- **Saves** counts how many times the server was called. **Server** shows the last text it stored. A save takes 1.5 seconds.

## Check each row (reload the page before each one)

| # | Do this | Expected |
|---|---------|----------|
| 1 | Load the page, wait 3 seconds. | `Saves: 0`. Status `All changes saved`. |
| 2 | Type 3 characters, each less than a second apart. Then stop. | Nothing is saved while you type. After you stop: `Saves: 1`, Server has all 3 characters, status ends `All changes saved`. |
| 3 | Type a character. Wait for `Saving…`. Type another character. | Status never says `All changes saved` while the box differs from Server. The second character is saved afterwards, with no overlapping save (Saves goes up by exactly 2 for the whole row). |

## Rules

1. Don't change `server.ts` or `server-panel.tsx`.
2. No `eslint-disable`.
3. Above each fix, one comment that **starts with** `// lifecycle:` or `// state:`, then the reason.

## Done when

All three rows match **Expected**, and ESLint reports nothing for `note-editor.tsx`.

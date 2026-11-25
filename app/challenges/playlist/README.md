# Challenge: Playlist editor (immutable updates)

Everything on screen already looks right. The bug is hidden: **Undo does not undo.**
Find out why, then fix the four edit functions. Edit `playlist.tsx` only.
`update` and `undo` are provided. Do not change them.

## Behaviour

| Button | Should do |
|--------|-----------|
| ♡ / ♥ | Toggle that one track's `liked` |
| ↑ | Move the track above its neighbour (the first track can't move up) |
| ✕ | Remove the track |
| Clear likes | Unlike every track |
| Undo | Restore the version from before the last change (one level) |

## Check each row (open `/challenges/playlist`)

| # | Do this | Expected |
|---|---------|----------|
| 1 | Like **Coast Road**, then click Undo | The like is gone and the counter says `0 liked` |
| 2 | Like Coast Road, then like Neon Rain, then Undo | Only Neon Rain's like is undone. Coast Road stays liked |
| 3 | Remove **Coast Road**, then Undo | It comes back in its original position (second) |
| 4 | Click ↑ on **Neon Rain**, then Undo | The order returns to Midnight Drive, Coast Road, Neon Rain, Sunrise Lane |
| 5 | Like two tracks, click Clear likes, then Undo | Both likes come back |
| 6 | Terminal: `npx tsc --noEmit` | No errors under `app/challenges/playlist/` |

## Rules

| # | Rule |
|---|------|
| 1 | Copy only what changes. Do not clone the whole playlist, and no `structuredClone`, `JSON.parse` or libraries like `immer` |
| 2 | Never edit `playlist`, `playlist.tracks` or a track in place |
| 3 | No `any`, no `as` |
| 4 | One comment above `toggleLike` that starts with `// why:` and says why you copy the track with `{...t}`, on the same line |

## Done when

| Condition |
|-----------|
| Rows 1 to 5 behave as expected |
| `npx tsc --noEmit` is clean for this folder |
| ESLint reports nothing for `playlist.tsx` |

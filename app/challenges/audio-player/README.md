# Challenge: Audio player (a ref as a handle to commands)

The player shows the right text but controls nothing. Make the buttons and the slider drive the real
`<audio>` element. Edit `audio-player.tsx` only. The `<audio>` events, `format` and the layout are provided.

The sound is a generated 16 second tone in `public/challenges/audio-player/tone.wav`.

## Behaviour

| Control | Should do |
|---------|-----------|
| Play / Pause | Call `play()` or `pause()` on the audio element. The label follows what the **audio reports**, through its events |
| Slider | Dragging sets the audio's `currentTime` |
| Restart | Set `currentTime` to 0 and play |
| Time text and slider position | Come from the audio's `timeupdate` and `loadedmetadata` events (already wired) |

## Check each row (open `/challenges/audio-player`)

| # | Do this | Expected |
|---|---------|----------|
| 1 | Reload and wait a moment | Time reads `0:00 / 0:16` |
| 2 | Click Play | You hear a tone and the button says Pause |
| 3 | Click Pause | The sound stops and the button says Play |
| 4 | Drag the slider to the middle while playing | The sound jumps and the time text follows |
| 5 | Click Restart | It starts again from `0:00` and plays |
| 6 | Let it play to the end | The button goes back to Play on its own |
| 7 | Terminal: `npx tsc --noEmit` | No errors under `app/challenges/audio-player/` |

## Rules

| # | Rule |
|---|------|
| 1 | Use a ref. No `document.`, `getElementById`, `querySelector`, and no `useEffect` |
| 2 | Do not set `playing` or `time` yourself. The audio's events already do. The component must only **send commands** through the ref |
| 3 | Type the ref for its element (`HTMLAudioElement`). No `any`, no `as` |
| 4 | One comment above the ref that starts with `// why:` and says why you command the element through a ref instead of storing playback in state, on the same line |

## Done when

| Condition |
|-----------|
| Rows 1 to 6 behave as expected |
| `npx tsc --noEmit` is clean for this folder |
| ESLint reports nothing for `audio-player.tsx` |

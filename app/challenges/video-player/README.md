# Challenge: Video player

Custom controls overlaid on a `<video>`. One idea: **commands go out through the ref, state comes back through the video's events.**

Open `/challenges/video-player`. Edit only `video-player.tsx`.

## Check these

| # | Do this | You should see |
|---|---------|----------------|
| 1 | Click **Play** | The video plays and the button reads **Pause** |
| 2 | Click **Pause** | The video pauses and the button reads **Play** |
| 3 | Watch while it plays | The time reads `0:03 / 0:08`, counting up |
| 4 | Drag the slider | The video jumps there, and the thumb follows playback |
| 5 | Let it play to the end | The button reads **Play** again |
| 6 | Hard-reload the page (Cmd+Shift+R), without playing | The duration reads `0:08` straight away |

## Rules

| # | Rule |
|---|------|
| 1 | Click and drag handlers only **command** the video (`play()`, `pause()`, `currentTime`). They never call a state setter |
| 2 | State is set **only** from the video's own events (plus the on-mount read for row 6) |
| 3 | One line `// why: ...` above the ref saying why you used a ref |
| 4 | No `any`, no `as` casts |

## Provided

`format()`, the three state variables, and the overlay layout. You write the ref, both handlers, and the wiring on `<video>`.

## Done when

All six rows behave as above, `npx tsc --noEmit` is clean, and you can say out loud who publishes and who subscribes.

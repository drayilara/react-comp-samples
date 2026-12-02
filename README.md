# react-comp-samples

> A collection of focused React challenges — each a small, self-contained problem with precise acceptance criteria, built to practise the sharp edges of React: state design, memoization, effects, refs, and accessible UI.

**Status:** Reference collection (read + run locally) · 38 challenges

Each folder under `app/challenges/` is one problem: a short README stating the exact behaviour, a table of checks to verify against, strict rules (e.g. *"no `useMemo`/`useCallback`"*, *"no `any`"*, *"one-line `// why:` comment"*), and the implementation. Run any of them at `/challenges/<name>`. The point isn't breadth of UI — it's getting the semantics exactly right: when an effect should and shouldn't fire, why a `memo` boundary leaks, how to update state three levels deep without mutating.

![The board challenge — a kanban with nested immutable updates and undo/reset](.github/challenge-board.png)
*One of the 38 challenges: the `board` kanban — immutable updates three levels deep (board → column → card → tags), with working undo/reset.*

## Example — `memo-children`

> `Panel` is wrapped in `memo`, yet it re-renders on every **Refresh**. Make it skip — without `useMemo`/`useCallback`/`useRef`, keeping the state in `Dashboard`, and adding a one-line `// why:` explaining why `memo` wasn't skipping before.

The fix is the *children-as-props* pattern, and the README's check table pins the exact render counts you should see. Every challenge is specified to that level.

## What's covered

| Theme | Challenges |
|-------|-----------|
| **State & immutable updates** | `board`, `playlist`, `cart`, `tasks`, `task-board`, `todo-add`, `quantity` |
| **Effects & lifecycle** | `autosave`, `timer`, `stopwatch`, `live-feed`, `chat-drafts` |
| **Refs, timing & debounce** | `debounce`, `hook-debounce`, `search-report` |
| **Memoization & render count** | `memo-children`, `memo-contacts`, `memo-list`, `memo-update`, `dashboard`, `callback-select`, `callback-todos` |
| **Forms, actions & controlled inputs** | `action`, `text-field`, `focus-form`, `profile-form`, `subscribe-form`, `button` |
| **Accessible UI components** | `dialog`, `dropdown`, `layout-tooltip`, `docs-nav`, `app-shell` |
| **Data fetching** | `user-query`, `user-card`, `contacts` |
| **Media** | `audio-player`, `video-player` |

Each links to its own README with the full spec — browse [`app/challenges/`](app/challenges).

## Running locally

```bash
npm install
npm run dev          # http://localhost:3000
# then open /challenges/<name>, e.g. /challenges/memo-children
```

Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4.

## Contact

Sodiq Ayilara — [ayilarasodiq1@gmail.com](mailto:ayilarasodiq1@gmail.com) · [LinkedIn](https://linkedin.com/in/sodiq-ayilara-76b25b156)

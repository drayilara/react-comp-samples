"use client";

// Spec: README.md (same folder). Edit this file only.

import { useState } from "react";

type Track = { id: number; title: string; liked: boolean };
type Playlist = { name: string; tracks: Track[] };

const INITIAL: Playlist = {
  name: "Road trip",
  tracks: [
    { id: 1, title: "Midnight Drive", liked: false },
    { id: 2, title: "Coast Road", liked: false },
    { id: 3, title: "Neon Rain", liked: false },
    { id: 4, title: "Sunrise Lane", liked: false },
  ],
};

export function PlaylistEditor() {
  const [playlist, setPlaylist] = useState<Playlist>(INITIAL);
  const [previous, setPrevious] = useState<Playlist | null>(null);


  // PROVIDED: every change goes through here, so Undo can step back one change.
  function update(next: Playlist) {
    setPrevious(playlist); 
    setPlaylist(next);
  }

  // PROVIDED: restores the version before the last change.
  function undo() {
    if (!previous) return;
    setPlaylist(previous);
    setPrevious(null);
  }


  function toggleLike(id: number) {
    const tracks = playlist.tracks.map(track => track.id === id ? {...track, liked: !track.liked} : track) // tracks is a new array

    const updated = {
      ...playlist,
      tracks,
    }

    update(updated);
  }

  function remove(id: number) {
   const tracks = playlist.tracks.filter(track => track.id !== id)

    update({
      ...playlist,
      tracks,
    });
  }

  function moveUp(id: number) {
    const index = playlist.tracks.findIndex((t) => t.id === id); // read not write
    if (index <= 0) return;

    const tracks = [...playlist.tracks]; // copy tracks over, so I dont mutation playlist directly

    const above = tracks[index - 1];
    const current = tracks[index];

    tracks[index] = above;
    tracks[index - 1] = current

    const updated = { ...playlist, tracks };

     update(updated);
  }

  function clearLikes() {
    const tracks = playlist.tracks.map(track => ({...track, liked: false}))
    update({
      ...playlist,
      tracks,
    });
  }

  const likedCount = playlist.tracks.filter((t) => t.liked).length;
  const btn = "rounded border border-neutral-300 px-2.5 py-1 text-sm disabled:opacity-40";

  return (
    <div className="max-w-md space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">{playlist.name}</h2>
          <p className="text-sm text-neutral-500" data-testid="liked-count">{likedCount} liked</p>
        </div>
        <div className="flex gap-2">
          <button type="button" className={btn} onClick={clearLikes}>Clear likes</button>
          <button type="button" className={btn} onClick={undo} disabled={previous === null}>Undo</button>
        </div>
      </div>

      <ul className="divide-y rounded border border-neutral-200">
        {playlist.tracks.map((track, i) => (
          <li key={track.id} className="flex items-center gap-2 px-3 py-2" data-testid="row">
            <span className="flex-1" data-testid="title">{track.title}</span>
            <button
              type="button"
              className={btn}
              aria-pressed={track.liked}
              aria-label={`${track.liked ? "Unlike" : "Like"} ${track.title}`}
              onClick={() => toggleLike(track.id)}
            >
              {track.liked ? "♥" : "♡"}
            </button>
            <button type="button" className={btn} disabled={i === 0} aria-label={`Move ${track.title} up`} onClick={() => moveUp(track.id)}>↑</button>
            <button type="button" className={btn} aria-label={`Remove ${track.title}`} onClick={() => remove(track.id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

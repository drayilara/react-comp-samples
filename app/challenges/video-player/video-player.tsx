"use client";

// Spec: README.md (same folder). Edit this file only.

import { useState, useRef } from "react";

// PROVIDED: 75 -> "1:15"
function format(seconds: number): string {
  const s = Math.floor(Number.isFinite(seconds) ? seconds : 0);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function VideoPlayer() {
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null)

  function togglePlay() {
    const video = videoRef.current
    if(!video) return
    if(playing) void video.pause()
    else void video.play()
  }

  function seek(e: React.ChangeEvent<HTMLInputElement>) {
    const video = videoRef.current
    if(!video) return
    video.currentTime = Number(e.target.value)
  }

  return (
    <div className="relative aspect-video w-full max-w-2xl overflow-hidden rounded-lg bg-black">
      <video className="h-full w-full" src="/challenges/video-player/clip.mp4" playsInline 
        ref={(node) => { // the ref callback fires in case onLoadedMetadata is not attached fast enough during hydration and it misses the event
          videoRef.current = node;
          if (node && node.readyState >= 1) setDuration(node.duration);
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
      />
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/70 to-transparent p-3 text-white">
        <button type="button" className="rounded bg-white/20 px-3 py-1 text-sm" onClick={togglePlay}>
          {playing ? "Pause" : "Play"}
        </button>
        <input
          type="range"
          aria-label="Seek"
          className="flex-1"
          min={0}
          max={duration}
          step={0.1}
          value={time}
          onChange={seek}
        />
        <span className="text-sm tabular-nums">{format(time)} / {format(duration)}</span>
      </div>
    </div>
  );
}

"use client";

// Spec: README.md (same folder). Edit this file only.

import { useState, useRef } from "react";

// PROVIDED: 75 -> "1:15"
function format(seconds: number): string {
  const s = Math.floor(Number.isFinite(seconds) ? seconds : 0);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function AudioPlayer() {
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null)


  function togglePlay() {
    const audio = audioRef.current
    if(!audio) return
    if(playing) audio.pause()
    else audio.play()
  }

  function seek(e: React.ChangeEvent<HTMLInputElement>) {
      const audio = audioRef.current
      if(!audio) return
      audio.currentTime = Number(e.target.value);
  }

  function restart() {
    const audio = audioRef.current
    if(!audio) return
    audio.currentTime = 0;
    audio.play()
  }

  const btn = "rounded border border-neutral-300 px-3 py-1.5 text-sm";

  return (
    <div className="max-w-md space-y-3">
      <audio
        ref={(node) => {
          audioRef.current = node;
          if (node && node.readyState >= 1) setDuration(node.duration);
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        src="/challenges/audio-player/tone.wav"
      />
      <div className="flex items-center gap-2">
        <button type="button" className={btn} onClick={togglePlay}>{playing ? "Pause" : "Play"}</button>
        <button type="button" className={btn} onClick={restart}>Restart</button>
        <span className="text-sm tabular-nums text-neutral-600">{format(time)} / {format(duration)}</span>
      </div>
      <input
        type="range"
        aria-label="Seek"
        className="w-full"
        min={0}
        max={duration}
        step={0.1}
        value={time}
        onChange={seek}
      />
    </div>
  );
}

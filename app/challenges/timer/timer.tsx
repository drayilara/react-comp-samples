"use client";

// Spec: README.md (same folder). Edit this file only.
import {useState, useEffect} from "react"

const btn =
  "rounded border border-neutral-300 px-3 py-1 hover:bg-neutral-100";


export function Timer() {
  // TODO(you): add your state, effect and handlers here
  const [time, setTime] = useState(0);
  const [active, setActive] = useState(false);

  const onToggle = () => {
    setActive(!active)
  }

  const onReset = () => {
      setActive(false);
      setTime(0);
  }

  useEffect(() => {
    let interval: any = undefined
    if(active) {
      interval = setInterval(() => {
          setTime(prev => prev + 1);
      }, 1000)
    }
    return () => clearInterval(interval);
  }, [active])





  return (
    <section className="space-y-4">
      <p aria-label="Seconds elapsed" className="font-mono text-5xl tabular-nums">
        {time}s
      </p>

      <div className="flex gap-2">
        <button className={btn} onClick={onToggle}>{active ? "Stop" : "Start"}</button>
        <button className={btn} onClick={onReset}>Reset</button>
      </div>
    </section>
  );
}

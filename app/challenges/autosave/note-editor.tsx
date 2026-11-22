"use client";

// Spec: README.md (same folder). Edit this file only.

import { useEffect, useState } from "react";
import { INITIAL_TEXT, saveNote } from "./server";
import { ServerPanel } from "./server-panel";

export function NoteEditor() {
  const [text, setText] = useState(INITIAL_TEXT);
  const [saving, setSaving] = useState<boolean>(false)
  const [lastSaved, setLastSaved] = useState<string>(INITIAL_TEXT)


  // state: 
  // boolean statuses can drift, represent with union
  // const [dirty, setDirty] = useState(false);
  // const [saving, setSaving] = useState(false);


  useEffect(() => {
    // i would have had to sync here, tough!
    if(saving || text === lastSaved) return;

      
    const timeoutId = setTimeout(async () => {
      setSaving(true)
      await saveNote(text); // takes 1.5s
      setLastSaved(text);
      setSaving(false)
    }, 1000);

    // lifecycyle: 
    // obvious fix here => return a cleanup => technically acting as debounce.
    // if text changes before 1s, you accumulate timeouts and they all fire at different times
    // triggering multiple small uninteded saves.
    return () => clearTimeout(timeoutId);
  }, [text, lastSaved, saving]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setText(e.target.value);
  }


  const status = saving ? "Saving..." : lastSaved !== text ? "Unsaved changes" : "All changes saved"



  return (
    <div className="space-y-2">
      <input
        aria-label="Note"
        value={text}
        onChange={handleChange}
        className="w-full rounded border border-neutral-300 px-2 py-1"
      />
      <p aria-label="Status" className="text-sm text-neutral-600">
        {status}
      </p>
      <ServerPanel />
    </div>
  );
}

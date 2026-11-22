"use client";

// Spec: README.md (same folder). Edit this file only.

import { useState } from "react";

type Profile = { name: string; email: string; newsletter: boolean };
type Errors = { name?: string; email?: string };

const SAVED: Profile = { name: "Ada Lovelace", email: "ada@example.com", newsletter: true };

const btn =
  "rounded border border-neutral-300 px-3 py-1.5 hover:bg-neutral-100 disabled:opacity-40 disabled:hover:bg-transparent";
const field = "w-full rounded border border-neutral-300 px-2 py-1";

function validate(p: Profile): Errors {
  const errors: Errors = {};
  if (!p.name.trim()) errors.name = "Name is required";
  if (!p.email.includes("@")) errors.email = "Enter a valid email";
  return errors;
}

export function ProfileForm() {
  const [saved, setSaved] = useState(SAVED);
  const [form, setForm] = useState(SAVED);

  // poor state:
  // const [dirty, setDirty] = useState(false);
  // const [errors, setErrors] = useState<Errors>({});

  function update<K extends keyof Profile>(key: K, value: Profile[K]) {
    setForm(prev => ({...prev, [key]: value}));
  }

  function handleSave() {
    setSaved(form);
  }

  function handleReset() {
    setForm(saved);
  }

  // derived:

  // do a deep comparison
  const dirty = (Object.keys(form ) as (keyof Profile)[]).some(key => form[key] !== saved[key])

  const errors = validate(form);

  const canSave = dirty && Object.keys(errors).length === 0;


  return (
    <div className="space-y-3">
      {dirty && (
        <p className="rounded bg-amber-100 px-2 py-1 text-sm text-amber-900">Unsaved changes</p>
      )}

      <label className="block space-y-1">
        <span className="text-sm">Name</span>
        <input
          aria-label="Name"
          className={field}
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
        />
        {errors.name && <span className="text-sm text-red-600">{errors.name}</span>}
      </label>

      <label className="block space-y-1">
        <span className="text-sm">Email</span>
        <input
          aria-label="Email"
          className={field}
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
        />
        {errors.email && <span className="text-sm text-red-600">{errors.email}</span>}
      </label>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          aria-label="Newsletter"
          checked={form.newsletter}
          onChange={(e) => update("newsletter", e.target.checked)}
        />
        Send me the newsletter
      </label>

      <div className="flex gap-2">
        <button className={btn} disabled={!canSave} onClick={handleSave}>
          Save
        </button>
        <button className={btn} onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
}

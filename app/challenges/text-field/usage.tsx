"use client";

// PROVIDED: do not edit. Written against the API in README.md.
// `npx tsc --noEmit` fails until your TextField matches that API.

import { useRef, useState } from "react";
import { TextField } from "./text-field";

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="text-sm font-semibold text-neutral-500">{title}</h2>
      {children}
    </section>
  );
}

export function Usage() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [name, setName] = useState("Ada");
  const nameRef = useRef<HTMLInputElement>(null);

  return (
    <div className="max-w-sm space-y-6">
      <Row title="1. Label (click the word Name)">
        <TextField label="Name" value={name} onChange={setName} ref={nameRef} />
        <button className="rounded border px-2 py-1 text-sm" onClick={() => nameRef.current?.focus()}>
          Focus Name
        </button>
      </Row>

      <Row title="2. onChange gives a string (type capitals)">
        <TextField
          label="Email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={(v) => setEmail(v.toLowerCase())}
        />
        <p className="text-sm">You typed: {email}</p>
      </Row>

      <Row title="3. Error (inspect the input in DevTools)">
        <TextField label="Code" value={code} onChange={setCode} error="Code is required" />
      </Row>

      <Row title="4. Sizes">
        <TextField label="Small" size="sm" value="" onChange={() => {}} />
        <TextField label="Medium" value="" onChange={() => {}} />
        <TextField label="Large" size="lg" value="" onChange={() => {}} />
      </Row>

      <Row title="5. Native props (try typing 6 characters)">
        <TextField label="Max 5" maxLength={5} value="" onChange={() => {}} />
        <TextField label="Disabled" disabled value="can't edit" onChange={() => {}} />
      </Row>
    </div>
  );
}

// Never rendered. `npx tsc --noEmit` must accept the valid lines and still reject the invalid ones.
export function TypeChecks() {
  return (
    <>
      <TextField label="ok" value="" onChange={(v) => v.toUpperCase()} />
      <TextField label="ok" value="" onChange={() => {}} size="lg" error="x" maxLength={3} />
      <TextField label="ok" value="" onChange={() => {}} aria-label="x" type="password" />
      {/* @ts-expect-error label is required */}
      <TextField value="" onChange={() => {}} />
      {/* @ts-expect-error value is required (controlled only) */}
      <TextField label="x" onChange={() => {}} />
      {/* @ts-expect-error size is sm, md or lg (not the native number) */}
      <TextField label="x" value="" onChange={() => {}} size={20} />
      {/* @ts-expect-error onChange receives a string, not an event */}
      <TextField label="x" value="" onChange={(e: React.ChangeEvent<HTMLInputElement>) => e.target.value} />
    </>
  );
}

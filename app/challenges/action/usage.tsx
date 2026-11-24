"use client";

// PROVIDED: do not edit. Written against the API in README.md.
// `npx tsc --noEmit` fails until your Action matches that API.

import { useRef, useState } from "react";
import { Action } from "./action";

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="text-sm font-semibold text-neutral-500">{title}</h2>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </section>
  );
}

export function Usage() {
  const [count, setCount] = useState(0);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <div className="max-w-md space-y-6">
      <Row title="1. Link (inspect: it is an <a>, not a <button>)">
        <Action href="#top" ref={linkRef}>Go to top</Action>
        <Action href="https://example.com" target="_blank" rel="noreferrer">Open example.com</Action>
      </Row>

      <Row title="2. Button (inspect: <button type=&quot;button&quot;>)">
        <Action onClick={() => setCount((c) => c + 1)} ref={buttonRef}>Clicked {count}</Action>
        <Action disabled onClick={() => setCount(999)}>Disabled</Action>
      </Row>

      <Row title="3. Variants">
        <Action variant="primary" href="#top">Primary link</Action>
        <Action variant="primary" onClick={() => {}}>Primary button</Action>
      </Row>
    </div>
  );
}

// Never rendered. `npx tsc --noEmit` must accept the valid lines and still reject the invalid ones.
export function TypeChecks() {
  return (
    <>
      <Action href="/x" target="_blank" rel="noreferrer">ok</Action>
      <Action onClick={() => {}} disabled type="submit">ok</Action>
      <Action variant="primary" href="/x" download>ok</Action>
      <Action href="/x" onClick={(e) => e.currentTarget.href}>ok: link handler gets an anchor event</Action>
      <Action onClick={(e) => e.currentTarget.disabled}>ok: button handler gets a button event</Action>
      {/* @ts-expect-error a link cannot be disabled */}
      <Action href="/x" disabled>x</Action>
      {/* @ts-expect-error a link handler gets an anchor event, not a button event */}
      <Action href="/x" onClick={(e: React.MouseEvent<HTMLButtonElement>) => e.currentTarget.disabled}>x</Action>
      {/* @ts-expect-error href is a string */}
      <Action href={42}>x</Action>
      {/* @ts-expect-error variant is primary or secondary */}
      <Action variant="danger">x</Action>
    </>
  );
}

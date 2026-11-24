"use client";

// PROVIDED: do not edit. Written against the API in README.md.
// It will not compile until your Button matches that API.

import { useRef, useState } from "react";
import { Button } from "./button";

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="text-sm font-semibold text-neutral-500">{title}</h2>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </section>
  );
}

export function Usage() {
  const [clicks, setClicks] = useState(0);
  const [submits, setSubmits] = useState(0);
  const saveRef = useRef<HTMLButtonElement>(null);

  return (
    <div className="space-y-6">
      <Row title="1. Variants">
        <Button variant="primary">Primary</Button>
        <Button>Secondary</Button>
        <Button variant="danger">Danger</Button>
      </Row>

      <Row title="2. Sizes">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </Row>

      <Row title="3. Click">
        <Button onClick={(e) => { e.currentTarget.blur(); setClicks((c) => c + 1); }}>Click me</Button>
        <span className="text-sm">Clicks: {clicks}</span>
      </Row>

      <Row title="4. Loading and disabled (click them)">
        <Button loading onClick={() => setClicks((c) => c + 1)}>Save</Button>
        <Button disabled onClick={() => setClicks((c) => c + 1)}>Disabled</Button>
        <Button loading disabled={false} onClick={() => setClicks((c) => c + 1)}>Still loading</Button>
      </Row>

      <Row title="5. Inside a form">
        <form
          className="flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmits((s) => s + 1);
          }}
        >
          <Button>Cancel</Button>
          <Button type="submit" variant="primary">Send</Button>
        </form>
        <span className="text-sm">Submits: {submits}</span>
      </Row>

      <Row title="6. Native props">
        <Button className="w-full">Full width</Button>
        <Button title="Hello" aria-label="Greet">Hover me</Button>
      </Row>

      <Row title="7. Ref">
        <Button ref={saveRef}>Save</Button>
        <Button onClick={() => saveRef.current?.focus()}>Focus Save</Button>
      </Row>
    </div>
  );
}

// Never rendered. `npx tsc --noEmit` must accept the valid lines and still reject the invalid ones.
export function TypeChecks() {
  return (
    <>
      <Button variant="primary" size="lg" loading>ok</Button>
      <Button type="submit" form="f">ok</Button>
      <Button aria-label="ok" onClick={(e) => e.currentTarget.blur()}>ok</Button>
      {/* @ts-expect-error variant must be one of the three names */}
      <Button variant="oops">bad</Button>
      {/* @ts-expect-error size must be sm, md or lg */}
      <Button size="xl">bad</Button>
      {/* @ts-expect-error onClick must be a function */}
      <Button onClick="no">bad</Button>
      {/* @ts-expect-error the old boolean props are gone */}
      <Button primary>bad</Button>
    </>
  );
}

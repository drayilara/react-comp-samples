"use client";

// Spec: README.md (same folder). Edit this file only.

import { useState, useRef } from "react";

type Form = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Form, string>>;

const EMPTY: Form = { name: "", email: "", message: "" };

// PROVIDED: pure validation, do not change.
function validate(form: Form): Errors {
  const errors: Errors = {};
  if (form.name.trim() === "") errors.name = "Enter your name";
  if (!form.email.includes("@")) errors.email = "Enter a valid email";
  if (form.message.trim().length < 10) errors.message = "Write at least 10 characters";
  return errors;
}

export function ContactForm() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false); // 

  const nameInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);

  const errors = submitted ? validate(form) : {};

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    const errors = validate(form);

    if (errors.name) return nameInputRef.current?.focus();
    if (errors.email) return emailInputRef.current?.focus();
    if (errors.message) return messageInputRef.current?.focus();

    setSent(true);
  }

  function handleClear() {
    setForm(EMPTY);
    setSubmitted(false);
    setSent(false);
    nameInputRef.current?.focus();
  }

  const field = "w-full rounded border border-neutral-300 px-3 py-1.5";
  const error = "text-sm text-red-600";

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-sm space-y-3">
      <label className="block space-y-1 text-sm font-medium">
        Name
        <input ref={nameInputRef} id="name" className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        {errors.name && <span className={error}>{errors.name}</span>}
      </label>
      <label className="block space-y-1 text-sm font-medium">
        Email
        <input ref={emailInputRef} id="email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        {errors.email && <span className={error}>{errors.email}</span>}
      </label>
      <label className="block space-y-1 text-sm font-medium">
        Message
        <textarea ref={messageInputRef} id="message" rows={3} className={field} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        {errors.message && <span className={error}>{errors.message}</span>}
      </label>
      <div className="flex gap-2">
        <button type="submit" className="rounded border border-neutral-300 px-3 py-1.5 text-sm">Send</button>
        <button type="button" onClick={handleClear} className="rounded border border-neutral-300 px-3 py-1.5 text-sm">Clear</button>
      </div>
      {sent && <p role="status" className="text-sm text-green-700">Thanks, {form.name}. Message sent.</p>}
    </form>
  );
}

"use client";

// Spec: README.md (same folder). Edit this file only.

import {useState} from "react"
import { subscribe } from "./subscribe"

const btn =
  "rounded border border-neutral-300 px-3 py-1.5 hover:bg-neutral-100 disabled:opacity-40 disabled:hover:bg-transparent";

type SubscriptionStatus = "loading" | "success" | "error" | "idle"

export function SubscribeForm() {
  // TODO(you): state and handlers. `subscribe(email)` lives in ./subscribe

  //use a union of state to represent substatus
  const [status, setStatus] = useState<SubscriptionStatus>("idle")
  const [email, setEmail] = useState<string>("")


  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
      setEmail(e.target.value)
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading")
    try{
      await subscribe(email)
      setStatus("success")
    }catch(error) {
      setStatus("error")
    }
  }

  // derived states
  const buttonDisabled = !email.includes("@") || status === "loading"
  const inputDisabled = status === "loading"


  if(status === "success") {
    return <div className="flex flex-col gap-2">
        <p>
          Subscribed ✓
        </p>

       <button onClick={() => {
        setStatus("idle")
        setEmail("")
       }} type="button" className={btn}>
          Use another email
      </button>
      </div>
  }


  return (
        <form className="space-y-3" onSubmit={handleSubmit}>
        <input
          aria-label="Email"
          type="text"
          inputMode="email"
          disabled={inputDisabled}
          onChange={handleChange}
          value={email}
          placeholder="you@example.com"
          className="w-full rounded border border-neutral-300 px-3 py-2"
        />
        {status === "error" && <p>Something went wrong</p>}
        <button disabled={buttonDisabled} type="submit" className={btn}>
          {status === "loading" ? "Subscribing..." : "Subscribe"}
        </button>
      </form>
  )
}

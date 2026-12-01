"use client";

// Spec: README.md (same folder). Edit this file only.

import { useEffect, useState } from "react";

// TODO: return `value`, but only after it has stopped changing for `delay` ms.
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {

   const id = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(id)
  }, [value, delay])

  return debouncedValue;
}

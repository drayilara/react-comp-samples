"use client";

// Spec: README.md (same folder). Edit this file only.

// prop typing

type InputProps = {
  onChange: (value: string) => void;
  value: string;
  label: string;
  error?: string;
  size?: "sm" | "md" | "lg"
} & Omit<React.ComponentProps<"input">, "onChange" | "size" >

// create a size object and determine size from it.
const SIZES = {
  sm: "px-2 py-1 ",
  md: "px-3 py-2",
  lg: "px-4 py-3"
}

export function TextField({onChange, value, label, error, size = "md", className, ...rest}: InputProps) {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium">{label}</label>
      <input
        {...rest}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded border border-neutral-300 ${SIZES[size]} disabled:opacity-40 ${className ?? ""}`}
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

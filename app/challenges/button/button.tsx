"use client";

// Spec: README.md (same folder). Edit this file only.

type ButtonProps = {
  variant?: "primary" | "secondary" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
} & React.ComponentProps<"button"> // forward all the native props of "button", correctly typed.

const SIZES = { sm: "px-2 py-1 text-sm", md: "px-3 py-1.5", lg: "px-4 py-2 text-lg" };

const VARIANTS = {
    primary: "border-blue-600 bg-blue-600 text-white",
    secondary: "border-neutral-300 bg-white hover:bg-neutral-100",
    danger: "border-red-600 bg-red-600 text-white"
}

export function Button({ loading = false, size="md", variant = "secondary", type = "button",  className, children, disabled, ...rest }: ButtonProps) {
  return (
    <button 
    {...rest}
    //things you want to determine explicitly go here ⬇️ 
    type={type}
    disabled={loading || disabled} 
    className={`rounded border px-3 py-1.5 disabled:opacity-40 ${VARIANTS[variant]} ${SIZES[size]} ${className ? className : ""}`} 
    >
      {loading ? "Loading…" : children}
    </button>
  );
}

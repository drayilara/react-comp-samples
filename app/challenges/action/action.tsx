"use client";

// Spec: README.md (same folder). Edit this file only.

// props:

// props: a link has href as a string and a button has href as undefined, so checking href tells TS which shape it is.
type Shared = { variant?: "primary" | "secondary" };
type LinkProps = Shared & { href: string } & React.ComponentProps<"a">;
type ButtonProps = Shared & { href?: undefined } & React.ComponentProps<"button">;
type ActionProps = LinkProps | ButtonProps;

const BASE = "inline-block rounded border px-3 py-1.5 text-sm disabled:opacity-40";
const VARIANTS = {
  primary: "bg-blue-600 text-white border-blue-600",
  secondary: "bg-white text-neutral-900 border-neutral-300",
};

export function Action(props: ActionProps) {
  if (props.href !== undefined) {
    const { variant = "secondary", className, ...rest } = props;
    return <a {...rest} className={`${BASE} ${VARIANTS[variant]} ${className ?? ""}`} />;
  }
  const { variant = "secondary", type = "button", className, ...rest } = props;
  return <button type={type} {...rest} className={`${BASE} ${VARIANTS[variant]} ${className ?? ""}`} />;
}
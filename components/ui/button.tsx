import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "destructive";
type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leadingIcon?: ReactNode;
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  leadingIcon,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const resolvedClassName = [
    "gh-button",
    `gh-button--${variant}`,
    `gh-button--${size}`,
    loading ? "gh-button--loading" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      className={resolvedClassName}
      disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {leadingIcon ? (
        <span className="gh-button__icon">{leadingIcon}</span>
      ) : null}
      <span>{children}</span>
    </button>
  );
}

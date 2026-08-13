import type { ReactNode } from "react";

export type BadgeVariant = "neutral" | "success" | "warning" | "error" | "info";

export type BadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
};

export function Badge({
  children,
  variant = "neutral",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={["gh-badge", `gh-badge--${variant}`, className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </span>
  );
}

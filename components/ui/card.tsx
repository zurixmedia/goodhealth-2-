import type { ReactNode } from "react";

export type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <div className={["gh-card", className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}

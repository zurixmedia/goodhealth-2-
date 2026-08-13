import type { TextareaHTMLAttributes } from "react";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea({ className = "", ...props }: TextareaProps) {
  return (
    <textarea
      className={["gh-input", "gh-textarea", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

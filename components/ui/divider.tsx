export type DividerProps = {
  className?: string;
};

export function Divider({ className = "" }: DividerProps) {
  return (
    <div
      className={["gh-divider", className].filter(Boolean).join(" ")}
      aria-hidden="true"
    />
  );
}

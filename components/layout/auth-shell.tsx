import type { ReactNode } from "react";

export type AuthShellProps = {
  children: ReactNode;
  title?: string;
  subtitle?: string;
};

export function AuthShell({ children, title, subtitle }: AuthShellProps) {
  return (
    <div className="gh-shell gh-shell--auth">
      <main className="gh-auth-shell">
        <section
          className="gh-auth-panel gh-card"
          aria-label="Authentication panel"
        >
          <div className="gh-auth-panel__header">
            <div className="gh-brand gh-brand--compact">GoodHealth</div>
            {title ? <h1>{title}</h1> : null}
            {subtitle ? <p>{subtitle}</p> : null}
          </div>
          <div className="gh-auth-panel__body">{children}</div>
        </section>
      </main>
    </div>
  );
}

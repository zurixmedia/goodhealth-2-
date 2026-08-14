import Link from "next/link";
import type { ReactNode } from "react";

export type PublicShellProps = {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
};

export function PublicShell({ children, header, footer }: PublicShellProps) {
  return (
    <div className="gh-shell">
      <header className="gh-shell__header">
        <div className="gh-container gh-shell__row">
          <Link href="/" className="gh-brand" aria-label="GoodHealth home">
            GoodHealth
          </Link>
          {header ?? (
            <nav className="gh-nav" aria-label="Public navigation">
              <Link href="/">Home</Link>
              <Link href="/pricing">Pricing</Link>
              <Link href="/help">Help</Link>
              <Link href="/sign-in">Sign in</Link>
              <Link href="/sign-up">Sign up</Link>
            </nav>
          )}
        </div>
      </header>
      <main className="gh-shell__main">
        <div className="gh-container gh-shell__content">{children}</div>
      </main>
      {footer ? <footer className="gh-shell__footer">{footer}</footer> : null}
    </div>
  );
}

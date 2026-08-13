import Link from "next/link";
import type { ReactNode } from "react";

export type PatientShellProps = {
  children: ReactNode;
  title?: string;
};

export function PatientShell({ children, title }: PatientShellProps) {
  return (
    <div className="gh-shell gh-shell--app">
      <aside className="gh-sidebar" aria-label="Patient navigation">
        <div className="gh-sidebar__brand">GoodHealth</div>
        <nav className="gh-sidebar__nav" aria-label="Patient menu">
          <Link href="/patient">Overview</Link>
          <Link href="/patient/appointments">Appointments</Link>
          <Link href="/patient/subscriptions">Subscriptions</Link>
          <Link href="/patient/profile">Profile</Link>
        </nav>
      </aside>
      <div className="gh-app-layout">
        <header className="gh-app-header">
          <div>{title ?? "Patient workspace"}</div>
          <div className="gh-app-header__meta">Role: Patient</div>
        </header>
        <main className="gh-app-content">{children}</main>
      </div>
    </div>
  );
}

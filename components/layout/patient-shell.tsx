import Link from "next/link";
import type { ReactNode } from "react";
import { LogoutButton } from "./logout-button";

export type PatientShellProps = {
  children: ReactNode;
  title?: string;
};

export function PatientShell({ children, title }: PatientShellProps) {
  return (
    <div className="gh-shell gh-shell--app">
      <aside className="gh-sidebar" aria-label="Patient navigation">
        <Link href="/patient" className="gh-sidebar__brand">
          GoodHealth
        </Link>
        <nav className="gh-sidebar__nav" aria-label="Patient menu">
          <Link href="/patient">Overview</Link>
          <Link href="/patient/appointments">Appointments</Link>
          <Link href="/patient/subscriptions">Subscriptions</Link>
          <Link href="/patient/profile">Profile</Link>
        </nav>
        <div className="gh-sidebar__footer">
          <LogoutButton />
        </div>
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

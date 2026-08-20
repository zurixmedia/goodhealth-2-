import Link from "next/link";
import type { ReactNode } from "react";
import { LogoutButton } from "./logout-button";

export type DoctorShellProps = {
  children: ReactNode;
  title?: string;
};

export function DoctorShell({ children, title }: DoctorShellProps) {
  return (
    <div className="gh-shell gh-shell--app gh-shell--doctor">
      <aside
        className="gh-sidebar gh-sidebar--doctor"
        aria-label="Doctor navigation"
      >
        <Link href="/doctor" className="gh-sidebar__brand">
          GoodHealth
        </Link>
        <nav className="gh-sidebar__nav" aria-label="Doctor menu">
          <Link href="/doctor">Overview</Link>
          <Link href="/doctor/appointments">Appointments</Link>
          <Link href="/doctor/messages">Messages</Link>
          <Link href="/doctor/availability">Availability</Link>
          <Link href="/doctor/profile">Profile</Link>
        </nav>
        <div className="gh-sidebar__footer">
          <LogoutButton />
        </div>
      </aside>
      <div className="gh-app-layout">
        <header className="gh-app-header">
          <div>{title ?? "Doctor workspace"}</div>
          <div className="gh-app-header__meta">Role: Doctor</div>
        </header>
        <main className="gh-app-content">{children}</main>
      </div>
    </div>
  );
}

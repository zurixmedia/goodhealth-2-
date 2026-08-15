import { getCurrentUserFromServer } from "@/lib/auth";
import { requireRole } from "@/lib/authorization";
import { getDoctorDashboardData } from "@/lib/repositories";
import { RoleType } from "@prisma/client";

export default async function DoctorHomePage() {
  const user = await getCurrentUserFromServer();
  const authenticatedUser = requireRole(user, RoleType.DOCTOR);

  const dashboardData = await getDoctorDashboardData(authenticatedUser.id);
  const todayAppointmentCount = dashboardData.appointments.length;
  const weekAppointmentCount = dashboardData.weekAppointments.length;
  const pendingLeaveCount = dashboardData.leaveRequests.filter(
    (r) => r.status === "PENDING",
  ).length;

  return (
    <section className="gh-doctor-page">
      <header className="gh-doctor-header">
        <div>
          <div className="gh-badge gh-badge--info">Doctor overview</div>
          <h1>Welcome back, {user?.name ?? user?.email}</h1>
        </div>
        <button
          type="button"
          className="gh-button gh-button--primary gh-button--md"
        >
          New appointment
        </button>
      </header>

      <div className="gh-stat-grid">
        <article className="gh-card gh-stat-card">
          <span className="gh-stat-card__label">Today</span>
          <strong>{todayAppointmentCount}</strong>
          <small>
            {todayAppointmentCount === 1 ? "appointment" : "appointments"}
          </small>
        </article>
        <article className="gh-card gh-stat-card">
          <span className="gh-stat-card__label">This week</span>
          <strong>{weekAppointmentCount}</strong>
          <small>
            {weekAppointmentCount === 1 ? "scheduled" : "scheduled"}
          </small>
        </article>
        <article className="gh-card gh-stat-card">
          <span className="gh-stat-card__label">Leave</span>
          <strong>{pendingLeaveCount}</strong>
          <small>{pendingLeaveCount === 1 ? "pending" : "pending"}</small>
        </article>
        <article className="gh-card gh-stat-card">
          <span className="gh-stat-card__label">Status</span>
          <strong>Ready</strong>
          <small>{dashboardData.profile.verificationStatus}</small>
        </article>
      </div>

      <div className="gh-doctor-layout">
        <div className="gh-doctor-main">
          <article className="gh-card gh-panel">
            <div className="gh-panel__header">
              <div>
                <span className="gh-panel__eyebrow">Schedule</span>
                <h2>Today&apos;s appointments</h2>
              </div>
              <span className="gh-badge gh-badge--success">
                {todayAppointmentCount > 0 ? "On track" : "None scheduled"}
              </span>
            </div>

            <div className="gh-appointment-list">
              {dashboardData.appointments.length > 0 ? (
                dashboardData.appointments.map((apt) => (
                  <div key={apt.id} className="gh-appointment-item">
                    <div>
                      <strong>{apt.patient?.user?.name ?? "Patient"}</strong>
                      <span>{apt.reason ?? "Appointment"}</span>
                    </div>
                    <div className="gh-appointment-meta">
                      <time>
                        {apt.scheduledAt.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </time>
                      <span className="gh-badge gh-badge--neutral">
                        {apt.mode}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ padding: "1rem", color: "var(--gh-text-muted)" }}>
                  No appointments scheduled for today.
                </div>
              )}
            </div>
          </article>
        </div>

        <aside className="gh-doctor-side">
          <article className="gh-card gh-panel">
            <div className="gh-panel__header">
              <div>
                <span className="gh-panel__eyebrow">Patients</span>
                <h2>This week</h2>
              </div>
            </div>
            <ul className="gh-queue-list">
              {dashboardData.weekAppointments.slice(0, 3).map((apt) => (
                <li key={apt.id}>
                  <span>{apt.patient?.user?.name ?? "Patient"}</span>
                  <small>
                    {apt.scheduledAt.toLocaleDateString([], {
                      month: "short",
                      day: "numeric",
                    })}
                  </small>
                </li>
              ))}
              {weekAppointmentCount === 0 && (
                <li style={{ color: "var(--gh-text-muted)" }}>
                  <span>No appointments scheduled</span>
                </li>
              )}
            </ul>
          </article>

          <article className="gh-card gh-panel">
            <div className="gh-panel__header">
              <div>
                <span className="gh-panel__eyebrow">Status</span>
                <h2>Verification</h2>
              </div>
            </div>
            <div className="gh-profile-mini">
              <div className="gh-avatar">DR</div>
              <div>
                <strong>{user?.name ?? "Doctor"}</strong>
                <small>
                  {dashboardData.profile.specialization ?? "Specialist"}
                </small>
              </div>
            </div>
            <div
              className={`gh-badge ${
                dashboardData.profile.verificationStatus === "APPROVED"
                  ? "gh-badge--success"
                  : dashboardData.profile.verificationStatus === "PENDING"
                    ? "gh-badge--warning"
                    : "gh-badge--error"
              }`}
            >
              {dashboardData.profile.verificationStatus}
            </div>
          </article>
        </aside>
      </div>
    </section>
  );
}

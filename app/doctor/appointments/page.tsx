import { getCurrentUserFromServer } from "@/lib/auth";
import { requireRole } from "@/lib/authorization";
import { getDoctorAppointmentHistory } from "@/lib/repositories";
import { RoleType } from "@prisma/client";

function getStatusBadgeColor(status: string): string {
  switch (status.toLowerCase()) {
    case "confirmed":
    case "upcoming":
      return "gh-badge--success";
    case "pending":
      return "gh-badge--warning";
    case "completed":
      return "gh-badge--neutral";
    case "cancelled":
      return "gh-badge--warning";
    default:
      return "gh-badge--neutral";
  }
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

function getDayOfWeek(date: Date): string {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return days[date.getDay()];
}

export default async function DoctorAppointmentsPage() {
  const user = await getCurrentUserFromServer();
  const authenticatedUser = requireRole(user, RoleType.DOCTOR);

  const appointmentHistory = await getDoctorAppointmentHistory(
    authenticatedUser.id,
  );

  const confirmedCount = appointmentHistory.filter(
    (a) =>
      a.status.toLowerCase() === "confirmed" ||
      a.status.toLowerCase() === "upcoming",
  ).length;

  return (
    <section className="gh-doctor-page">
      <header className="gh-doctor-header">
        <div>
          <div className="gh-badge gh-badge--info">Appointments</div>
          <h1>Upcoming schedule</h1>
        </div>
        <button
          type="button"
          className="gh-button gh-button--primary gh-button--md"
        >
          Add visit
        </button>
      </header>

      <div className="gh-doctor-layout">
        <div className="gh-doctor-main">
          <article className="gh-card gh-panel">
            <div className="gh-panel__header">
              <div>
                <span className="gh-panel__eyebrow">This week</span>
                <h2>Patient visits</h2>
              </div>
              <span className="gh-badge gh-badge--success">
                {confirmedCount}{" "}
                {confirmedCount === 1 ? "confirmed" : "confirmed"}
              </span>
            </div>

            <div className="gh-list-stack">
              {appointmentHistory.length === 0 ? (
                <p style={{ padding: "1rem", color: "var(--gh-text-muted)" }}>
                  No appointments scheduled
                </p>
              ) : (
                appointmentHistory.map((appointment) => (
                  <div key={appointment.id} className="gh-list-item">
                    <div>
                      <strong>
                        {appointment.patient?.user?.name || "Unknown Patient"}
                      </strong>
                      <span>{appointment.notes || "Patient visit"}</span>
                    </div>
                    <div className="gh-list-item__meta">
                      <time>
                        {getDayOfWeek(new Date(appointment.scheduledAt))}{" "}
                        {formatTime(new Date(appointment.scheduledAt))}
                      </time>
                      <span
                        className={`gh-badge ${getStatusBadgeColor(appointment.status)}`}
                      >
                        {appointment.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </article>
        </div>

        <aside className="gh-doctor-side">
          <article className="gh-card gh-panel">
            <div className="gh-panel__header">
              <div>
                <span className="gh-panel__eyebrow">Queue</span>
                <h2>Action items</h2>
              </div>
            </div>
            <ul className="gh-queue-list">
              <li>
                <span>Review lab results</span>
                <small>2 items</small>
              </li>
              <li>
                <span>Confirm discharge plan</span>
                <small>1 item</small>
              </li>
              <li>
                <span>Message recovery team</span>
                <small>3 items</small>
              </li>
            </ul>
          </article>
        </aside>
      </div>
    </section>
  );
}

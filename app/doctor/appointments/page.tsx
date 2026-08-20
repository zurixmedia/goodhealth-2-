import { getCurrentUserFromServer } from "@/lib/auth";
import { requireRole } from "@/lib/authorization";
import { getDoctorAppointmentHistory } from "@/lib/repositories";
import { DoctorAppointmentsList } from "@/components/telehealth/DoctorAppointmentsList";
import { RoleType } from "@prisma/client";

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

            {appointmentHistory.length === 0 ? (
              <p style={{ padding: "1rem", color: "var(--gh-text-muted)" }}>
                No appointments scheduled
              </p>
            ) : (
              <DoctorAppointmentsList appointments={appointmentHistory} />
            )}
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

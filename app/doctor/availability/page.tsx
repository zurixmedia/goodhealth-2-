import { getCurrentUserFromServer } from "@/lib/auth";
import { requireRole } from "@/lib/authorization";
import {
  getDoctorAvailabilitySchedule,
  getDoctorLeaveRequests,
} from "@/lib/repositories";
import { RoleType } from "@prisma/client";

function getStatusBadgeColor(status: string): string {
  if (status.toLowerCase() === "approved") return "gh-badge--success";
  if (status.toLowerCase() === "pending") return "gh-badge--warning";
  if (status.toLowerCase() === "rejected") return "gh-badge--warning";
  return "gh-badge--neutral";
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function getDayOfWeek(date: Date): string {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return days[date.getDay()];
}

export default async function DoctorAvailabilityPage() {
  const user = await getCurrentUserFromServer();
  const authenticatedUser = requireRole(user, RoleType.DOCTOR);

  const availabilitySchedule = await getDoctorAvailabilitySchedule(
    authenticatedUser.id,
  );
  const leaveRequests = await getDoctorLeaveRequests(authenticatedUser.id);

  // Group availability by day of week
  const availabilityByDay: { [key: string]: typeof availabilitySchedule } = {};
  availabilitySchedule.forEach((slot) => {
    const dayKey = getDayOfWeek(new Date(slot.dayOfWeek));
    if (!availabilityByDay[dayKey]) {
      availabilityByDay[dayKey] = [];
    }
    availabilityByDay[dayKey].push(slot);
  });

  return (
    <section className="gh-doctor-page">
      <header className="gh-doctor-header">
        <div>
          <div className="gh-badge gh-badge--info">Availability</div>
          <h1>Schedule overview</h1>
        </div>
        <button
          type="button"
          className="gh-button gh-button--secondary gh-button--md"
        >
          Manage slots
        </button>
      </header>

      <div className="gh-panel-grid">
        <article className="gh-card gh-panel">
          <div className="gh-panel__header">
            <div>
              <span className="gh-panel__eyebrow">This week</span>
              <h2>Open slots</h2>
            </div>
            <span className="gh-badge gh-badge--success">
              {availabilitySchedule.length} available
            </span>
          </div>

          {availabilitySchedule.length === 0 ? (
            <p
              style={{
                padding: "1rem",
                color: "var(--gh-text-muted)",
              }}
            >
              No availability scheduled
            </p>
          ) : (
            <div className="gh-mini-grid">
              {availabilitySchedule.slice(0, 4).map((slot, idx) => (
                <div key={idx} className="gh-mini-card">
                  <strong>{getDayOfWeek(new Date(slot.dayOfWeek))}</strong>
                  <span>{formatTime(new Date(slot.startTime))}</span>
                  <span>{formatTime(new Date(slot.endTime))}</span>
                </div>
              ))}
            </div>
          )}
        </article>

        <article className="gh-card gh-panel">
          <div className="gh-panel__header">
            <div>
              <span className="gh-panel__eyebrow">Leave</span>
              <h2>Requests</h2>
            </div>
          </div>
          {leaveRequests.length === 0 ? (
            <p
              style={{
                padding: "1rem",
                color: "var(--gh-text-muted)",
              }}
            >
              No leave requests
            </p>
          ) : (
            <div className="gh-list-stack">
              {leaveRequests.map((request) => (
                <div
                  key={request.id}
                  className="gh-list-item gh-list-item--compact"
                >
                  <div>
                    <strong>{request.reason || "Leave"}</strong>
                    <span>
                      {formatDate(new Date(request.startDate))} -{" "}
                      {formatDate(new Date(request.endDate))}
                    </span>
                  </div>
                  <span
                    className={`gh-badge ${getStatusBadgeColor(request.status)}`}
                  >
                    {request.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </article>
      </div>
    </section>
  );
}

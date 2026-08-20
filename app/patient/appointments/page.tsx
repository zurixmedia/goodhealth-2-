import { getCurrentUserFromServer } from "@/lib/auth";
import { requireRole } from "@/lib/authorization";
import { getPatientAppointmentHistory } from "@/lib/repositories";
import { PatientAppointmentsList } from "@/components/telehealth/PatientAppointmentsList";
import { RoleType } from "@prisma/client";

export default async function PatientAppointmentsPage() {
  const user = await getCurrentUserFromServer();
  const authenticatedUser = requireRole(user, RoleType.PATIENT);

  const appointments = await getPatientAppointmentHistory(authenticatedUser.id);

  return (
    <section className="gh-patient-entry">
      <div className="gh-page-header">
        <div className="gh-badge gh-badge--info">Appointments</div>
        <h1>Your Appointments</h1>
        <p>Manage and view all your scheduled appointments with doctors.</p>
      </div>

      {appointments.length === 0 ? (
        <div className="gh-card">
          <p className="gh-text--center gh-text--muted">
            No appointments found. Book a visit with a doctor to get started.
          </p>
        </div>
      ) : (
        <PatientAppointmentsList appointments={appointments} />
      )}
    </section>
  );
}

import { getCurrentUserFromServer } from "@/lib/auth";
import { requireRole } from "@/lib/authorization";
import { getPatientDashboardData } from "@/lib/repositories";
import { RoleType } from "@prisma/client";

export default async function PatientHomePage() {
  const user = await getCurrentUserFromServer();
  const authenticatedUser = requireRole(user, RoleType.PATIENT);

  const dashboardData = await getPatientDashboardData(authenticatedUser.id);

  const upcomingCount = dashboardData.appointments.length;
  const hasSubscription = !!dashboardData.profile.subscription;

  return (
    <section className="gh-patient-entry">
      <div className="gh-page-header">
        <div className="gh-badge gh-badge--info">Patient app</div>
        <h1>Welcome back, {user?.name ?? user?.email}</h1>
        <p>
          Access your appointments, review your care status, and manage your
          membership.
        </p>
      </div>

      <div className="gh-plan-grid gh-plan-grid--wide">
        <article className="gh-card gh-plan-card">
          <div className="gh-plan-card__header">
            <span>Appointments</span>
            <span className="gh-badge gh-badge--neutral">Active</span>
          </div>
          <div className="gh-plan-card__price">{upcomingCount}</div>
          <p>
            {upcomingCount > 0
              ? `You have ${upcomingCount} upcoming appointment${upcomingCount !== 1 ? "s" : ""}. Review and manage your schedule.`
              : "No upcoming appointments. Book a visit with a doctor."}
          </p>
        </article>

        <article className="gh-card gh-plan-card">
          <div className="gh-plan-card__header">
            <span>Membership</span>
            <span
              className={`gh-badge ${
                hasSubscription ? "gh-badge--success" : "gh-badge--warning"
              }`}
            >
              {hasSubscription ? "Active" : "Inactive"}
            </span>
          </div>
          <h3>Care plan</h3>
          <p>
            {hasSubscription
              ? "Your subscription is active. Access all benefits and features."
              : "Subscribe to a care plan to unlock booking and benefits."}
          </p>
        </article>

        <article className="gh-card gh-plan-card">
          <div className="gh-plan-card__header">
            <span>Account</span>
            <span className="gh-badge gh-badge--neutral">Set up</span>
          </div>
          <h3>Profile status</h3>
          <p>
            Complete your profile to get personalized care recommendations and
            improve appointment booking.
          </p>
        </article>
      </div>
    </section>
  );
}

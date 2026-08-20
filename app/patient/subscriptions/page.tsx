import { getCurrentUserFromServer } from "@/lib/auth";
import { requireRole } from "@/lib/authorization";
import { getPatientSubscriptionData } from "@/lib/repositories";
import { RoleType } from "@prisma/client";

export default async function PatientSubscriptionsPage() {
  const user = await getCurrentUserFromServer();
  const authenticatedUser = requireRole(user, RoleType.PATIENT);

  const subscription = await getPatientSubscriptionData(authenticatedUser.id);

  return (
    <section className="gh-patient-entry">
      <div className="gh-page-header">
        <div className="gh-badge gh-badge--info">Subscriptions</div>
        <h1>Your Care Plan</h1>
        <p>Manage your subscription and membership details.</p>
      </div>

      {!subscription ? (
        <div className="gh-card">
          <div className="gh-plan-card__header">
            <span>No Active Subscription</span>
            <span className="gh-badge gh-badge--warning">Inactive</span>
          </div>
          <p className="gh-text--center gh-text--muted">
            Subscribe to a care plan to unlock doctor appointments and exclusive
            benefits.
          </p>
          <div className="gh-form__controls">
            <a href="/pricing" className="gh-button">
              View Plans
            </a>
          </div>
        </div>
      ) : (
        <article className="gh-card gh-plan-card">
          <div className="gh-plan-card__header">
            <span>{subscription.plan?.name ?? "Care Plan"}</span>
            <span className="gh-badge gh-badge--success">Active</span>
          </div>
          <div className="gh-plan-card__price">
            {subscription.plan?.priceCents
              ? `$${(subscription.plan.priceCents / 100).toFixed(2)}`
              : "Custom"}
          </div>
          <p>
            {subscription.plan?.description ?? "Access to healthcare services."}
          </p>

          <div className="gh-card-divider" />

          <div className="gh-card__content">
            <p>
              <strong>Status:</strong> {subscription.status}
            </p>
            {subscription.startDate && (
              <p>
                <strong>Start Date:</strong>{" "}
                {new Date(subscription.startDate).toLocaleDateString()}
              </p>
            )}
            {subscription.endDate && (
              <p>
                <strong>End Date:</strong>{" "}
                {new Date(subscription.endDate).toLocaleDateString()}
              </p>
            )}
            {subscription.familyMembers &&
              subscription.familyMembers.length > 0 && (
                <div>
                  <strong>
                    Family Members ({subscription.familyMembers.length}):
                  </strong>
                  <ul className="gh-list">
                    {subscription.familyMembers.map((member) => (
                      <li key={member.id}>{member.fullName}</li>
                    ))}
                  </ul>
                </div>
              )}
          </div>
        </article>
      )}
    </section>
  );
}

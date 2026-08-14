import { getCurrentUserFromServer } from "@/lib/auth";

export default async function PatientHomePage() {
  const user = await getCurrentUserFromServer();

  return (
    <section className="gh-patient-entry">
      <div className="gh-page-header">
        <div className="gh-badge gh-badge--info">Patient app</div>
        <h1>Welcome back</h1>
        <p>
          Access your patient workspace, review your care status, and continue
          with your next steps.
        </p>
      </div>

      <div className="gh-plan-grid gh-plan-grid--wide">
        <article className="gh-card gh-plan-card">
          <div className="gh-plan-card__header">
            <span>Overview</span>
            <span className="gh-badge gh-badge--neutral">Active</span>
          </div>
          <div className="gh-plan-card__price">
            {user?.name ?? user?.email ?? "Your account"}
          </div>
          <p>
            This patient entry screen establishes the authenticated application
            boundary and the first protected shell structure.
          </p>
        </article>

        <article className="gh-card gh-plan-card">
          <div className="gh-plan-card__header">
            <span>Care status</span>
            <span className="gh-badge gh-badge--success">Ready</span>
          </div>
          <h3>Next steps</h3>
          <p>
            The patient workspace is intentionally limited to the shell and
            entry structure supported by the supplied patient references.
          </p>
        </article>

        <article className="gh-card gh-plan-card">
          <div className="gh-plan-card__header">
            <span>Access</span>
            <span className="gh-badge gh-badge--warning">Protected</span>
          </div>
          <h3>Authorization layer</h3>
          <p>
            This route is protected server-side and only accessible to users
            with the patient role.
          </p>
        </article>
      </div>
    </section>
  );
}

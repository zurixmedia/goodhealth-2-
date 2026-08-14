import { getCurrentUserFromServer } from "@/lib/auth";

export default async function DoctorHomePage() {
  const user = await getCurrentUserFromServer();

  return (
    <section className="gh-patient-entry">
      <div className="gh-page-header">
        <div className="gh-badge gh-badge--info">Doctor app</div>
        <h1>Practice overview</h1>
        <p>
          This is the protected doctor application boundary. It is intentionally
          limited to the shell and authorization structure for this task.
        </p>
      </div>

      <div className="gh-plan-grid gh-plan-grid--wide">
        <article className="gh-card gh-plan-card">
          <div className="gh-plan-card__header">
            <span>Profile</span>
            <span className="gh-badge gh-badge--neutral">Verified</span>
          </div>
          <div className="gh-plan-card__price">
            {user?.name ?? user?.email ?? "Doctor account"}
          </div>
          <p>
            The doctor route is protected server-side and remains separated from
            any patient-only boundary.
          </p>
        </article>

        <article className="gh-card gh-plan-card">
          <div className="gh-plan-card__header">
            <span>Workspace</span>
            <span className="gh-badge gh-badge--success">Ready</span>
          </div>
          <h3>Protected route</h3>
          <p>
            Doctor-specific application access is enforced outside the client to
            prevent role bypass.
          </p>
        </article>

        <article className="gh-card gh-plan-card">
          <div className="gh-plan-card__header">
            <span>Boundary</span>
            <span className="gh-badge gh-badge--warning">Role-aware</span>
          </div>
          <h3>Access model</h3>
          <p>
            Only authenticated users with the doctor role may access this shell.
          </p>
        </article>
      </div>
    </section>
  );
}

import { getCurrentUserFromServer } from "@/lib/auth";
import { requireRole } from "@/lib/authorization";
import { getDoctorProfileData } from "@/lib/repositories";
import { RoleType } from "@prisma/client";

function getVerificationBadgeColor(status: string): string {
  if (status.toLowerCase() === "approved") return "gh-badge--success";
  if (status.toLowerCase() === "pending") return "gh-badge--warning";
  if (status.toLowerCase() === "rejected") return "gh-badge--warning";
  return "gh-badge--neutral";
}

function getInitials(name: string): string {
  const parts = name.split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
}

export default async function DoctorProfilePage() {
  const user = await getCurrentUserFromServer();
  const authenticatedUser = requireRole(user, RoleType.DOCTOR);

  const doctorProfile = await getDoctorProfileData(authenticatedUser.id);

  return (
    <section className="gh-doctor-page">
      <header className="gh-doctor-header">
        <div>
          <div className="gh-badge gh-badge--info">Profile</div>
          <h1>Doctor account</h1>
        </div>
        <button
          type="button"
          className="gh-button gh-button--secondary gh-button--md"
        >
          Edit profile
        </button>
      </header>

      <div className="gh-panel-grid">
        <article className="gh-card gh-panel">
          <div className="gh-profile-mini">
            <div className="gh-avatar">
              {getInitials(doctorProfile.user.name || "DR")}
            </div>
            <div>
              <strong>{doctorProfile.user.name || "Doctor"}</strong>
              <small>
                {doctorProfile.doctorProfile?.specialization ||
                  "Medical Professional"}
              </small>
            </div>
          </div>
          <div
            className={`gh-badge ${getVerificationBadgeColor(
              doctorProfile.doctorProfile?.verificationStatus || "PENDING",
            )}`}
          >
            {doctorProfile.doctorProfile?.verificationStatus || "Pending"}
          </div>
        </article>

        <article className="gh-card gh-panel">
          <div className="gh-panel__header">
            <div>
              <span className="gh-panel__eyebrow">Details</span>
              <h2>Practice profile</h2>
            </div>
          </div>

          <div className="gh-meta-list">
            <div>
              <label>Specialty</label>
              <span>
                {doctorProfile.doctorProfile?.specialization || "Not specified"}
              </span>
            </div>
            <div>
              <label>Hospital</label>
              <span>
                {doctorProfile.doctorProfile?.hospital?.name ||
                  "Not affiliated"}
              </span>
            </div>
            <div>
              <label>Email</label>
              <span>{doctorProfile.user.email}</span>
            </div>
          </div>
        </article>

        <article className="gh-card gh-panel">
          <div className="gh-panel__header">
            <div>
              <span className="gh-panel__eyebrow">Security</span>
              <h2>Account status</h2>
            </div>
          </div>

          <div className="gh-meta-list">
            <div>
              <label>Verification</label>
              <span>
                {doctorProfile.doctorProfile?.verificationStatus || "Pending"}
              </span>
            </div>
            <div>
              <label>Account status</label>
              <span>{doctorProfile.user.status || "Active"}</span>
            </div>
            <div>
              <label>License number</label>
              <span>
                {doctorProfile.doctorProfile?.licenseNumber || "Not provided"}
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

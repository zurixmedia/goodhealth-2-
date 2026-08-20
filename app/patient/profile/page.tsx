import { getCurrentUserFromServer } from "@/lib/auth";
import { requireRole } from "@/lib/authorization";
import { getPatientProfileData } from "@/lib/repositories";
import { RoleType } from "@prisma/client";

export default async function PatientProfilePage() {
  const user = await getCurrentUserFromServer();
  const authenticatedUser = requireRole(user, RoleType.PATIENT);

  const profileData = await getPatientProfileData(authenticatedUser.id);

  return (
    <section className="gh-patient-entry">
      <div className="gh-page-header">
        <div className="gh-badge gh-badge--info">Profile</div>
        <h1>Your Profile</h1>
        <p>View and manage your personal and health information.</p>
      </div>

      <div className="gh-form-grid">
        <article className="gh-card">
          <h3>Account Information</h3>
          <div className="gh-card__content">
            <p>
              <strong>Name:</strong> {profileData.user.name ?? "Not set"}
            </p>
            <p>
              <strong>Email:</strong> {profileData.user.email}
            </p>
            <p>
              <strong>Account Status:</strong> {profileData.user.status}
            </p>
          </div>
        </article>

        {profileData.patientProfile && (
          <article className="gh-card">
            <h3>Health Profile</h3>
            <div className="gh-card__content">
              {profileData.patientProfile.healthInformation?.bloodGroup && (
                <p>
                  <strong>Blood Type:</strong>{" "}
                  {profileData.patientProfile.healthInformation.bloodGroup}
                </p>
              )}
              {profileData.patientProfile.healthInformation?.genotype && (
                <p>
                  <strong>Genotype:</strong>{" "}
                  {profileData.patientProfile.healthInformation.genotype}
                </p>
              )}
              {profileData.patientProfile.emergencyContactName && (
                <p>
                  <strong>Emergency Contact:</strong>{" "}
                  {profileData.patientProfile.emergencyContactName}
                </p>
              )}
              {profileData.patientProfile.emergencyContactPhone && (
                <p>
                  <strong>Emergency Contact Phone:</strong>{" "}
                  {profileData.patientProfile.emergencyContactPhone}
                </p>
              )}
            </div>
          </article>
        )}

        {profileData.patientProfile?.healthInformation?.allergies &&
          profileData.patientProfile.healthInformation.allergies.length > 0 && (
            <article className="gh-card">
              <h3>Allergies</h3>
              <div className="gh-card__content">
                <ul className="gh-list">
                  {profileData.patientProfile.healthInformation.allergies.map(
                    (allergy, idx) => (
                      <li key={idx}>{allergy}</li>
                    ),
                  )}
                </ul>
              </div>
            </article>
          )}

        {profileData.patientProfile?.healthInformation?.chronicConditions &&
          profileData.patientProfile.healthInformation.chronicConditions
            .length > 0 && (
            <article className="gh-card">
              <h3>Chronic Conditions</h3>
              <div className="gh-card__content">
                <ul className="gh-list">
                  {profileData.patientProfile.healthInformation.chronicConditions.map(
                    (condition, idx) => (
                      <li key={idx}>{condition}</li>
                    ),
                  )}
                </ul>
              </div>
            </article>
          )}
      </div>
    </section>
  );
}

import { redirect } from "next/navigation";
import { RoleType } from "@prisma/client";

import { PublicShell } from "@/components/layout";
import { PublicLandingPage } from "@/components/landing/public-landing";
import { getCurrentUserFromServer } from "@/lib/auth";

export default async function PublicHomePage() {
  const user = await getCurrentUserFromServer();

  // Redirect authenticated users to their dashboard
  if (user) {
    if (user.roles.includes(RoleType.PATIENT)) {
      redirect("/patient");
    } else if (user.roles.includes(RoleType.DOCTOR)) {
      redirect("/doctor");
    }
  }

  return (
    <PublicShell>
      <PublicLandingPage />
    </PublicShell>
  );
}

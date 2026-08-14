import { redirect } from "next/navigation";
import { RoleType } from "@prisma/client";

import { PatientShell } from "@/components/layout";
import { getCurrentUserFromServer } from "@/lib/auth";

export default async function PatientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUserFromServer();

  if (!user) {
    redirect("/sign-in");
  }

  if (!user.roles.includes(RoleType.PATIENT)) {
    redirect("/");
  }

  return <PatientShell title="Patient workspace">{children}</PatientShell>;
}

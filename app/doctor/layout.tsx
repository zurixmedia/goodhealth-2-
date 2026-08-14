import { redirect } from "next/navigation";
import { RoleType } from "@prisma/client";

import { DoctorShell } from "@/components/layout";
import { getCurrentUserFromServer } from "@/lib/auth";

export default async function DoctorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUserFromServer();

  if (!user) {
    redirect("/sign-in");
  }

  if (!user.roles.includes(RoleType.DOCTOR)) {
    redirect("/");
  }

  return <DoctorShell title="Doctor workspace">{children}</DoctorShell>;
}

import { redirect } from "next/navigation";
import { RoleType } from "@prisma/client";

import { getCurrentUserFromServer } from "@/lib/auth";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUserFromServer();

  // Redirect authenticated users to their dashboard
  if (user) {
    if (user.roles.includes(RoleType.PATIENT)) {
      redirect("/patient");
    } else if (user.roles.includes(RoleType.DOCTOR)) {
      redirect("/doctor");
    } else {
      // If user has no recognized role, redirect to public
      redirect("/");
    }
  }

  return <>{children}</>;
}

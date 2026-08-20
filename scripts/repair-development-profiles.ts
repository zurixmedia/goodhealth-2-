import { RoleType } from "@prisma/client";
import { prisma } from "../lib/prisma";

async function main() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Development profile repair cannot run in production.");
  }

  if (process.env.DEV_PROFILE_REPAIR_CONFIRM !== "YES") {
    throw new Error(
      "Set DEV_PROFILE_REPAIR_CONFIRM=YES to repair missing development profiles.",
    );
  }

  const users = await prisma.user.findMany({
    where: {
      roles: {
        some: {
          role: { in: [RoleType.PATIENT, RoleType.DOCTOR] },
        },
      },
    },
    include: {
      roles: true,
      patientProfile: true,
      doctorProfile: true,
    },
  });

  const patientUserIds = users
    .filter(
      (user) =>
        user.roles.some((entry) => entry.role === RoleType.PATIENT) &&
        !user.patientProfile,
    )
    .map((user) => ({ userId: user.id }));
  const doctorUserIds = users
    .filter(
      (user) =>
        user.roles.some((entry) => entry.role === RoleType.DOCTOR) &&
        !user.doctorProfile,
    )
    .map((user) => ({ userId: user.id }));

  await prisma.$transaction([
    prisma.patientProfile.createMany({ data: patientUserIds }),
    prisma.doctorProfile.createMany({ data: doctorUserIds }),
  ]);

  console.log(
    JSON.stringify(
      {
        repairedPatients: patientUserIds.length,
        repairedDoctors: doctorUserIds.length,
      },
      null,
      2,
    ),
  );
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

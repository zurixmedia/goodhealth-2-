import { prisma } from "./prisma";
import { requireResourceOwnership } from "./authorization";

type AuthUser = { id: string };

/**
 * Patient dashboard data repository
 * Fetches patient profile, upcoming appointments, subscription, and related metadata
 * Authorization: Patient can only access own data
 */
export async function getPatientDashboardData(
  patientUserId: string,
  authenticatedUserId?: string,
) {
  // Verify the authenticated user is requesting their own data
  if (authenticatedUserId && authenticatedUserId !== patientUserId) {
    throw new Error("Resource access denied");
  }

  const user = await prisma.user.findUnique({
    where: { id: patientUserId },
    include: {
      patientProfile: {
        include: {
          subscription: true,
          healthInformation: true,
        },
      },
    },
  });

  if (!user || !user.patientProfile) {
    throw new Error("Patient profile not found");
  }

  // Get upcoming appointments (next 30 days)
  const thirtyDaysFromNow = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  const appointments = await prisma.appointment.findMany({
    where: {
      patientId: user.patientProfile.id,
      scheduledAt: {
        lte: thirtyDaysFromNow,
      },
      status: {
        in: ["PENDING", "CONFIRMED", "UPCOMING"],
      },
    },
    include: {
      doctor: {
        include: {
          user: true,
        },
      },
      hospital: true,
    },
    orderBy: {
      scheduledAt: "asc",
    },
    take: 10,
  });

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      status: user.status,
    },
    profile: user.patientProfile,
    appointments,
  };
}

/**
 * Doctor dashboard data repository
 * Fetches doctor profile, today's appointments, care queue, and verification status
 * Authorization: Doctor can only access own data
 */
export async function getDoctorDashboardData(
  doctorUserId: string,
  authenticatedUserId?: string,
) {
  // Verify the authenticated user is requesting their own data
  if (authenticatedUserId && authenticatedUserId !== doctorUserId) {
    throw new Error("Resource access denied");
  }

  const user = await prisma.user.findUnique({
    where: { id: doctorUserId },
    include: {
      doctorProfile: {
        include: {
          hospital: true,
        },
      },
    },
  });

  if (!user || !user.doctorProfile) {
    throw new Error("Doctor profile not found");
  }

  // Get today's and upcoming appointments
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrowStart = new Date(today);
  tomorrowStart.setDate(today.getDate() + 1);

  const todayAppointments = await prisma.appointment.findMany({
    where: {
      doctorId: user.doctorProfile.id,
      scheduledAt: {
        gte: today,
        lt: tomorrowStart,
      },
    },
    include: {
      patient: {
        include: {
          user: true,
        },
      },
      hospital: true,
    },
    orderBy: {
      scheduledAt: "asc",
    },
  });

  // Get upcoming appointments this week
  const weekEnd = new Date(today);
  weekEnd.setDate(today.getDate() + 7);

  const weekAppointments = await prisma.appointment.findMany({
    where: {
      doctorId: user.doctorProfile.id,
      scheduledAt: {
        gte: today,
        lt: weekEnd,
      },
      status: {
        in: ["PENDING", "CONFIRMED", "UPCOMING"],
      },
    },
    include: {
      patient: {
        include: {
          user: true,
        },
      },
      hospital: true,
    },
    orderBy: {
      scheduledAt: "asc",
    },
    take: 15,
  });

  // Get doctor's availability for the week
  const availability = await prisma.availability.findMany({
    where: {
      doctorId: user.doctorProfile.id,
      dayOfWeek: {
        gte: today.getDay(),
        lte: (today.getDay() + 6) % 7,
      },
    },
  });

  // Get pending leave requests
  const leaveRequests = await prisma.leaveRequest.findMany({
    where: {
      doctorId: user.doctorProfile.id,
      status: "PENDING",
    },
  });

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      status: user.status,
    },
    profile: user.doctorProfile,
    appointments: todayAppointments,
    weekAppointments,
    availability,
    leaveRequests,
  };
}

/**
 * Get patient's subscription and membership details
 * Authorization: Patient can only access own subscription
 */
export async function getPatientSubscriptionData(
  patientUserId: string,
  authenticatedUserId?: string,
) {
  if (authenticatedUserId && authenticatedUserId !== patientUserId) {
    throw new Error("Resource access denied");
  }

  const patientProfile = await prisma.patientProfile.findUnique({
    where: { userId: patientUserId },
    include: {
      subscription: {
        include: {
          plan: true,
          familyMembers: true,
          paymentMethods: true,
        },
      },
    },
  });

  if (!patientProfile) {
    throw new Error("Patient profile not found");
  }

  return patientProfile.subscription;
}

/**
 * Get patient profile details for edit/view
 * Authorization: Patient can only access own profile
 */
export async function getPatientProfileData(
  patientUserId: string,
  authenticatedUserId?: string,
) {
  if (authenticatedUserId && authenticatedUserId !== patientUserId) {
    throw new Error("Resource access denied");
  }

  const user = await prisma.user.findUnique({
    where: { id: patientUserId },
    include: {
      profile: true,
      patientProfile: {
        include: {
          healthInformation: true,
        },
      },
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      status: user.status,
    },
    profile: user.profile,
    patientProfile: user.patientProfile,
  };
}

/**
 * Get doctor profile details for edit/view and verification status
 * Authorization: Doctor can only access own profile
 */
export async function getDoctorProfileData(
  doctorUserId: string,
  authenticatedUserId?: string,
) {
  if (authenticatedUserId && authenticatedUserId !== doctorUserId) {
    throw new Error("Resource access denied");
  }

  const user = await prisma.user.findUnique({
    where: { id: doctorUserId },
    include: {
      profile: true,
      doctorProfile: {
        include: {
          hospital: true,
        },
      },
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      status: user.status,
    },
    profile: user.profile,
    doctorProfile: user.doctorProfile,
  };
}

/**
 * Get patient's appointment history
 * Authorization: Patient can only access own appointments
 */
export async function getPatientAppointmentHistory(
  patientUserId: string,
  authenticatedUserId?: string,
  limit = 20,
) {
  if (authenticatedUserId && authenticatedUserId !== patientUserId) {
    throw new Error("Resource access denied");
  }

  const patientProfile = await prisma.patientProfile.findUnique({
    where: { userId: patientUserId },
  });

  if (!patientProfile) {
    throw new Error("Patient profile not found");
  }

  return prisma.appointment.findMany({
    where: {
      patientId: patientProfile.id,
    },
    include: {
      doctor: {
        include: {
          user: true,
        },
      },
      hospital: true,
    },
    orderBy: {
      scheduledAt: "desc",
    },
    take: limit,
  });
}

/**
 * Get doctor's appointment history
 * Authorization: Doctor can only access own appointments
 */
export async function getDoctorAppointmentHistory(
  doctorUserId: string,
  authenticatedUserId?: string,
  limit = 20,
) {
  if (authenticatedUserId && authenticatedUserId !== doctorUserId) {
    throw new Error("Resource access denied");
  }

  const doctorProfile = await prisma.doctorProfile.findUnique({
    where: { userId: doctorUserId },
  });

  if (!doctorProfile) {
    throw new Error("Doctor profile not found");
  }

  return prisma.appointment.findMany({
    where: {
      doctorId: doctorProfile.id,
    },
    include: {
      patient: {
        include: {
          user: true,
        },
      },
      hospital: true,
    },
    orderBy: {
      scheduledAt: "desc",
    },
    take: limit,
  });
}

/**
 * Get doctor's availability schedule
 * Authorization: Doctor can only access own availability
 */
export async function getDoctorAvailabilitySchedule(
  doctorUserId: string,
  authenticatedUserId?: string,
) {
  if (authenticatedUserId && authenticatedUserId !== doctorUserId) {
    throw new Error("Resource access denied");
  }

  const doctorProfile = await prisma.doctorProfile.findUnique({
    where: { userId: doctorUserId },
  });

  if (!doctorProfile) {
    throw new Error("Doctor profile not found");
  }

  return prisma.availability.findMany({
    where: {
      doctorId: doctorProfile.id,
    },
    orderBy: {
      dayOfWeek: "asc",
    },
  });
}

/**
 * Get doctor's leave requests
 * Authorization: Doctor can only access own leave requests
 */
export async function getDoctorLeaveRequests(
  doctorUserId: string,
  authenticatedUserId?: string,
  limit = 20,
) {
  if (authenticatedUserId && authenticatedUserId !== doctorUserId) {
    throw new Error("Resource access denied");
  }

  const doctorProfile = await prisma.doctorProfile.findUnique({
    where: { userId: doctorUserId },
  });

  if (!doctorProfile) {
    throw new Error("Doctor profile not found");
  }

  return prisma.leaveRequest.findMany({
    where: {
      doctorId: doctorProfile.id,
    },
    orderBy: {
      startDate: "desc",
    },
    take: limit,
  });
}

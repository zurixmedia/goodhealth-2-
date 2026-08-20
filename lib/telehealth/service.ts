import {
  AppointmentMode,
  AppointmentStatus,
  DoctorVerificationStatus,
  CallType,
} from "@prisma/client";
import { prisma } from "../prisma";
import { UserSafe } from "../auth";
import {
  requireActiveAccount,
  requireAuthenticatedUser,
  AuthorizationUser,
} from "../authorization";
import {
  createDailyRoom,
  createDailyMeetingToken,
  getDailyConfig,
} from "./daily-client";

export const TELEHEALTH_CONSTANTS = {
  JOIN_EARLY_BUFFER_MINUTES: 10,
  JOIN_EXPIRY_BUFFER_MINUTES: 60,
} as const;

export interface TelehealthSessionResult {
  isConfigured: boolean;
  appointmentId: string;
  callId: string | null;
  roomUrl: string | null;
  roomName: string | null;
  token: string | null;
  role: "PATIENT" | "DOCTOR";
  scheduledAt: Date;
  patientName: string;
  doctorName: string;
  message?: string;
}

export class TelehealthAuthorizationError extends Error {
  constructor(
    message: string,
    public statusCode: number = 403,
  ) {
    super(message);
    this.name = "TelehealthAuthorizationError";
  }
}

/**
 * Validates GoodHealth appointment ownership, role, mode, state, and join window,
 * then retrieves or creates a Daily room and short-lived meeting token.
 */
export async function getOrCreateTelehealthSession(
  user: UserSafe | AuthorizationUser | null | undefined,
  appointmentId: string,
  now: Date = new Date(),
): Promise<TelehealthSessionResult> {
  const currentUser = requireAuthenticatedUser(user);
  requireActiveAccount(currentUser);

  if (!appointmentId || typeof appointmentId !== "string") {
    throw new TelehealthAuthorizationError("Appointment ID is required.", 400);
  }

  // Fetch appointment with patient, doctor, and call records
  const appointment = await prisma.appointment.findUnique({
    where: { id: appointmentId },
    include: {
      patient: {
        include: {
          user: true,
        },
      },
      doctor: {
        include: {
          user: true,
        },
      },
      calls: {
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
  });

  if (!appointment) {
    throw new TelehealthAuthorizationError("Appointment not found.", 404);
  }

  // Ownership verification
  const isPatientOwner = appointment.patient.userId === currentUser.id;
  const isDoctorOwner = appointment.doctor.userId === currentUser.id;

  if (!isPatientOwner && !isDoctorOwner) {
    throw new TelehealthAuthorizationError(
      "Resource access denied. You are not a participant in this appointment.",
      403,
    );
  }

  const role: "PATIENT" | "DOCTOR" = isDoctorOwner ? "DOCTOR" : "PATIENT";

  // Doctor verification status enforcement
  if (isDoctorOwner) {
    if (
      appointment.doctor.verificationStatus !==
      DoctorVerificationStatus.APPROVED
    ) {
      throw new TelehealthAuthorizationError(
        "Doctor verification pending or invalid. Consultation access denied.",
        403,
      );
    }
  }

  // Appointment mode check
  if (appointment.mode !== AppointmentMode.VIRTUAL) {
    throw new TelehealthAuthorizationError(
      "Consultation is only available for virtual appointments.",
      400,
    );
  }

  // Appointment status check
  if (appointment.status === AppointmentStatus.CANCELLED) {
    throw new TelehealthAuthorizationError(
      "This appointment has been cancelled.",
      400,
    );
  }

  if (appointment.status === AppointmentStatus.COMPLETED) {
    throw new TelehealthAuthorizationError(
      "This consultation has already been completed.",
      400,
    );
  }

  // Join Window Check
  const scheduledTime = new Date(appointment.scheduledAt).getTime();
  const nowTime = now.getTime();

  const earlyBufferMs =
    TELEHEALTH_CONSTANTS.JOIN_EARLY_BUFFER_MINUTES * 60 * 1000;
  const expiryBufferMs =
    TELEHEALTH_CONSTANTS.JOIN_EXPIRY_BUFFER_MINUTES * 60 * 1000;

  const windowStart = scheduledTime - earlyBufferMs;
  const windowEnd = scheduledTime + expiryBufferMs;

  if (nowTime < windowStart) {
    const minutesToWait = Math.ceil((windowStart - nowTime) / 60000);
    throw new TelehealthAuthorizationError(
      `Consultation window is not open yet. You can join ${minutesToWait} minute(s) before your scheduled time.`,
      403,
    );
  }

  if (nowTime > windowEnd) {
    throw new TelehealthAuthorizationError(
      "Consultation access window has expired.",
      403,
    );
  }

  const patientName =
    appointment.patient.user?.name ||
    appointment.patient.user?.email ||
    "Patient";
  const doctorName =
    appointment.doctor.user?.name ||
    appointment.doctor.user?.email ||
    "Doctor";

  const { isConfigured } = getDailyConfig();

  // If Daily credentials are missing in local environment
  if (!isConfigured) {
    return {
      isConfigured: false,
      appointmentId: appointment.id,
      callId: appointment.calls[0]?.id || null,
      roomUrl: null,
      roomName: null,
      token: null,
      role,
      scheduledAt: appointment.scheduledAt,
      patientName,
      doctorName,
      message:
        "Daily provider credentials (DAILY_API_KEY / DAILY_DOMAIN) are not configured in server environment.",
    };
  }

  // Retrieve existing active call or create new Daily room
  let activeCall = appointment.calls[0];
  let roomName = activeCall?.providerRoomName || null;
  let roomUrl = activeCall?.providerRoomUrl || null;

  if (!activeCall || !roomName || !roomUrl) {
    const dailyRoom = await createDailyRoom({
      expirationTimeSeconds: Math.floor(windowEnd / 1000),
    });

    roomName = dailyRoom.name;
    roomUrl = dailyRoom.url;

    activeCall = await prisma.call.create({
      data: {
        appointmentId: appointment.id,
        callerId: appointment.patient.userId,
        calleeId: appointment.doctor.userId,
        type: CallType.VIDEO,
        status: "INITIATED",
        providerRoomName: roomName,
        providerRoomUrl: roomUrl,
      },
    });
  }

  // Update participant joined timestamps
  if (role === "PATIENT" && !activeCall.patientJoinedAt) {
    await prisma.call.update({
      where: { id: activeCall.id },
      data: { patientJoinedAt: now },
    });
  } else if (role === "DOCTOR" && !activeCall.doctorJoinedAt) {
    await prisma.call.update({
      where: { id: activeCall.id },
      data: { doctorJoinedAt: now },
    });
  }

  // Generate role-scoped Meeting Token
  const isOwner = role === "DOCTOR";
  const userName = role === "DOCTOR" ? `Dr. ${doctorName}` : patientName;
  const userId = currentUser.id;

  const token = await createDailyMeetingToken({
    roomName,
    isOwner,
    userName,
    userId,
    notBeforeSeconds: Math.floor(windowStart / 1000),
    expirationTimeSeconds: Math.floor(windowEnd / 1000),
  });

  return {
    isConfigured: true,
    appointmentId: appointment.id,
    callId: activeCall.id,
    roomUrl,
    roomName,
    token,
    role,
    scheduledAt: appointment.scheduledAt,
    patientName,
    doctorName,
  };
}

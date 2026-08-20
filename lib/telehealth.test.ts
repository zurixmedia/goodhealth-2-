import assert from "node:assert";
import crypto from "node:crypto";
import { test, describe } from "node:test";
import {
  AppointmentMode,
  AppointmentStatus,
  DoctorVerificationStatus,
  RoleType,
  UserStatus,
} from "@prisma/client";
import {
  getOrCreateTelehealthSession,
  TelehealthAuthorizationError,
} from "./telehealth/service";
import {
  verifyDailyWebhookSignature,
} from "./telehealth/daily-client";
import { prisma } from "./prisma";

describe("Telehealth Authorization & Consultation Workflow Tests", () => {
  const patientUser = {
    id: "user-patient-101",
    email: "patient101@example.com",
    roles: [RoleType.PATIENT],
    status: UserStatus.ACTIVE,
  };

  const unassociatedUser = {
    id: "user-other-999",
    email: "stranger999@example.com",
    roles: [RoleType.PATIENT],
    status: UserStatus.ACTIVE,
  };

  test("1. Unauthenticated consultation request is denied", async () => {
    await assert.rejects(
      async () => {
        await getOrCreateTelehealthSession(null, "some-appointment-id");
      },
      (err: unknown) => {
        return (
          err instanceof Error &&
          err.message.includes("Authentication required")
        );
      },
    );
  });

  test("2. Unassociated user attempting to join appointment is denied", async () => {
    // Setup test patient user & profile
    await prisma.user.upsert({
      where: { id: "user-patient-101" },
      update: {},
      create: {
        id: "user-patient-101",
        email: "patient101@example.com",
        status: UserStatus.ACTIVE,
      },
    });

    const patientProfile = await prisma.patientProfile.upsert({
      where: { userId: "user-patient-101" },
      update: {},
      create: {
        userId: "user-patient-101",
      },
    });

    // Setup test doctor user & profile
    await prisma.user.upsert({
      where: { id: "user-doctor-201" },
      update: {},
      create: {
        id: "user-doctor-201",
        email: "doctor201@example.com",
        status: UserStatus.ACTIVE,
      },
    });

    const doctorProfile = await prisma.doctorProfile.upsert({
      where: { userId: "user-doctor-201" },
      update: { verificationStatus: DoctorVerificationStatus.APPROVED },
      create: {
        userId: "user-doctor-201",
        verificationStatus: DoctorVerificationStatus.APPROVED,
      },
    });

    const appointment = await prisma.appointment.create({
      data: {
        patientId: patientProfile.id,
        doctorId: doctorProfile.id,
        scheduledAt: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes in future
        status: AppointmentStatus.CONFIRMED,
        mode: AppointmentMode.VIRTUAL,
      },
    });

    await assert.rejects(
      async () => {
        await getOrCreateTelehealthSession(unassociatedUser, appointment.id);
      },
      (err: unknown) => {
        return (
          err instanceof TelehealthAuthorizationError &&
          err.statusCode === 403 &&
          err.message.includes("Resource access denied")
        );
      },
    );

    await prisma.appointment.delete({ where: { id: appointment.id } });
  });

  test("3. Non-VIRTUAL appointment consultation request is denied", async () => {
    const patientProfile = await prisma.patientProfile.findUniqueOrThrow({
      where: { userId: "user-patient-101" },
    });
    const doctorProfile = await prisma.doctorProfile.findUniqueOrThrow({
      where: { userId: "user-doctor-201" },
    });

    const physicalAppointment = await prisma.appointment.create({
      data: {
        patientId: patientProfile.id,
        doctorId: doctorProfile.id,
        scheduledAt: new Date(Date.now() + 5 * 60 * 1000),
        status: AppointmentStatus.CONFIRMED,
        mode: AppointmentMode.PHYSICAL,
      },
    });

    await assert.rejects(
      async () => {
        await getOrCreateTelehealthSession(patientUser, physicalAppointment.id);
      },
      (err: unknown) => {
        return (
          err instanceof TelehealthAuthorizationError &&
          err.statusCode === 400 &&
          err.message.includes("only available for virtual appointments")
        );
      },
    );

    await prisma.appointment.delete({ where: { id: physicalAppointment.id } });
  });

  test("4. Cancelled appointment consultation request is denied", async () => {
    const patientProfile = await prisma.patientProfile.findUniqueOrThrow({
      where: { userId: "user-patient-101" },
    });
    const doctorProfile = await prisma.doctorProfile.findUniqueOrThrow({
      where: { userId: "user-doctor-201" },
    });

    const cancelledAppointment = await prisma.appointment.create({
      data: {
        patientId: patientProfile.id,
        doctorId: doctorProfile.id,
        scheduledAt: new Date(Date.now() + 5 * 60 * 1000),
        status: AppointmentStatus.CANCELLED,
        mode: AppointmentMode.VIRTUAL,
      },
    });

    await assert.rejects(
      async () => {
        await getOrCreateTelehealthSession(patientUser, cancelledAppointment.id);
      },
      (err: unknown) => {
        return (
          err instanceof TelehealthAuthorizationError &&
          err.statusCode === 400 &&
          err.message.includes("has been cancelled")
        );
      },
    );

    await prisma.appointment.delete({ where: { id: cancelledAppointment.id } });
  });

  test("5. Completed appointment consultation request is denied", async () => {
    const patientProfile = await prisma.patientProfile.findUniqueOrThrow({
      where: { userId: "user-patient-101" },
    });
    const doctorProfile = await prisma.doctorProfile.findUniqueOrThrow({
      where: { userId: "user-doctor-201" },
    });

    const completedAppointment = await prisma.appointment.create({
      data: {
        patientId: patientProfile.id,
        doctorId: doctorProfile.id,
        scheduledAt: new Date(Date.now() - 30 * 60 * 1000),
        status: AppointmentStatus.COMPLETED,
        mode: AppointmentMode.VIRTUAL,
      },
    });

    await assert.rejects(
      async () => {
        await getOrCreateTelehealthSession(patientUser, completedAppointment.id);
      },
      (err: unknown) => {
        return (
          err instanceof TelehealthAuthorizationError &&
          err.statusCode === 400 &&
          err.message.includes("already been completed")
        );
      },
    );

    await prisma.appointment.delete({ where: { id: completedAppointment.id } });
  });

  test("6. Joining too early before window opens is denied", async () => {
    const patientProfile = await prisma.patientProfile.findUniqueOrThrow({
      where: { userId: "user-patient-101" },
    });
    const doctorProfile = await prisma.doctorProfile.findUniqueOrThrow({
      where: { userId: "user-doctor-201" },
    });

    const futureAppointment = await prisma.appointment.create({
      data: {
        patientId: patientProfile.id,
        doctorId: doctorProfile.id,
        scheduledAt: new Date(Date.now() + 60 * 60 * 1000),
        status: AppointmentStatus.CONFIRMED,
        mode: AppointmentMode.VIRTUAL,
      },
    });

    await assert.rejects(
      async () => {
        await getOrCreateTelehealthSession(patientUser, futureAppointment.id);
      },
      (err: unknown) => {
        return (
          err instanceof TelehealthAuthorizationError &&
          err.statusCode === 403 &&
          err.message.includes("window is not open yet")
        );
      },
    );

    await prisma.appointment.delete({ where: { id: futureAppointment.id } });
  });

  test("7. Joining after window expiration is denied", async () => {
    const patientProfile = await prisma.patientProfile.findUniqueOrThrow({
      where: { userId: "user-patient-101" },
    });
    const doctorProfile = await prisma.doctorProfile.findUniqueOrThrow({
      where: { userId: "user-doctor-201" },
    });

    const expiredAppointment = await prisma.appointment.create({
      data: {
        patientId: patientProfile.id,
        doctorId: doctorProfile.id,
        scheduledAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
        status: AppointmentStatus.CONFIRMED,
        mode: AppointmentMode.VIRTUAL,
      },
    });

    await assert.rejects(
      async () => {
        await getOrCreateTelehealthSession(patientUser, expiredAppointment.id);
      },
      (err: unknown) => {
        return (
          err instanceof TelehealthAuthorizationError &&
          err.statusCode === 403 &&
          err.message.includes("access window has expired")
        );
      },
    );

    await prisma.appointment.delete({ where: { id: expiredAppointment.id } });
  });

  test("8. Unverified doctor is denied consultation access", async () => {
    const unverifiedDoctorUser = {
      id: "user-doctor-unverified",
      email: "unverified@example.com",
      roles: [RoleType.DOCTOR],
      status: UserStatus.ACTIVE,
    };

    await prisma.user.upsert({
      where: { id: "user-doctor-unverified" },
      update: {},
      create: {
        id: "user-doctor-unverified",
        email: "unverified@example.com",
        status: UserStatus.ACTIVE,
      },
    });

    const patientProfile = await prisma.patientProfile.findUniqueOrThrow({
      where: { userId: "user-patient-101" },
    });

    const unverifiedDoctorProfile = await prisma.doctorProfile.upsert({
      where: { userId: "user-doctor-unverified" },
      update: { verificationStatus: DoctorVerificationStatus.PENDING },
      create: {
        userId: "user-doctor-unverified",
        verificationStatus: DoctorVerificationStatus.PENDING,
      },
    });

    const testAppt = await prisma.appointment.create({
      data: {
        patientId: patientProfile.id,
        doctorId: unverifiedDoctorProfile.id,
        scheduledAt: new Date(Date.now() + 5 * 60 * 1000),
        status: AppointmentStatus.CONFIRMED,
        mode: AppointmentMode.VIRTUAL,
      },
    });

    await assert.rejects(
      async () => {
        await getOrCreateTelehealthSession(unverifiedDoctorUser, testAppt.id);
      },
      (err: unknown) => {
        return (
          err instanceof TelehealthAuthorizationError &&
          err.statusCode === 403 &&
          err.message.includes("Doctor verification pending")
        );
      },
    );

    await prisma.appointment.delete({ where: { id: testAppt.id } });
    await prisma.doctorProfile.delete({ where: { id: unverifiedDoctorProfile.id } });
    await prisma.user.delete({ where: { id: "user-doctor-unverified" } });
  });

  test("9. Valid patient request within window returns session or unconfigured notice", async () => {
    const patientProfile = await prisma.patientProfile.findUniqueOrThrow({
      where: { userId: "user-patient-101" },
    });
    const doctorProfile = await prisma.doctorProfile.findUniqueOrThrow({
      where: { userId: "user-doctor-201" },
    });

    const validAppointment = await prisma.appointment.create({
      data: {
        patientId: patientProfile.id,
        doctorId: doctorProfile.id,
        scheduledAt: new Date(Date.now() + 2 * 60 * 1000),
        status: AppointmentStatus.CONFIRMED,
        mode: AppointmentMode.VIRTUAL,
      },
    });

    const result = await getOrCreateTelehealthSession(
      patientUser,
      validAppointment.id,
    );

    assert.equal(result.appointmentId, validAppointment.id);
    assert.equal(result.role, "PATIENT");
    assert.ok(typeof result.isConfigured === "boolean");

    await prisma.appointment.delete({ where: { id: validAppointment.id } });
  });

  test("10. Webhook HMAC signature verification handles missing/invalid signatures safely", () => {
    const isValidNull = verifyDailyWebhookSignature("{}", null, null);
    assert.equal(isValidNull, false);

    const isValidInvalid = verifyDailyWebhookSignature("{}", "invalid-sig", "1234567");
    assert.equal(isValidInvalid, false);
  });

  test("11. Webhook signature verification accepts valid Daily specification signature and rejects stale timestamps", () => {
    const testSecret = Buffer.from("test-secret-key-12345678901234567890").toString("base64");
    const testPayload = JSON.stringify({ event: "meeting.started", room: "gh-room-test-123" });
    const currentTimestamp = Math.floor(Date.now() / 1000).toString();

    // Compute signature using official spec: timestamp + "." + rawBody
    const stringToSign = `${currentTimestamp}.${testPayload}`;
    const decodedSecret = Buffer.from(testSecret, "base64");
    const validSignature = crypto
      .createHmac("sha256", decodedSecret)
      .update(stringToSign)
      .digest("base64");

    // Temporarily inject process.env.DAILY_WEBHOOK_SECRET for unit testing
    const originalSecret = process.env.DAILY_WEBHOOK_SECRET;
    process.env.DAILY_WEBHOOK_SECRET = testSecret;

    try {
      const isValid = verifyDailyWebhookSignature(
        testPayload,
        validSignature,
        currentTimestamp,
      );
      assert.equal(isValid, true);

      // Replay attack test: stale timestamp older than 300 seconds (5 mins)
      const staleTimestamp = (Math.floor(Date.now() / 1000) - 600).toString();
      const isStaleValid = verifyDailyWebhookSignature(
        testPayload,
        validSignature,
        staleTimestamp,
      );
      assert.equal(isStaleValid, false);
    } finally {
      process.env.DAILY_WEBHOOK_SECRET = originalSecret;
    }
  });
});

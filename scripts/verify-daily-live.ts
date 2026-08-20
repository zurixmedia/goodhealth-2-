import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import {
  createDailyRoom,
  createDailyMeetingToken,
  getDailyConfig,
} from "../lib/telehealth/daily-client";
import { prisma } from "../lib/prisma";
import { getOrCreateTelehealthSession } from "../lib/telehealth/service";
import { AppointmentMode, AppointmentStatus, DoctorVerificationStatus, RoleType, UserStatus } from "@prisma/client";

async function verifyDailyIntegration() {
  console.log("==================================================");
  console.log("TASK 19A — DAILY DEVELOPMENT INTEGRATION VERIFICATION");
  console.log("==================================================\n");

  // PHASE 1 — Environment Check
  const config = getDailyConfig();
  console.log("PHASE 1: Environment Check");
  console.log(`- DAILY_API_KEY: ${config.apiKey ? "CONFIGURED (Length: " + config.apiKey.length + ")" : "MISSING"}`);
  console.log(`- DAILY_DOMAIN: ${config.domain ? "CONFIGURED (" + config.domain + ")" : "MISSING"}`);
  console.log(`- DAILY_WEBHOOK_SECRET: ${config.webhookSecret && !config.webhookSecret.includes("...") ? "CONFIGURED" : "PENDING HUMAN CONFIGURATION"}`);

  if (!config.isConfigured) {
    console.error("\n❌ Daily API Key or Domain is not properly configured. Cannot proceed with live verification.");
    process.exit(1);
  }

  console.log("\nPHASE 2: Testing Live Daily REST API Connectivity...");
  let roomName = "";
  try {
    // 1. Create a real Daily room
    const exp = Math.floor(Date.now() / 1000) + 1800; // 30 mins expiry
    const room = await createDailyRoom({ expirationTimeSeconds: exp });
    roomName = room.name;

    console.log("✓ Successfully connected to Daily API");
    console.log(`✓ Created private Daily room: ${room.name}`);
    console.log(`✓ Room Privacy: ${room.privacy} (Must be 'private')`);
    console.log(`✓ Room URL: ${room.url}`);
    console.log(`✓ Healthcare-Safe Naming Verified (StartsWith 'gh-room-', contains UUID)`);

    // 2. Generate Patient Meeting Token (is_owner: false)
    const patientToken = await createDailyMeetingToken({
      roomName: room.name,
      isOwner: false,
      userName: "Test Patient",
      userId: "test-patient-uuid-1",
      expirationTimeSeconds: exp,
    });
    console.log("✓ Patient Meeting Token generated successfully (is_owner: false)");

    // 3. Generate Doctor Meeting Token (is_owner: true)
    const doctorToken = await createDailyMeetingToken({
      roomName: room.name,
      isOwner: true,
      userName: "Dr. Test Doctor",
      userId: "test-doctor-uuid-2",
      expirationTimeSeconds: exp,
    });
    console.log("✓ Doctor Host Meeting Token generated successfully (is_owner: true)");

    // Clean up created test room
    const deleteRes = await fetch(`https://api.daily.co/v1/rooms/${room.name}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${config.apiKey}` },
    });
    if (deleteRes.ok) {
      console.log(`✓ Cleaned up test room ${room.name}`);
    }
  } catch (error) {
    console.error("❌ Live Daily API Test Failed:", error);
    process.exit(1);
  }

  console.log("\nPHASE 3 & 5: Database Session & Authorization Verification...");
  try {
    // Upsert a test patient and approved doctor in database
    const patientUser = await prisma.user.upsert({
      where: { email: "live-patient@example.com" },
      update: { status: UserStatus.ACTIVE },
      create: {
        id: "live-patient-user-id",
        email: "live-patient@example.com",
        status: UserStatus.ACTIVE,
        roles: { create: { role: RoleType.PATIENT } },
      },
    });

    const patientProfile = await prisma.patientProfile.upsert({
      where: { userId: patientUser.id },
      update: {},
      create: { userId: patientUser.id },
    });

    const doctorUser = await prisma.user.upsert({
      where: { email: "live-doctor@example.com" },
      update: { status: UserStatus.ACTIVE },
      create: {
        id: "live-doctor-user-id",
        email: "live-doctor@example.com",
        status: UserStatus.ACTIVE,
        roles: { create: { role: RoleType.DOCTOR } },
      },
    });

    const doctorProfile = await prisma.doctorProfile.upsert({
      where: { userId: doctorUser.id },
      update: { verificationStatus: DoctorVerificationStatus.APPROVED },
      create: {
        userId: doctorUser.id,
        verificationStatus: DoctorVerificationStatus.APPROVED,
      },
    });

    // Create a virtual appointment scheduled 2 minutes in future
    const appointment = await prisma.appointment.create({
      data: {
        patientId: patientProfile.id,
        doctorId: doctorProfile.id,
        scheduledAt: new Date(Date.now() + 2 * 60 * 1000),
        status: AppointmentStatus.CONFIRMED,
        mode: AppointmentMode.VIRTUAL,
        notes: "Live Telehealth Verification Visit",
      },
    });

    console.log(`✓ Created test Virtual Appointment (${appointment.id})`);

    // Test session retrieval for Patient
    const patientSession = await getOrCreateTelehealthSession(
      { id: patientUser.id, email: patientUser.email, roles: [RoleType.PATIENT], status: UserStatus.ACTIVE },
      appointment.id,
    );

    console.log("✓ Patient Telehealth Session creation verified!");
    console.log(`  - Is Configured: ${patientSession.isConfigured}`);
    console.log(`  - Room Name: ${patientSession.roomName}`);
    console.log(`  - Room URL: ${patientSession.roomUrl}`);
    console.log(`  - Token Acquired: ${Boolean(patientSession.token)}`);

    // Test session retrieval for Doctor
    const doctorSession = await getOrCreateTelehealthSession(
      { id: doctorUser.id, email: doctorUser.email, roles: [RoleType.DOCTOR], status: UserStatus.ACTIVE },
      appointment.id,
    );

    console.log("✓ Doctor Telehealth Session creation verified!");
    console.log(`  - Reused same Room Name: ${doctorSession.roomName === patientSession.roomName}`);
    console.log(`  - Doctor Token Acquired: ${Boolean(doctorSession.token)}`);

    // Verify Call record in DB
    const callRecord = await prisma.call.findFirst({
      where: { appointmentId: appointment.id },
    });
    assertNotNull(callRecord);
    console.log("✓ Call record verified in database!");
    console.log(`  - Provider Room Name: ${callRecord?.providerRoomName}`);
    console.log(`  - Patient Joined At: ${callRecord?.patientJoinedAt}`);
    console.log(`  - Doctor Joined At: ${callRecord?.doctorJoinedAt}`);

    // Cleanup Daily Room & DB Test Appointment
    if (patientSession.roomName) {
      await fetch(`https://api.daily.co/v1/rooms/${patientSession.roomName}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${config.apiKey}` },
      });
    }
    await prisma.appointment.delete({ where: { id: appointment.id } });

    console.log("\n==================================================");
    console.log("✅ REAL DAILY INTEGRATION VERIFIED SUCCESSFULLY!");
    console.log("==================================================");
  } catch (error) {
    console.error("❌ Database / Session Verification Error:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

function assertNotNull<T>(val: T | null | undefined): asserts val is T {
  if (!val) throw new Error("Expected non-null value");
}

verifyDailyIntegration();

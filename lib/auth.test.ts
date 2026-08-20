import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";

const envFilePath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envFilePath)) {
  dotenv.config({
    path: envFilePath,
    override: true,
    quiet: true,
  });
}

import {
  hashPassword,
  verifyPassword,
  registerUser,
  signIn,
  getAuthenticatedUser,
  invalidateSession,
  createPasswordResetToken,
  resetPassword,
  createEmailVerificationToken,
  verifyEmailToken,
} from "./auth";
import { prisma } from "./prisma";
import { getDoctorDashboardData, getDoctorProfileData } from "./repositories";

const makeEmail = (prefix: string) => `${prefix}-${randomUUID()}@example.com`;

test("password hashing and verification works", async () => {
  const hash = await hashPassword("SecurePass!123");
  assert.ok(hash.length > 20);
  assert.equal(await verifyPassword("SecurePass!123", hash), true);
  assert.equal(await verifyPassword("WrongPass!123", hash), false);
});

test("registerUser creates a user without exposing the password hash", async () => {
  const email = makeEmail("register");
  const user = await registerUser({
    email,
    password: "SecurePass!123",
    name: "Test User",
  });

  assert.equal(user.email, email);
  assert.equal(user.name, "Test User");
  assert.equal("passwordHash" in user, false);
  assert.ok(user.id);
});

test("registerUser rejects duplicate email addresses", async () => {
  const email = makeEmail("duplicate");
  await registerUser({ email, password: "SecurePass!123", name: "First User" });

  await assert.rejects(
    () =>
      registerUser({ email, password: "AnotherPass!123", name: "Second User" }),
    /already exists|duplicate/i,
  );
});

test("registering a patient creates the required patient profile and dashboard access succeeds", async () => {
  const email = makeEmail("patient-profile");

  const user = await registerUser({
    email,
    password: "SecurePass!123",
    name: "Patient Profile User",
    role: "PATIENT",
  });

  const patientUser = await prisma.user.findUnique({
    where: { id: user.id },
    include: { roles: true, patientProfile: true },
  });

  assert.ok(patientUser);
  assert.deepEqual(
    patientUser.roles.map((entry) => entry.role),
    ["PATIENT"],
  );
  assert.ok(patientUser.patientProfile);
  assert.equal(patientUser.patientProfile?.userId, user.id);

  const { sessionToken } = await signIn({ email, password: "SecurePass!123" });
  const currentUser = await getAuthenticatedUser(sessionToken);

  assert.ok(currentUser);
  assert.equal(currentUser?.roles.includes("PATIENT"), true);
});

test("registering a doctor creates the required doctor profile and dashboard access succeeds", async () => {
  const email = makeEmail("doctor-profile");

  const user = await registerUser({
    email,
    password: "SecurePass!123",
    name: "Doctor Profile User",
    role: "DOCTOR",
    specialization: "Internal Medicine",
    licenseNumber: "LIC-123",
    yearsOfExperience: 8,
  });

  const doctorUser = await prisma.user.findUnique({
    where: { id: user.id },
    include: { roles: true, doctorProfile: true },
  });

  assert.ok(doctorUser);
  assert.deepEqual(
    doctorUser.roles.map((entry) => entry.role),
    ["DOCTOR"],
  );
  assert.ok(doctorUser.doctorProfile);
  assert.equal(doctorUser.doctorProfile?.userId, user.id);
  assert.equal(doctorUser.doctorProfile?.verificationStatus, "PENDING");
  assert.equal(doctorUser.doctorProfile?.specialization, "Internal Medicine");
  assert.equal(doctorUser.doctorProfile?.licenseNumber, "LIC-123");
  assert.equal(doctorUser.doctorProfile?.yearsOfExperience, 8);
  assert.equal("passwordHash" in user, false);

  const { sessionToken } = await signIn({ email, password: "SecurePass!123" });
  const currentUser = await getAuthenticatedUser(sessionToken);
  assert.equal(currentUser?.roles.includes("DOCTOR"), true);

  const dashboard = await getDoctorDashboardData(user.id, user.id);
  const profile = await getDoctorProfileData(user.id, user.id);
  assert.equal(dashboard.profile.userId, user.id);
  assert.equal(profile.doctorProfile?.userId, user.id);
});

test("signIn creates a session and getAuthenticatedUser resolves the current user", async () => {
  const email = makeEmail("signin");
  await registerUser({
    email,
    password: "SecurePass!123",
    name: "Sign In User",
  });

  const { sessionToken } = await signIn({ email, password: "SecurePass!123" });
  const currentUser = await getAuthenticatedUser(sessionToken);

  assert.ok(currentUser);
  assert.equal(currentUser?.email, email);
  assert.equal(currentUser?.status, "PENDING_VERIFICATION");
});

test("invalid credentials do not create a session", async () => {
  const email = makeEmail("invalid");
  await registerUser({
    email,
    password: "SecurePass!123",
    name: "Bad Login User",
  });

  await assert.rejects(
    () => signIn({ email, password: "WrongPass!123" }),
    /invalid|incorrect/i,
  );
});

test("invalidateSession removes access for a previously valid session", async () => {
  const email = makeEmail("logout");
  await registerUser({
    email,
    password: "SecurePass!123",
    name: "Logout User",
  });
  const { sessionToken } = await signIn({ email, password: "SecurePass!123" });

  const invalidated = await invalidateSession(sessionToken);
  assert.equal(invalidated, true);

  const currentUser = await getAuthenticatedUser(sessionToken);
  assert.equal(currentUser, null);
});

test("password reset token can be used to replace a password", async () => {
  const email = makeEmail("reset");
  await registerUser({ email, password: "OldPass!123", name: "Reset User" });

  const resetToken = await createPasswordResetToken(email);
  assert.ok(resetToken);

  await resetPassword({ token: resetToken, newPassword: "NewPass!456" });

  await assert.rejects(
    () => signIn({ email, password: "OldPass!123" }),
    /invalid|incorrect/i,
  );

  const { sessionToken } = await signIn({ email, password: "NewPass!456" });
  const currentUser = await getAuthenticatedUser(sessionToken);
  assert.ok(currentUser);
});

test("email verification token can be consumed and marks the user as active", async () => {
  const email = makeEmail("verify");
  const user = await registerUser({
    email,
    password: "SecurePass!123",
    name: "Verify User",
  });

  const token = await createEmailVerificationToken(user.id);
  const verifiedUser = await verifyEmailToken(token);

  assert.ok(verifiedUser);
  assert.equal(verifiedUser?.status, "ACTIVE");
});

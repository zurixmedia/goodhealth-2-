import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

import { prisma } from "./prisma";
import {
  getPatientDashboardData,
  getDoctorDashboardData,
} from "./repositories";

const makeEmail = (prefix: string) => `${prefix}-${randomUUID()}@example.com`;

async function createPatientUser(email: string, name: string) {
  const user = await prisma.user.create({
    data: {
      email,
      passwordHash: "test-hash",
      name,
      status: "ACTIVE",
      roles: {
        create: [{ role: "PATIENT" }],
      },
      patientProfile: {
        create: {
          emergencyContactName: "Emergency Contact",
          emergencyContactPhone: "555-0101",
        },
      },
    },
    include: { roles: true, patientProfile: true },
  });

  return user;
}

async function createDoctorUser(email: string, name: string) {
  const user = await prisma.user.create({
    data: {
      email,
      passwordHash: "test-hash",
      name,
      status: "ACTIVE",
      roles: {
        create: [{ role: "DOCTOR" }],
      },
      doctorProfile: {
        create: {
          specialization: "Internal Medicine",
          verificationStatus: "APPROVED",
        },
      },
    },
    include: { roles: true, doctorProfile: true },
  });

  return user;
}

test("patient can access own dashboard data", async () => {
  const patient = await createPatientUser(
    makeEmail("patient-dashboard"),
    "Patient User",
  );

  const data = await getPatientDashboardData(patient.id);

  assert.equal(data.user.id, patient.id);
  assert.equal(data.profile?.userId, patient.id);
  assert.equal(data.appointments.length >= 0, true);
});

test("doctor can access own dashboard data", async () => {
  const doctor = await createDoctorUser(
    makeEmail("doctor-dashboard"),
    "Doctor User",
  );

  const data = await getDoctorDashboardData(doctor.id);

  assert.equal(data.user.id, doctor.id);
  assert.equal(data.profile?.userId, doctor.id);
  assert.equal(data.appointments.length >= 0, true);
});

test("patient cannot access another patient's protected dashboard data", async () => {
  const patientA = await createPatientUser(makeEmail("patient-a"), "Patient A");
  const patientB = await createPatientUser(makeEmail("patient-b"), "Patient B");

  await assert.rejects(
    () => getPatientDashboardData(patientA.id, patientB.id),
    /resource access denied|forbidden/i,
  );
});

test("doctor cannot access another doctor's protected dashboard data", async () => {
  const doctorA = await createDoctorUser(makeEmail("doctor-a"), "Doctor A");
  const doctorB = await createDoctorUser(makeEmail("doctor-b"), "Doctor B");

  await assert.rejects(
    () => getDoctorDashboardData(doctorA.id, doctorB.id),
    /resource access denied|forbidden/i,
  );
});

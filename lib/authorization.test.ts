import test from "node:test";
import assert from "node:assert/strict";

import { RoleType, UserStatus } from "@prisma/client";
import {
  getProtectedRouteBoundary,
  getRouteAccessDecision,
  hasAnyRole,
  hasRole,
  isAuthenticatedUser,
  requireActiveAccount,
  requireAnyRole,
  requireAuthenticatedUser,
  requireResourceOwnership,
  requireRole,
} from "./authorization";

const makeUser = (overrides: Partial<Record<string, unknown>> = {}) => ({
  id: "user-1",
  email: "user@example.com",
  roles: [RoleType.PATIENT],
  status: UserStatus.ACTIVE,
  ...overrides,
});

test("unauthenticated user is rejected from protected checks", () => {
  assert.equal(isAuthenticatedUser(null), false);
  assert.throws(
    () => requireAuthenticatedUser(null),
    /Authentication required/,
  );
});

test("role checks work for patient and doctor roles", () => {
  const patient = makeUser({ roles: [RoleType.PATIENT] });
  const doctor = makeUser({ roles: [RoleType.DOCTOR] });

  assert.equal(hasRole(patient, RoleType.PATIENT), true);
  assert.equal(hasRole(patient, RoleType.DOCTOR), false);
  assert.equal(hasAnyRole(doctor, RoleType.PATIENT, RoleType.DOCTOR), true);
});

test("role enforcement rejects incorrect role and accepts correct role", () => {
  const patient = makeUser({ roles: [RoleType.PATIENT] });

  assert.equal(requireRole(patient, RoleType.PATIENT).id, "user-1");
  assert.throws(() => requireRole(patient, RoleType.DOCTOR), /Role required/);
});

test("any-role enforcement accepts one of multiple permitted roles", () => {
  const doctor = makeUser({ roles: [RoleType.DOCTOR] });

  assert.equal(
    requireAnyRole(doctor, RoleType.PATIENT, RoleType.DOCTOR).id,
    "user-1",
  );
  assert.throws(
    () => requireAnyRole(makeUser(), RoleType.DOCTOR),
    /required roles/,
  );
});

test("account status gating distinguishes active users from pending verification", () => {
  const active = makeUser({ status: UserStatus.ACTIVE });
  const pending = makeUser({ status: UserStatus.PENDING_VERIFICATION });

  assert.equal(requireActiveAccount(active).id, "user-1");
  assert.throws(() => requireActiveAccount(pending), /Account status/);
});

test("resource ownership allows the owner and rejects unrelated owners", () => {
  const owner = makeUser({ id: "owner-1" });
  const other = makeUser({ id: "other-1" });

  assert.equal(requireResourceOwnership(owner, "owner-1").id, "owner-1");
  assert.throws(
    () => requireResourceOwnership(other, "owner-1"),
    /Resource access denied/,
  );
});

test("route boundary helper keeps public, authenticated, and role-protected areas separate", () => {
  assert.equal(getProtectedRouteBoundary("/"), "public");
  assert.equal(getProtectedRouteBoundary("/pricing"), "public");
  assert.equal(getProtectedRouteBoundary("/auth/sign-in"), "public");
  assert.equal(getProtectedRouteBoundary("/patient/profile"), "patient");
  assert.equal(getProtectedRouteBoundary("/doctor/availability"), "doctor");
  assert.equal(getProtectedRouteBoundary("/api/me"), "authenticated");
});

test("route access decisions enforce patient and doctor application boundaries", () => {
  const patient = makeUser({ roles: [RoleType.PATIENT] });
  const doctor = makeUser({ roles: [RoleType.DOCTOR] });

  assert.deepEqual(getRouteAccessDecision(null, "/patient"), {
    allowed: false,
    reason: "auth",
    redirectTo: "/sign-in",
  });

  assert.deepEqual(getRouteAccessDecision(patient, "/patient"), {
    allowed: true,
    reason: null,
    redirectTo: null,
  });

  assert.deepEqual(getRouteAccessDecision(doctor, "/patient"), {
    allowed: false,
    reason: "role",
    redirectTo: "/",
  });

  assert.deepEqual(getRouteAccessDecision(patient, "/doctor"), {
    allowed: false,
    reason: "role",
    redirectTo: "/",
  });

  assert.deepEqual(getRouteAccessDecision(doctor, "/doctor"), {
    allowed: true,
    reason: null,
    redirectTo: null,
  });

  assert.deepEqual(
    getRouteAccessDecision(makeUser({ roles: [] }), "/patient"),
    {
      allowed: false,
      reason: "role",
      redirectTo: "/",
    },
  );
});

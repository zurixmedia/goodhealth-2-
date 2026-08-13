import { RoleType, UserStatus } from "@prisma/client";
import type { UserSafe } from "./auth";

export type AuthorizationUser = Pick<
  UserSafe,
  "id" | "email" | "roles" | "status"
>;

export const AUTHORIZATION_BOUNDARIES = {
  public: "Public marketing and authentication entry flows",
  authenticated: "Any authenticated GoodHealth session",
  patient: "Patient-only resources and workflows",
  doctor: "Doctor-only resources and workflows",
} as const;

export function isAuthenticatedUser(
  user: AuthorizationUser | null | undefined,
): user is AuthorizationUser {
  return Boolean(user && user.id && user.email);
}

export function hasRole(
  user: AuthorizationUser | null | undefined,
  role: RoleType,
): boolean {
  return isAuthenticatedUser(user) && user.roles.includes(role);
}

export function hasAnyRole(
  user: AuthorizationUser | null | undefined,
  ...roles: RoleType[]
): boolean {
  return roles.some((role) => hasRole(user, role));
}

export function requireAuthenticatedUser(
  user: AuthorizationUser | null | undefined,
): AuthorizationUser {
  if (!isAuthenticatedUser(user)) {
    throw new Error("Authentication required.");
  }

  return user;
}

export function requireRole(
  user: AuthorizationUser | null | undefined,
  role: RoleType,
): AuthorizationUser {
  const currentUser = requireAuthenticatedUser(user);

  if (!hasRole(currentUser, role)) {
    throw new Error(`Role required: ${role}.`);
  }

  return currentUser;
}

export function requireAnyRole(
  user: AuthorizationUser | null | undefined,
  ...roles: RoleType[]
): AuthorizationUser {
  const currentUser = requireAuthenticatedUser(user);

  if (!hasAnyRole(currentUser, ...roles)) {
    throw new Error(
      `One of the required roles is missing: ${roles.join(", ")}.`,
    );
  }

  return currentUser;
}

export function requireActiveAccount(
  user: AuthorizationUser | null | undefined,
  allowedStatuses: UserStatus[] = [UserStatus.ACTIVE],
): AuthorizationUser {
  const currentUser = requireAuthenticatedUser(user);

  if (!allowedStatuses.includes(currentUser.status)) {
    throw new Error("Account status does not permit this action.");
  }

  return currentUser;
}

export function isResourceOwner(
  user: AuthorizationUser | null | undefined,
  ownerId: string | null | undefined,
): boolean {
  return isAuthenticatedUser(user) && Boolean(ownerId) && user.id === ownerId;
}

export function requireResourceOwnership(
  user: AuthorizationUser | null | undefined,
  ownerId: string | null | undefined,
): AuthorizationUser {
  const currentUser = requireAuthenticatedUser(user);

  if (!isResourceOwner(currentUser, ownerId)) {
    throw new Error("Resource access denied.");
  }

  return currentUser;
}

export function requireOrganizationMembership(
  user: AuthorizationUser | null | undefined,
  organizationId: string | null | undefined,
  memberOrganizationIds: Array<string | null | undefined>,
): AuthorizationUser {
  const currentUser = requireAuthenticatedUser(user);

  if (!organizationId || !memberOrganizationIds.includes(organizationId)) {
    throw new Error("Organization access denied.");
  }

  return currentUser;
}

export function getProtectedRouteBoundary(
  pathname: string,
): "public" | "authenticated" | "patient" | "doctor" {
  const normalized = pathname.toLowerCase();

  if (
    normalized === "/" ||
    normalized.startsWith("/pricing") ||
    normalized.startsWith("/help")
  ) {
    return "public";
  }

  if (normalized.startsWith("/patient")) {
    return "patient";
  }

  if (normalized.startsWith("/doctor")) {
    return "doctor";
  }

  if (normalized.startsWith("/auth") || normalized.startsWith("/api/auth")) {
    return "public";
  }

  return "authenticated";
}

export function getAuthorizationFailureMessage(error: unknown): string {
  if (error instanceof Error) {
    const message = error.message.toLowerCase();
    if (message.includes("authentication required")) {
      return "Authentication required.";
    }
    if (message.includes("role required")) {
      return "Forbidden.";
    }
    if (
      message.includes("resource access denied") ||
      message.includes("organization access denied")
    ) {
      return "Forbidden.";
    }
    if (message.includes("account status")) {
      return "Account not active.";
    }
  }

  return "Forbidden.";
}

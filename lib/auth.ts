import { randomBytes, createHash } from "node:crypto";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { RoleType, UserStatus } from "@prisma/client";
import { prisma } from "./prisma";

export type AuthRole = RoleType;

export type UserSafe = {
  id: string;
  email: string;
  name: string | null;
  status: UserStatus;
  roles: AuthRole[];
};

export const SESSION_COOKIE_NAME = "gh_session";
export const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;

const DEFAULT_ROLE: RoleType = RoleType.PATIENT;

function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

function passwordMeetsPolicy(password: string): boolean {
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /\d/.test(password)
  );
}

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function generateToken(): string {
  return randomBytes(32).toString("hex");
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(
  password: string,
  passwordHash: string,
): Promise<boolean> {
  return bcrypt.compare(password, passwordHash);
}

function toSafeUser(user: {
  id: string;
  email: string;
  name: string | null;
  status: UserStatus;
  roles: { role: RoleType }[];
}): UserSafe {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    status: user.status,
    roles: user.roles.map((entry) => entry.role),
  };
}

async function findUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
    include: {
      roles: true,
    },
  });
}

export async function registerUser(input: {
  email: string;
  password: string;
  name?: string | null;
  role?: RoleType;
  specialization?: string | null;
  licenseNumber?: string | null;
  yearsOfExperience?: number | null;
}): Promise<UserSafe> {
  const email = normalizeEmail(input.email);
  const password = input.password.trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Invalid email address.");
  }

  if (!passwordMeetsPolicy(password)) {
    throw new Error(
      "Password must be at least 8 characters with uppercase, lowercase, and a number.",
    );
  }

  const existing = await findUserByEmail(email);
  if (existing) {
    throw new Error("An account with this email already exists.");
  }

  const passwordHash = await hashPassword(password);
  const role = input.role ?? DEFAULT_ROLE;
  const yearsOfExperience = input.yearsOfExperience ?? null;

  if (
    yearsOfExperience !== null &&
    (!Number.isInteger(yearsOfExperience) || yearsOfExperience < 0)
  ) {
    throw new Error("Years of experience must be a non-negative whole number.");
  }

  const user = await prisma.$transaction(async (tx) => {
    const createdUser = await tx.user.create({
      data: {
        email,
        passwordHash,
        name: input.name ?? null,
        status: UserStatus.PENDING_VERIFICATION,
      },
      include: {
        roles: true,
      },
    });

    await tx.userRole.create({
      data: {
        userId: createdUser.id,
        role,
      },
    });

    if (role === RoleType.PATIENT) {
      await tx.patientProfile.create({
        data: {
          userId: createdUser.id,
        },
      });
    } else if (role === RoleType.DOCTOR) {
      await tx.doctorProfile.create({
        data: {
          userId: createdUser.id,
          specialization: input.specialization?.trim() || null,
          licenseNumber: input.licenseNumber?.trim() || null,
          yearsOfExperience,
        },
      });
    }

    return {
      ...createdUser,
      roles: [...createdUser.roles, { role }],
    };
  });

  return toSafeUser(user);
}

export async function signIn(input: {
  email: string;
  password: string;
}): Promise<{ user: UserSafe; sessionToken: string }> {
  const email = normalizeEmail(input.email);
  const user = await findUserByEmail(email);

  if (!user || !user.passwordHash) {
    throw new Error("Invalid email or password.");
  }

  const isValidPassword = await verifyPassword(
    input.password,
    user.passwordHash,
  );
  if (!isValidPassword) {
    throw new Error("Invalid email or password.");
  }

  const sessionToken = generateToken();
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await prisma.session.create({
    data: {
      userId: user.id,
      tokenHash: hashToken(sessionToken),
      expiresAt,
    },
  });

  return {
    user: toSafeUser(user),
    sessionToken,
  };
}

export async function getAuthenticatedUser(
  sessionToken?: string | null,
): Promise<UserSafe | null> {
  if (!sessionToken) {
    return null;
  }

  const tokenHash = hashToken(sessionToken);
  const session = await prisma.session.findUnique({
    where: { tokenHash },
    include: {
      user: {
        include: {
          roles: true,
        },
      },
    },
  });

  if (!session || session.revokedAt || session.expiresAt < new Date()) {
    if (session) {
      await prisma.session.delete({ where: { id: session.id } });
    }
    return null;
  }

  const user = session.user;
  return toSafeUser(user);
}

export async function getCurrentUserFromRequestCookie(
  cookieValue?: string | null,
): Promise<UserSafe | null> {
  return getAuthenticatedUser(cookieValue ?? null);
}

export async function getCurrentUserFromServer(): Promise<UserSafe | null> {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(SESSION_COOKIE_NAME)?.value ?? null;
  return getCurrentUserFromRequestCookie(sessionToken);
}

export async function invalidateSession(
  sessionToken: string,
): Promise<boolean> {
  const tokenHash = hashToken(sessionToken);
  const session = await prisma.session.findUnique({ where: { tokenHash } });

  if (!session) {
    return false;
  }

  await prisma.session.update({
    where: { id: session.id },
    data: { revokedAt: new Date() },
  });

  return true;
}

export async function signOut(sessionToken?: string | null): Promise<boolean> {
  if (!sessionToken) {
    return false;
  }

  return invalidateSession(sessionToken);
}

export async function createPasswordResetToken(
  email: string,
): Promise<string | null> {
  const user = await findUserByEmail(normalizeEmail(email));
  if (!user) {
    return null;
  }

  const token = generateToken();
  await prisma.passwordResetToken.create({
    data: {
      userId: user.id,
      tokenHash: hashToken(token),
      expiresAt: new Date(Date.now() + 1000 * 60 * 60),
    },
  });

  return token;
}

export async function resetPassword(input: {
  token: string;
  newPassword: string;
}): Promise<UserSafe> {
  const password = input.newPassword.trim();
  if (!passwordMeetsPolicy(password)) {
    throw new Error(
      "Password must be at least 8 characters with uppercase, lowercase, and a number.",
    );
  }

  const resetTokens = await prisma.passwordResetToken.findMany({
    where: { usedAt: null, expiresAt: { gt: new Date() } },
    include: { user: { include: { roles: true } } },
  });

  const resetToken = resetTokens.find(
    (record) => record.tokenHash === hashToken(input.token),
  );
  if (!resetToken) {
    throw new Error("Invalid or expired password reset token.");
  }

  const passwordHash = await hashPassword(password);

  const user = await prisma.$transaction(async (tx) => {
    await tx.passwordResetToken.update({
      where: { id: resetToken.id },
      data: { usedAt: new Date() },
    });

    const updatedUser = await tx.user.update({
      where: { id: resetToken.userId },
      data: {
        passwordHash,
      },
      include: { roles: true },
    });

    await tx.session.deleteMany({
      where: { userId: updatedUser.id },
    });

    return updatedUser;
  });

  return toSafeUser(user);
}

export async function createEmailVerificationToken(
  userId: string,
): Promise<string> {
  const token = generateToken();

  await prisma.emailVerificationToken.create({
    data: {
      userId,
      tokenHash: hashToken(token),
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24),
    },
  });

  return token;
}

export async function verifyEmailToken(
  token: string,
): Promise<UserSafe | null> {
  const records = await prisma.emailVerificationToken.findMany({
    where: { usedAt: null, expiresAt: { gt: new Date() } },
    include: { user: { include: { roles: true } } },
  });

  const record = records.find((entry) => entry.tokenHash === hashToken(token));
  if (!record) {
    return null;
  }

  const user = await prisma.$transaction(async (tx) => {
    await tx.emailVerificationToken.update({
      where: { id: record.id },
      data: { usedAt: new Date() },
    });

    const updatedUser = await tx.user.update({
      where: { id: record.userId },
      data: {
        status: UserStatus.ACTIVE,
      },
      include: { roles: true },
    });

    return updatedUser;
  });

  return toSafeUser(user);
}

export function buildSessionCookieOptions() {
  return {
    name: SESSION_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  };
}

export function getAuthErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    const message = error.message.toLowerCase();
    if (
      message.includes("invalid email") ||
      message.includes("duplicate") ||
      message.includes("already exists")
    ) {
      return error.message;
    }
    if (
      message.includes("invalid") ||
      message.includes("incorrect") ||
      message.includes("expired")
    ) {
      return error.message;
    }
    return "Authentication failed.";
  }

  return "Authentication failed.";
}

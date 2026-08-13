import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";

const loadDevelopmentEnv = () => {
  const envFiles = [
    path.resolve(process.cwd(), ".env.local"),
    path.resolve(process.cwd(), ".env"),
  ];

  for (const envFile of envFiles) {
    if (!fs.existsSync(envFile)) {
      continue;
    }

    dotenv.config({
      path: envFile,
      override: process.env.NODE_ENV !== "production",
      quiet: true,
    });
  }
};

loadDevelopmentEnv();

const isValidPostgresUrl = (value?: string): boolean =>
  typeof value === "string" && /^(postgresql|postgres):\/\//i.test(value);

if (!isValidPostgresUrl(process.env.DATABASE_URL)) {
  const envFilePath = path.resolve(process.cwd(), ".env.local");
  if (fs.existsSync(envFilePath)) {
    const envContents = fs.readFileSync(envFilePath, "utf8");
    for (const line of envContents.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) {
        continue;
      }

      const match = trimmed.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
      if (!match) {
        continue;
      }

      const [, key, rawValue] = match;
      const value = rawValue.trim();
      const cleanedValue =
        value.startsWith('"') && value.endsWith('"')
          ? value.slice(1, -1)
          : value;

      if (
        key === "DATABASE_URL" &&
        cleanedValue &&
        !isValidPostgresUrl(process.env.DATABASE_URL)
      ) {
        process.env.DATABASE_URL = cleanedValue;
      }
    }
  }
}

import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

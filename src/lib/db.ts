// src/lib/db.ts
// PrismaClient singleton — prevents multiple instances during Next.js hot reload.
// datasourceUrl explicitly passed so runtime uses the pooled connection (port 6543),
// separate from the direct connection used by migrations in prisma.config.ts.

import { PrismaClient } from "@prisma/client"

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasourceUrl: process.env.DATABASE_URL, // Pooled connection for runtime
    log: process.env.NODE_ENV === "development"
      ? ["query", "error", "warn"]
      : ["error"],
  })

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = db
}
// prisma.config.ts
// Prisma 7 requires connection URLs here instead of schema.prisma.
// DIRECT_URL (port 5432) used for migrations — pgBouncer (port 6543)
// doesn't support DDL statements like CREATE TABLE.

import "dotenv/config"
import { defineConfig } from "prisma/config"

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: process.env.DIRECT_URL!, // Direct connection for CLI and migrations
  },
})
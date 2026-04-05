import { defineConfig } from "@prisma/config"

export default defineConfig({
  schema: "./prisma/schema.prisma",
  // datasource url is provided at runtime via DATABASE_URL env var
})

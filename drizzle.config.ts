import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

// Explicitly load the .env.local file from the current directory
config({ path: ".env.local" }); 

export default defineConfig({
  schema: "./db/schema.ts",
  out: "./drizzle",
  dialect: "turso",
  dbCredentials: {
    url: process.env.TURSO_DATABASE_URL!,
    authToken: process.env.TURSO_AUTH_TOKEN!,
  },
});
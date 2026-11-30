import { randomBytes } from "node:crypto";
import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3100";
const databaseURL = "http://127.0.0.1:3101";
const testDatabase = process.env.TEST_DATABASE_URL;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 2,
  timeout: 45000,
  use: { baseURL, trace: "retain-on-failure", reducedMotion: "reduce" },
  webServer: [
    {
      command: "npm run start -- --hostname 127.0.0.1 --port 3100",
      url: baseURL,
      timeout: 30000,
      env: { DATABASE_URL: "", WAITLIST_RATE_LIMIT_SECRET: "", SITE_URL: baseURL },
    },
    ...(testDatabase ? [{
      command: "npm run start -- --hostname 127.0.0.1 --port 3101",
      url: databaseURL,
      timeout: 30000,
      env: { DATABASE_URL: testDatabase, WAITLIST_RATE_LIMIT_SECRET: randomBytes(32).toString("hex"), BREVO_API_KEY: "", SITE_URL: databaseURL, VERCEL: "" },
    }] : []),
  ],
});

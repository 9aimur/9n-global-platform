import { defineConfig, devices } from "@playwright/test";

// Set BASE_URL to test a deployed address instead of the local build.
const baseURL = process.env.BASE_URL ?? "http://localhost:3100";

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  use: { baseURL, trace: "off" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: "npm run start -- -p 3100", url: `${baseURL}/api/health`, reuseExistingServer: false },
});

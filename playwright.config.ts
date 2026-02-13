import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: "https://haushaltsliste.vercel.app/",
    trace: "on",
    screenshot: "only-on-failure",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },

    // Mobile Testing
    {
      name: "iPhone 11 Pro",
      use: { ...devices["iPhone 11 Pro"] },
    },
    {
      name: "iPhone 16",
      use: { ...devices["iPhone 16"] },
    },
  ],

  // Local development server (optional, if you have one)
  // webServer: {
  //   command: 'npm run dev',
  //   url: 'http://127.0.0.1:5500',
  //   reuseExistingServer: !process.env.CI,
  // },
});

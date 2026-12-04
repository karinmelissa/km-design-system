// Shared Vitest config for component unit tests.
//
// Specs run in a real browser (Chrome through Playwright, like the story tests in
// the root vitest.config.ts): Shadow DOM, focus, <dialog>, adopted stylesheets and
// layout behave as they do for users. Uses the system Google Chrome
// (`channel: "chrome"`), preinstalled on developer machines and on ubuntu-latest.
import { defineConfig } from "vitest/config";
import { playwright } from "@vitest/browser-playwright";

export default defineConfig({
  test: {
    globals: true,
    browser: {
      enabled: true,
      headless: true,
      provider: playwright({ launchOptions: { channel: "chrome" } }),
      instances: [{ browser: "chromium" }],
      screenshotFailures: false,
    },
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.{spec,test}.{ts,tsx}"],
      // Minimum bar: a package without real tests fails CI.
      thresholds: { lines: 70, statements: 70, functions: 70, branches: 70 },
    },
  },
});

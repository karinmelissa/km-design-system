// Shared Vitest config for component unit tests.
//
// Specs run in a real browser (Chrome through Playwright, like the story tests in
// the root vitest.config.ts): Shadow DOM, focus, <dialog>, adopted stylesheets and
// layout behave as they do for users. Uses the system Google Chrome
// (`channel: "chrome"`), preinstalled on developer machines and on ubuntu-latest.
//
// `pnpm run test:browsers` (script name read from npm_lifecycle_event) also runs the
// specs in Firefox and WebKit (Playwright's builds: `pnpm exec playwright install
// firefox webkit` once). Popover, anchor positioning, ElementInternals and <dialog>
// differ between engines. Coverage is measured in Chrome only (V8).
import { defineConfig } from "vitest/config";
import { playwright } from "@vitest/browser-playwright";

const chrome = {
  browser: "chromium",
  provider: playwright({ launchOptions: { channel: "chrome" } }),
};
const allBrowsers = process.env.npm_lifecycle_event === "test:browsers";

export default defineConfig({
  test: {
    globals: true,
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: allBrowsers ? [chrome, { browser: "firefox" }, { browser: "webkit" }] : [chrome],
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

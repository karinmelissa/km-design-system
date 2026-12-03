// Story tests: every story in Storybook runs as a test in a real browser
// (render + play function + accessibility checks from @storybook/addon-a11y).
// Unit tests live in each package (packages/*/*/vitest.config.ts).
//
// Uses the system Google Chrome (`channel: "chrome"`), already present on
// developer machines and on GitHub's ubuntu-latest runners, so no Playwright
// browser download is needed.
import path from "node:path";
import { defineConfig } from "vitest/config";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";

export default defineConfig({
  test: {
    projects: [
      {
        extends: true,
        // lets .storybook/preview.js know it runs as a story test
        define: { "import.meta.env.STORYBOOK_STORY_TESTS": JSON.stringify("true") },
        plugins: [storybookTest({ configDir: path.join(import.meta.dirname, ".storybook") })],
        test: {
          name: "storybook",
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({ launchOptions: { channel: "chrome" } }),
            instances: [{ browser: "chromium" }],
          },
        },
      },
    ],
  },
});

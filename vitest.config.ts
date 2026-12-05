// Story tests: every story in Storybook runs as a test in a real browser
// (render + play function + accessibility checks from @storybook/addon-a11y,
// color-contrast included), once per KM style and colour mode: 8 projects,
// storybook:terminal-light … storybook:andalusian-dark. `pnpm run test:stories` runs
// them all; `vitest run --project storybook:tech-dark` runs one.
// Unit tests live in each package (packages/*/*/vitest.config.ts).
//
// Uses the system Google Chrome (`channel: "chrome"`), already present on
// developer machines and on GitHub's ubuntu-latest runners, so no Playwright
// browser download is needed.
import path from "node:path";
import { defineConfig } from "vitest/config";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";

const THEMES = ["Terminal", "Groovy", "Tech", "Andalusian"];
const MODES = ["light", "dark"];

export default defineConfig({
  test: {
    projects: THEMES.flatMap((theme, i) =>
      MODES.map((mode) => ({
        extends: true,
        // read by .storybook/preview.js: story-test run, theme and mode
        define: {
          "import.meta.env.STORYBOOK_STORY_TESTS": JSON.stringify("true"),
          "import.meta.env.STORYBOOK_THEME": JSON.stringify(theme),
          "import.meta.env.STORYBOOK_MODE": JSON.stringify(mode),
        },
        plugins: [storybookTest({ configDir: path.join(import.meta.dirname, ".storybook") })],
        test: {
          name: `storybook:${theme.toLowerCase()}-${mode}`,
          // one project after another: 8 Chrome pools at once saturate a laptop
          // and a CI runner (one project takes ~1.5 min)
          sequence: { groupOrder: i * MODES.length + MODES.indexOf(mode) },
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({ launchOptions: { channel: "chrome" } }),
            instances: [{ browser: "chromium" }],
          },
        },
      })),
    ),
  },
});

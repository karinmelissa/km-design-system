import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
import { mergeConfig } from "vite";

/** @type {import('@storybook/web-components-vite').StorybookConfig} */
const config = {
  stories: [
    "../stories/**/*.mdx",
    "../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  addons: [
    getAbsolutePath("@storybook/addon-links"),
    getAbsolutePath("@storybook/addon-themes"),
    getAbsolutePath("@storybook/addon-docs"),
    getAbsolutePath("@storybook/addon-mcp"),
    getAbsolutePath("@storybook/addon-a11y"),
  ],
  framework: {
    name: getAbsolutePath("@storybook/web-components-vite"),
    options: {},
  },
  async viteFinal(config) {
    return mergeConfig(config, {
      resolve: {
        // @atomico/storybook (2.6.3) still imports the Storybook 8 packages that
        // Storybook 9 consolidated into core. Point them at their core equivalents.
        alias: {
          "@storybook/preview-api": "storybook/preview-api",
          "@storybook/docs-tools": "storybook/internal/docs-tools",
        },
      },
      plugins: [
        // Stories import the built packages (lib/*.js), so no JSX/TSX include is
        // needed (the `storybook` option is broken in @atomico/vite 3.1).
        ...(await import("@atomico/vite")).default(),
      ],
    });
  },
  docs: {},
  staticDirs: ["../public/assets"],
  storySorts: [{ method: "alphabetical", order: ["Introduction", "Tokens", "Atoms", "Molecules", "Organisms"] }],
};

export default config;

function getAbsolutePath(value) {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}

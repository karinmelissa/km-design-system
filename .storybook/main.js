import { join, dirname } from "path";
import { mergeConfig } from "vite";
/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that use Yarn PnP or are set up within a monorepo.
 */
function getAbsolutePath(value) {
  return dirname(require.resolve(join(value, "package.json")));
}
const config = {
  stories: [
    "../stories/**/*.mdx",
    "../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  addons: [
    getAbsolutePath("@storybook/addon-links"),
    getAbsolutePath("@storybook/addon-themes"),
    getAbsolutePath("@storybook/addon-docs")
  ],
  framework: {
    name: getAbsolutePath("@storybook/web-components-vite"),
    options: {},
  },
  async viteFinal(config) {
    // 📌 return the customized config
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
        ...(await import("@atomico/vite")).default({
          // 📌 needed to define files that use JSX/TSX
          storybook: { include: ["packages/**/src/*.tsx"] },
        }),
      ],
    });
  },
  docs: {},
  staticDirs: ["../public/assets"],
};
export default config;

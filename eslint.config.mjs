// ESLint flat config for the monorepo.
// - JS/TS recommended rules everywhere.
// - jsx-a11y on component sources (Atomico JSX uses the same attribute names).
// - Storybook rules on stories (https://github.com/storybookjs/eslint-plugin-storybook).
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import jsxA11y from "eslint-plugin-jsx-a11y";
import storybook from "eslint-plugin-storybook";
import globals from "globals";

export default tseslint.config(
  {
    ignores: [
      "**/node_modules/**",
      // build output (see README): never linted, never edited by hand
      "packages/*/*/lib/**",
      "packages/*/*/types/**",
      "packages/*/*/wrapper/**",
      "packages/*/*/coverage/**",
      "packages/ds-core/{lib,types,coverage}/**",
      "packages/*/*/dist/**",
      "packages/ds-tokens/build/**",
      "packages/ds-tokens/index.js",
      "packages/ds-tokens/src/tokens.d.ts",
      "public/themes/css/**",
      "storybook-static/**",
    ],
  },

  js.configs.recommended,
  ...tseslint.configs.recommended,

  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser },
    },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_", caughtErrors: "none" },
      ],
    },
  },

  // Component sources: accessibility rules for JSX
  {
    files: ["packages/**/src/**/*.tsx"],
    ...jsxA11y.flatConfigs.recommended,
  },

  // Node scripts and config files
  {
    files: [
      "**/*.config.{js,mjs,cjs,ts,mts}",
      "packages/ds-tokens/*.js",
      ".storybook/**/*.js",
      "scripts/**/*.{js,mjs,cjs}",
    ],
    languageOptions: { globals: { ...globals.node } },
  },

  // CommonJS scripts
  {
    files: ["**/*.cjs"],
    languageOptions: { sourceType: "commonjs" },
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },

  // Tests: vitest globals
  {
    files: ["**/*.{spec,test}.{ts,tsx}"],
    languageOptions: { globals: { ...globals.vitest } },
    rules: {
      // chai-style assertions (expect(x).to.be.true) are expressions by design
      "@typescript-eslint/no-unused-expressions": "off",
      "@typescript-eslint/no-explicit-any": "off",
    },
  },

  // Stories
  ...storybook.configs["flat/recommended"],
);

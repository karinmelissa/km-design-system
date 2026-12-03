// Shared Vitest config for component unit tests (jsdom).
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "jsdom",
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.{spec,test}.{ts,tsx}"],
      // Minimum bar: a package without real tests fails CI.
      thresholds: { lines: 70, statements: 70, functions: 70, branches: 70 },
    },
  },
});

// Shared Vite config for component packages. Used by `npm start` (dev page) and by
// `library` (build:compile), which reads the package's vite.config.
import atomico from "@atomico/vite";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    target: "esnext",
  },
  plugins: [atomico({ cssLiterals: { minify: true, postcss: true } })],
});

# @karinmelissa/config

Private workspace package with the configuration every component package shares.
Component packages only re-export it:

| File in the component package | Content |
|---|---|
| `tsconfig.json` | `{ "extends": "@karinmelissa/config/tsconfig.base.json" }` |
| `tsconfig.build.json` | `{ "extends": "@karinmelissa/config/tsconfig.build.json" }` |
| `vite.config.mts` | `export { default } from "@karinmelissa/config/vite.config.js";` |
| `vitest.config.ts` | `export { default } from "@karinmelissa/config/vitest.config.js";` |

Paths in the TypeScript configs use `${configDir}`, so `src/` and `types/` resolve
relative to each package. Change a setting here and every package picks it up.

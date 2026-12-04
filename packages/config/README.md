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

## Test and story helpers

Atomico 2.2.0 no longer exports `html`, and its `h()` drops positional children, which
breaks `atomico/test-dom`. These two helpers replace them in specs and stories:

| Import | Content |
|---|---|
| `@karinmelissa/config/html` | `html` (htm bound to an `h` that passes children as the `children` prop) and that `h` |
| `@karinmelissa/config/test-dom` | `fixture(vnode)`: renders into a fresh container per test (cleaned up after each test) and returns the element |

```tsx
import { html } from '@karinmelissa/config/html';
import { fixture } from '@karinmelissa/config/test-dom';

const el: any = fixture(html`<${Checkbox} checked></${Checkbox}>`);
await el.mounted;
```

Storybook uses the same `h` through `.storybook/atomico-decorator.js`. Remove the helpers
when Atomico fixes `h()` upstream.

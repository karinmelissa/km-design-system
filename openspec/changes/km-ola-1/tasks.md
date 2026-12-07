## 0. Before starting

- [x] 0.1 Stacked on PR #46 (archive + gate) instead of waiting for its merge: `feat/km-ola-1` → `feat/ds-radio` → …
- [x] 0.2 Open questions of design.md answered (2026-12-07): first version 1.0.0; the tooltip uses `aria-description`
- [x] 0.3 Read the KM READMEs and previews of Radio, Switch, Badge, Loader, Tooltip and Avatar, and run `/component-docs` for ds-checkbox, ds-button and ds-icon (patterns to reuse)

## 1. Shared groundwork

- [x] 1.1 `check-contrast.mjs`: add `text-inverse` on `surface-inverse` (4.5), `text-primary` on `surface-sunken` (4.5) and `action` on `surface-raised` (3); fix roles in `roles.js` if a style fails; script test for one new pair
- [x] 1.2 Check that `generate-jsx-types`, `generate-docs` and `check:jsx-types` handle a package that declares two tags: they do; `check-components` now accepts stories of any tag the package declares (script test)
- [x] 1.3 Generator: the story template imports `define` from `stories/define.ts` (it imported `@atomico/storybook`, removed in phase 12); script test

## 2. Components (one stacked PR each: `pnpm run new:component`, spec, one story per state with `play`, changeset)

- [x] 2.1 ds-radio: `<ds-radio-group>` (form-associated, value, roving focus, arrow keys, required) and `<ds-radio>` (role radio, KM circle, 44 px row)
- [x] 2.2 ds-switch: form-associated toggle with `role="switch"`, sizes md/sm, `start`/`end` icon slots, reduced motion; ThemeSwitcher recipe story with `sun`/`moon`
- [x] 2.3 ds-badge: neutral, `cta-1…3` and state variants, label text style, visual-only uppercase
- [x] 2.4 ds-loader: `bar`, `composition` (CSS shapes), `console` and `progress`; status/progressbar semantics; `delay`; reduced motion
- [x] 2.5 ds-tooltip: hover/focus after `delay`, Esc, hoverable, placements, `aria-description` on the trigger with cleanup
- [x] 2.6 ds-avatar: image with initials fallback on error, sizes, status with its label in the accessible name

## 3. Docs and verification

- [x] 3.1 Migration plan doc: wave 1 marked «En revisión» with its PRs (done after the merge); `llms.txt` and README API sections through `pnpm run docs`
- [x] 3.2 `pnpm run build-all`, `pnpm run docs` (commit README/llms.txt), `pnpm run test:stories` (4 styles × 2 modes), `pnpm run test:browsers` (radio and tooltip keyboard in Firefox and WebKit), `check:components`, `check:tokens`, `check:contrast`, `check:jsx-types`, `test:scripts`, lint, typecheck
- [ ] 3.3 Manual screen-reader pass of ds-tooltip and ds-radio (NVDA + Chrome, VoiceOver + Safari)
- [ ] 3.4 Visual pass of the six in 4 styles × 2 modes; a `major` changeset per package (→ 1.0.0)

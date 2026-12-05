## 0. Before starting

- [x] 0.1 Confirm 3.0 is published (PR #40 merged) and rebase this branch on main
- [x] 0.2 Record the owner's answers to open questions 5, 7, 8, 10, 11 and 12 in design.md
- [x] 0.3 Consumer apps outside the repo: owner confirmed none reads the removed tokens

## 1. Style sources

- [x] 1.1 `tokens/themes/<style>/primitives.json` for the 4 styles with KM's named colours and exact hex (from the KM `tokens.json`)
- [x] 1.2 `light.json` and `dark.json` per style: every role of the role set mapped to a primitive or a single-use literal (mapping in design D3)
- [x] 1.3 `shape.json` per style with the values of the `shape-tokens` spec
- [x] 1.4 Globals: radius `75` and `full`, stroke `1-5`, spacing `900` and `1100`, sizes 13/17/26/44/84/104 px, weight 500, families primary (Space Grotesk), mono (JetBrains Mono), secondary as deprecated alias
- [x] 1.5 Named text styles `--ds-type-*` referencing the scale, display weight and trackings
- [x] 1.6 Delete `tokens/brandsColors/`, `globals/gradients/`, `globals/elevation/` and `globals/semantic/dark-mode.css`

## 2. Build

- [x] 2.1 `roles.js`: role tables read values from the style JSON; add the 16 KM roles; derive `surface-inverse`, `text-inverse`, `border-strong`, `action-subtle`, `on-{state}`; `accent` = `accent-1`; stop writing `v2/semantic.css`
- [x] 2.2 State-role step: OKLCH mix 12 % / 20 % toward the on-colour, away when below 4.5:1, hex output, hand-set JSON values win; remove every `color-mix()`
- [x] 2.3 `build.js` / `writeTokens.js`: Style Dictionary for the globals, `roles.js` renders one `[data-style]` block per style with colour roles as `light-dark()` and the `data-mode` → `color-scheme` rules (design D2, D5); shape and `--ds-stripe-signature` in every style block
- [x] 2.4 Outputs `build/css/<style>/<style>.css`, `build/css/km/km.css`, `build/scss/<style>/<style>.scss`; copy to `public/themes/css/` for Storybook
- [x] 2.5 `package.json` exports: the 5 CSS and 4 SCSS files; `./theme{1-4}Css` and `./theme{1-4}Scss` as aliases; remove `./v2*` and delete `v2/`
- [x] 2.6 `build.test.mjs`: selectors per style, nested `data-style` and `data-mode` in a DOM test, stripe in every block, hand-set hover kept, no `--ds-primary-color-`, no `color-mix(`

## 3. Checks

- [x] 3.1 `scripts/check-contrast.mjs`: 4 styles × 2 modes and the pairs of the `color-roles-contrast` spec (state roles and CTA included)
- [x] 3.2 `scripts/check-tokens.mjs`: read the new style files; every `var(--x)` a component reads still exists
- [x] 3.3 `scripts/check-scripts.test.mjs`: cases for the new contrast pairs and file names
- [x] 3.4 Run `pnpm run build-all`, `pnpm run check:tokens`, `pnpm run check:contrast` and `pnpm run test:scripts`

## 4. Storybook

- [x] 4.1 `.storybook/theme-decorators.js`: load `km.css` once and set `data-style` + `data-mode` on `<html>`; toolbar with the 4 styles
- [x] 4.2 `.storybook/preview-head.html`: Space Grotesk (400, 500, 700) and JetBrains Mono (400, 600, 800), `display=swap`; `km.css` linked so docs pages get the tokens; `remark-gfm` for the MDX tables
- [x] 4.3 `vitest.config.ts`: projects `storybook:<style>-<mode>`; CI workflow runs `terminal-light` and `terminal-dark` on PRs and the 8 on main
- [x] 4.4 Review every existing component story in the 8 combinations (no component source change expected)

## 5. Documentation

- [x] 5.1 `stories/tokens/Colors.mdx` (roles per style and mode) and `Semantic.mdx` (KM role → repo token mapping)
- [x] 5.2 `stories/tokens/Typography.mdx` (families and `--ds-type-*`)
- [x] 5.3 `stories/tokens/Gradients.mdx` → stripe in the 4 styles; `Elevation.mdx` → surfaces, border and scrim
- [x] 5.4 New `stories/tokens/Shape.mdx` and `stories/tokens/Styles.mdx` (one view per style)
- [x] 5.5 `packages/ds-tokens/README.md` and `DESIGN-SYSTEM-TOKENS.en.md`: layers, selectors, exports, font loading, migration table from theme1–4
- [x] 5.6 `AGENTS.md` and `openspec/config.yaml`: replace "4 brand themes (`data-brand`)" with the 4 KM styles and `data-style`; mention the shape tokens; `component-architecture.md` and `component-creation-guide.md` point new components at `--ds-radius-*`, `--ds-border-width` and `--ds-type-*`

## 6. Release

- [x] 6.1 Changeset: `@karinmelissa/ds-tokens` major, with the alias mapping, removed tokens and their replacements, and the font-loading note
- [x] 6.2 `pnpm run build-all`, `pnpm run docs` (commit regenerated README/llms.txt), `pnpm run test:stories`, `pnpm run check:components`, `pnpm run check:tokens`, `pnpm run check:contrast`, `pnpm run lint`, `pnpm run typecheck`

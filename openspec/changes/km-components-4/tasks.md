## 0. Before starting

- [x] 0.1 Branch `feat/km-components-4` stacked on `feat/km-multistyle-tokens` (#42); the PR targets that branch (owner merges with merge commit, in order)
- [x] 0.2 Read the KM component READMEs and previews (Button, Checkbox, Chip, TextField, Select, Alert, Modal, Icons) and `/component-docs` for the eight packages

## 1. Tokens and scripts

- [x] 1.1 ds-tokens: `--ds-space-{1,2,3,4,6,8,12,18,22}` and the `field-label` / `caption` text styles in every style block; build test; Spacing and Typography MDX; token reference (es/en); fold into the ds-tokens changeset
- [x] 1.2 `generate-cem.mjs`: `cssProperties` from `@cssprop` tags (name and description)
- [x] 1.3 `check-components.mjs`: fail on `--ds-globals-*` reads and on undocumented `--ds-<name>--*` declarations; accept `--_<name>-*`
- [x] 1.4 `check-scripts.test.mjs`: a broken-rule case for each new rule

## 2. Components (one commit each, spec + stories + changeset)

- [x] 2.1 ds-icon 1.0.0: KM line icons as stroked paths, stroke tokens, non-scaling stroke, set grows to KM's icons plus `success` and `eye-off`
- [x] 2.2 ds-checkbox: KM box, ds-icon check/minus, 44 px, public API through `@cssprop`
- [x] 2.3 ds-button: static styles, `cta-1…3`, KM variants and sizes, 44 px, deprecated `state`
- [x] 2.4 ds-input: label above, KM box, helper in `caption`
- [x] 2.5 ds-select: same anatomy as ds-input, KM list
- [x] 2.6 ds-chip: label text style, KM colours, leading check when selected, 44 px
- [x] 2.7 ds-alert: static styles, KM colours and icon, 44 px close, no button tinting
- [x] 2.8 ds-modal: stripe, 520 px, heading-3, motion
- [x] 2.9 ds-core 1.0.0 (changeset only)

## 3. Docs and release

- [x] 3.1 `component-architecture.md`, `component-creation-guide.md` and AGENTS.md: `@cssprop`, `--_` helpers, `--ds-space-*`, no globals
- [x] 3.2 `pnpm run build-all`, `pnpm run docs` (commit README/llms.txt), `pnpm run test:stories` (8 projects), `check:components`, `check:tokens`, `check:contrast`, `check:jsx-types`, `test:scripts`, lint, typecheck
- [x] 3.3 Visual pass of the eight components in 4 styles × 2 modes (screenshots)
- [x] 3.4 Stacked PR; note that the changesets release PR waits for both PRs (decision 8)

## 0. Before starting

- [ ] 0.1 Branch `feat/km-components-4` stacked on `feat/km-multistyle-tokens` (#42); the PR targets that branch (owner merges with merge commit, in order)
- [ ] 0.2 Read the KM component READMEs and previews (Button, Checkbox, Chip, TextField, Select, Alert, Modal, Icons) and `/component-docs` for the eight packages

## 1. Tokens and scripts

- [ ] 1.1 ds-tokens: `--ds-space-{1,2,3,4,6,8,12,18,22}` and the `field-label` / `caption` text styles in every style block; build test; Spacing and Typography MDX; token reference (es/en); fold into the ds-tokens changeset
- [ ] 1.2 `generate-cem.mjs`: `cssProperties` from `@cssprop` tags (name and description)
- [ ] 1.3 `check-components.mjs`: fail on `--ds-globals-*` reads and on undocumented `--ds-<name>--*` declarations; accept `--_<name>-*`
- [ ] 1.4 `check-scripts.test.mjs`: a broken-rule case for each new rule

## 2. Components (one commit each, spec + stories + changeset)

- [ ] 2.1 ds-icon 1.0.0: KM line icons as stroked paths, stroke tokens, non-scaling stroke, set grows to KM's icons plus `success` and `eye-off`
- [ ] 2.2 ds-checkbox: KM box, ds-icon check/minus, 44 px, public API through `@cssprop`
- [ ] 2.3 ds-button: static styles, `cta-1…3`, KM variants and sizes, 44 px, deprecated `state`
- [ ] 2.4 ds-input: label above, KM box, helper in `caption`
- [ ] 2.5 ds-select: same anatomy as ds-input, KM list
- [ ] 2.6 ds-chip: label text style, KM colours, leading check when selected, 44 px
- [ ] 2.7 ds-alert: static styles, KM colours and icon, 44 px close, no button tinting
- [ ] 2.8 ds-modal: stripe, 520 px, heading-3, motion
- [ ] 2.9 ds-core 1.0.0 (changeset only)

## 3. Docs and release

- [ ] 3.1 `component-architecture.md`, `component-creation-guide.md` and AGENTS.md: `@cssprop`, `--_` helpers, `--ds-space-*`, no globals
- [ ] 3.2 `pnpm run build-all`, `pnpm run docs` (commit README/llms.txt), `pnpm run test:stories` (8 projects), `check:components`, `check:tokens`, `check:contrast`, `check:jsx-types`, `test:scripts`, lint, typecheck
- [ ] 3.3 Visual pass of the eight components in 4 styles × 2 modes (screenshots)
- [ ] 3.4 Stacked PR; note that the changesets release PR waits for both PRs (decision 8)

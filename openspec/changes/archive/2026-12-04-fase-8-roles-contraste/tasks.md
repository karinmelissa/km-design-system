## 1. Tokens

- [x] 1.1 `dark-mode.css`: AA fixes (action 700/800/900, focus-ring 600, text-secondary neutrals-80) and new roles (border-control, feedback ×4, scrim) in the four blocks
- [x] 1.2 `v2/semantic.css`: the same with `--ds-brand-*`
- [x] 1.3 Contrast check script over the generated themes (all role pairs of the spec, 4 themes × 2 modes) in CI
- [x] 1.4 Docs: `stories/tokens/semantic.mdx`, DESIGN-SYSTEM-TOKENS

## 2. ds-icon

- [x] 2.1 Scaffold with the generator; icon set, `size`, `label`
- [x] 2.2 Spec and stories (all icons, sizes, labelled)

## 3. Components on roles

- [x] 3.1 ds-button (variants and states), spinner without hex
- [x] 3.2 ds-checkbox
- [x] 3.3 ds-chip (states of decision 6), close icon via ds-icon
- [x] 3.4 ds-input, eye icons via ds-icon
- [x] 3.5 ds-select, chevron via ds-icon
- [x] 3.6 ds-alert, status and close icons via ds-icon
- [x] 3.7 ds-modal (surface, border, scrim), close icon via ds-icon
- [x] 3.8 Specs updated for the icons

## 4. Enforcement and docs

- [x] 4.1 Story-test matrix (8 projects), `beforeEach` waits for the theme, canvas painted with roles, `color-contrast` on
- [x] 4.2 `check-components.mjs`: no primitives or hex in components
- [x] 4.3 AGENTS.md (debt removed, ds-icon exception), architecture doc, generator template
- [x] 4.4 Changesets: ds-tokens minor, ds-icon new, 7 components minor

## 5. Gates

- [x] 5.1 build-all ×2 without diff, lint, typecheck, check:*, docs:check, test-all, test:stories (8 projects), build-storybook, openspec validate

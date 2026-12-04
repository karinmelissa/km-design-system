# component-test-baseline Specification

## Purpose

TBD - created by archiving change fase-6-select-y-calidad. Update Purpose after archive.

## Requirements

### Requirement: Unit specs run in a real browser

Every component package SHALL run its unit specs with Vitest browser mode in Chrome (Playwright provider), using the shared `packages/config/vitest.config.js`. No component package SHALL depend on `jsdom` or `@open-wc/testing`; `jsdom` MAY remain a root devDependency only for `scripts/generate-cem.mjs`, which loads the built components to read their props.

#### Scenario: Shared configuration

- **WHEN** `pnpm run test-all` runs
- **THEN** every package's specs execute in Chromium and coverage is collected with the existing 70% thresholds

#### Scenario: Real dialog

- **GIVEN** the ds-modal spec
- **WHEN** it opens the modal
- **THEN** it asserts on the dialog's real `showModal()` behaviour (`dialog.open` and `:modal`), not on a fallback attribute

#### Scenario: No jsdom

- **WHEN** a reviewer searches the package manifests and the catalog
- **THEN** `@open-wc/testing` appears nowhere and `jsdom` appears only in the root `package.json`

### Requirement: Interactive states have play functions

Every story whose state the user changes by interaction SHALL have a `play` function that drives it and asserts the visible result. This covers at least: Checkbox (indeterminate to checked), Select (arrow keys and Enter, Escape, filter without results), Alert (close button), Modal (Escape closes, focus is inside the dialog when open).

#### Scenario: Story tests

- **WHEN** `pnpm run test:stories` runs
- **THEN** each of the stories listed above executes its `play` function and passes, with axe checks

### Requirement: TypeScript strict mode

`packages/config/tsconfig.base.json` SHALL enable `strict: true` for every package. The only exception SHALL be `strictFunctionTypes: false`, documented in the file as a limitation of Atomico 1's `c()` typings, to revisit with Atomico 2. No per-package override SHALL relax it further.

#### Scenario: Typecheck

- **WHEN** `pnpm run typecheck` runs
- **THEN** every package passes with 0 errors under strict mode

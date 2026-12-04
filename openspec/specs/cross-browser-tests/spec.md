# cross-browser-tests Specification

## Purpose

TBD - created by archiving change fase-12-escala. Update Purpose after archive.

## Requirements

### Requirement: Unit specs in three engines

`pnpm run test:browsers` SHALL run every package's unit specs in Chrome, Firefox and WebKit, and CI
SHALL run it on every pull request.

#### Scenario: Engine difference

- **WHEN** a component relies on a property one engine does not reflect (such as `inputMode` in Firefox)
- **THEN** its spec fails in that engine

### Requirement: Story matrix

CI SHALL run every story in the 4 themes × 2 modes on `main` and on pull requests that change
`packages/ds-tokens`, `.storybook`, `vitest.config.ts` or `stories/shadow.ts`; other pull requests
SHALL run theme 1 in light and dark.

#### Scenario: Component-only PR

- **WHEN** a pull request changes only a component
- **THEN** the story tests run in `storybook:theme1-light` and `storybook:theme1-dark`

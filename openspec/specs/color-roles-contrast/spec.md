# color-roles-contrast Specification

## Purpose

TBD - created by archiving change fase-8-roles-contraste. Update Purpose after archive.

## Requirements

### Requirement: Role set

Every theme CSS (theme1–4) and `v2/semantic.css` SHALL define, in each of the light `:root`, `[data-mode="dark"]`, `prefers-color-scheme: dark` and `[data-mode="light"]` blocks: the surface, text, border and action roles; `--ds-color-border-control`; for each of `success`, `error`, `warning` and `info` the roles `--ds-color-{f}`, `--ds-color-{f}-hover`, `--ds-color-{f}-active`, `--ds-color-{f}-subtle` and `--ds-color-on-{f}`; and `--ds-color-scrim`.

#### Scenario: Derived roles follow the mode

- **GIVEN** `<div data-mode="dark">` inside a light page
- **WHEN** an element inside it reads `--ds-color-error-hover`
- **THEN** the value is derived from the dark `--ds-color-error`, not the light one

### Requirement: AA contrast in the roles

In all four themes and both modes: `--ds-color-text-primary`, `--ds-color-text-secondary`, `--ds-color-action` and each `--ds-color-{f}` SHALL reach 4.5:1 against `--ds-color-surface`; `--ds-color-on-action` against `--ds-color-action` and `--ds-color-on-{f}` against `--ds-color-{f}` SHALL reach 4.5:1; `--ds-color-{f}` against `--ds-color-{f}-subtle` SHALL reach 4.5:1; `--ds-color-border-control` and `--ds-color-focus-ring` SHALL reach 3:1 against `--ds-color-surface`.

#### Scenario: Theme 3 action

- **WHEN** theme3 is active in light mode
- **THEN** `--ds-color-action` against white is at least 4.5:1 (it was 4.13:1)

#### Scenario: Secondary text

- **WHEN** any theme is active in light mode
- **THEN** `--ds-color-text-secondary` against white is at least 4.5:1 (it was 4.26:1)

### Requirement: Contrast enforced on every story

The story tests SHALL run axe with `color-contrast` enabled for every story in each of the 8 combinations of theme1–4 and light/dark, with the theme stylesheet loaded before the story renders and the canvas painted with the surface role.

#### Scenario: A failing combination fails CI

- **WHEN** a story has text below 4.5:1 only in theme2 dark
- **THEN** `pnpm run test:stories` fails in the `storybook:theme2-dark` project

### Requirement: Components read roles only

Component source (non-test `.ts`/`.tsx` under `packages/*/*/src`) SHALL NOT reference `--ds-primary-color-*`, `--ds-globals-color-*` or a hex colour; every colour token SHALL point at a `--ds-color-*` role with a literal fallback. `pnpm run check:components` SHALL fail otherwise.

#### Scenario: Primitive step in a component

- **WHEN** a component style declares `color: var(--ds-primary-color-500)`
- **THEN** `check:components` fails naming the file

# color-roles-contrast Specification

## Purpose

TBD - created by archiving change fase-8-roles-contraste. Update Purpose after archive.

## Requirements

### Requirement: Role set

Every style CSS (`terminal`, `groovy`, `tech`, `andalusian`) SHALL define in its style block, each colour as `light-dark(<light>, <dark>)` or a single value equal in both modes: the surface, text, border and action roles; `--ds-color-border-control`; for each of `success`, `error`, `warning` and `info` the roles `--ds-color-{f}`, `--ds-color-{f}-hover`, `--ds-color-{f}-active`, `--ds-color-{f}-subtle` and `--ds-color-on-{f}`; `--ds-color-scrim`; and the KM roles `--ds-color-surface-band`, `--ds-color-surface-disabled`, `--ds-color-text-label`, `--ds-color-accent-1`, `--ds-color-accent-2`, `--ds-color-accent-3`, `--ds-color-block`, `--ds-color-cta-{1,2,3}`, `--ds-color-on-cta-{1,2,3}`, `--ds-color-cta-{1,2,3}-hover`, `--ds-color-cta-{1,2,3}-active`, `--ds-color-code-string` and `--ds-color-code-ok`. `--ds-color-accent` SHALL equal `--ds-color-accent-1`. Role names SHALL be defined only in `packages/ds-tokens/roles.js`.

#### Scenario: Derived roles follow the mode

- **GIVEN** `<div data-mode="dark">` inside a light page
- **WHEN** an element inside it reads `--ds-color-error-hover`
- **THEN** the value is derived from the dark `--ds-color-error`, not the light one

#### Scenario: KM feedback maps to existing roles

- **GIVEN** the Terminal style in light mode
- **WHEN** an element reads `--ds-color-error` and `--ds-color-error-subtle`
- **THEN** they resolve to KM's `error-fg` `#9C3B26` and `error-bg` `#F6E3DC`

### Requirement: AA contrast in the roles

In all four styles and both modes: `--ds-color-text-primary`, `--ds-color-text-secondary`, `--ds-color-text-label`, `--ds-color-action` and each `--ds-color-{f}` SHALL reach 4.5:1 against `--ds-color-surface`; `--ds-color-text-primary` and `--ds-color-text-secondary` SHALL also reach 4.5:1 against `--ds-color-surface-band` and `--ds-color-surface-raised`; `--ds-color-code-string` and `--ds-color-code-ok` SHALL reach 4.5:1 against `--ds-color-surface-raised`; `--ds-color-on-action` against `--ds-color-action`, its `-hover` and `-active`, `--ds-color-on-cta-N` against `--ds-color-cta-N`, its `-hover` and `-active`, and `--ds-color-on-{f}` against `--ds-color-{f}` SHALL reach 4.5:1; `--ds-color-{f}` against `--ds-color-{f}-subtle` SHALL reach 4.5:1; `--ds-color-text-disabled` is exempt; `--ds-color-border-control` and `--ds-color-focus-ring` SHALL reach 3:1 against `--ds-color-surface` and `--ds-color-surface-raised`. `pnpm run check:contrast` SHALL fail naming the style, mode and pair otherwise.

#### Scenario: Primary button hover in light mode

- **WHEN** any style is active in light mode
- **THEN** `--ds-color-on-action` against `--ds-color-action-hover` is at least 4.5:1

#### Scenario: CTA hover never darkens text below AA

- **WHEN** Groovy is active in light mode
- **THEN** `--ds-color-on-cta-1` against `--ds-color-cta-1-hover` is at least 4.5:1 (mixing toward the text colour would give 3.96:1)

### Requirement: Contrast enforced on every story

The story tests SHALL run axe with `color-contrast` enabled for every story in each of the 8 combinations of the four styles and light/dark (projects `storybook:<style>-<mode>`), with `data-style` and `data-mode` set on `<html>` before the story renders and the canvas painted with the surface role.

#### Scenario: A failing combination fails CI

- **WHEN** a story has text below 4.5:1 only in tech dark
- **THEN** `pnpm run test:stories` fails in the `storybook:tech-dark` project

### Requirement: Components read roles only

Component source (non-test `.ts`/`.tsx` under `packages/*/*/src`) SHALL NOT reference `--ds-primary-color-*`, `--ds-globals-color-*` or a hex colour; every colour token SHALL point at a `--ds-color-*` role with a literal fallback. `pnpm run check:components` SHALL fail otherwise.

#### Scenario: Primitive step in a component

- **WHEN** a component style declares `color: var(--ds-primary-color-500)`
- **THEN** `check:components` fails naming the file

### Requirement: Build-computed state roles

`--ds-color-{action,cta-1,cta-2,cta-3,success,error,warning,info}-hover` and `-active` SHALL be hex values computed at build time per style and mode: the base role mixed in OKLCH 12 % (hover) and 20 % (active) toward its on-colour, or away from it when the on-colour contrast would fall below 4.5:1. A value set in the style's JSON SHALL be emitted unchanged. No role SHALL use `color-mix()`.

#### Scenario: Hand-set value wins

- **GIVEN** `andalusian/dark.json` sets `action-hover` to a literal
- **WHEN** the build runs
- **THEN** `--ds-color-action-hover` in the Andalusian dark block is that literal

#### Scenario: No runtime mixing

- **WHEN** the built style files are searched for `color-mix(`
- **THEN** there is no match

# dark-mode Specification

## Purpose

TBD - created by archiving change v2-token-palette-migration. Update Purpose after archive.

## Requirements

### Requirement: Per-theme CSS includes dark mode overrides

Each built per-theme CSS file (theme1–4) SHALL include a `[data-mode="dark"]` block and a `@media (prefers-color-scheme: dark)` block that override the surface, text, border, and action role variables with warm dark-mode values. The overrides SHALL be appended after the `:root {}` block produced by Style Dictionary.

#### Scenario: Dark mode activates via attribute

- **WHEN** a consumer adds `data-mode="dark"` to any ancestor element
- **THEN** all `--ds-color-surface`, `--ds-color-text-*`, `--ds-color-border`, and `--ds-color-action` variables resolve to the dark-mode OKLCH values defined in the v2 semantic layer

#### Scenario: Dark mode activates via OS preference

- **WHEN** the user's OS is set to dark mode and no `data-mode` attribute is present
- **THEN** `@media (prefers-color-scheme: dark)` overrides the `:root` role variables with the same dark-mode values

#### Scenario: Explicit light mode overrides OS preference

- **WHEN** `data-mode="light"` is set on a wrapping element
- **THEN** the light-mode role variable values are re-asserted, overriding the `@media` block

#### Scenario: Brand primary colors remain per-theme in dark mode

- **WHEN** dark mode is active
- **THEN** `--ds-primary-color-*` variables continue to resolve to the active theme's primary steps (the dark mode layer does NOT override brand primary colors)

### Requirement: Dark mode role variables cover surfaces, text, borders, and action

The dark mode block SHALL define at minimum: `--ds-color-surface`, `--ds-color-surface-sunken`, `--ds-color-surface-raised`, `--ds-color-text-primary`, `--ds-color-text-secondary`, `--ds-color-text-disabled`, `--ds-color-border`, `--ds-color-border-strong`, `--ds-color-action`, `--ds-color-action-hover`, `--ds-color-action-active`, `--ds-color-on-action`, `--ds-color-accent`, `--ds-color-focus-ring`. All dark surfaces SHALL use warm OKLCH values (hue ~70–80) rather than pure gray/black.

#### Scenario: Warm neutrals in dark mode

- **WHEN** dark mode is active
- **THEN** `--ds-color-surface` resolves to an OKLCH value with non-zero chroma (e.g., `oklch(0.215 0.006 70)`) — not `#000` or `rgb(33,33,33)`

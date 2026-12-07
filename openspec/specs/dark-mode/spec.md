# dark-mode Specification

## Purpose

TBD - created by archiving change v2-token-palette-migration. Update Purpose after archive.

## Requirements

### Requirement: Per-theme CSS includes dark mode overrides

Each built style CSS (`terminal`, `groovy`, `tech`, `andalusian`) SHALL give every colour role its dark value through `light-dark()`, resolved against the `color-scheme` that `data-mode` sets (`dark` or `light`) or, without the attribute, the OS preference (`:root { color-scheme: light dark }`). Dark values SHALL come from the style's `dark.json`, designed per style; no hand-written `dark-mode.css` shared by all styles SHALL exist.

#### Scenario: Dark mode activates via attribute

- **WHEN** a consumer adds `data-mode="dark"` to any element inside a styled tree
- **THEN** every `--ds-color-*` role inside it resolves to that style's dark value

#### Scenario: Dark mode activates via OS preference

- **WHEN** the user's OS is set to dark mode and no `data-mode` attribute is present
- **THEN** the active style's dark values apply

#### Scenario: Explicit light mode overrides OS preference

- **WHEN** `data-mode="light"` is set on a wrapping element and the OS prefers dark
- **THEN** the style's light values apply inside it

#### Scenario: Dark values differ per style

- **WHEN** dark mode is active in Terminal and in Groovy
- **THEN** `--ds-color-surface` resolves to `#1D1E22` and `#1B1A24` respectively

### Requirement: Dark mode role variables cover surfaces, text, borders, and action

Each dark block SHALL define every role of the role set (see `color-roles-contrast`). Dark surfaces SHALL NOT be pure black (`#000000`) and dark text SHALL NOT be pure white (`#FFFFFF`).

#### Scenario: No pure black

- **WHEN** dark mode is active in any style
- **THEN** `--ds-color-surface` is not `#000000`

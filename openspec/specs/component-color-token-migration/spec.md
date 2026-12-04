# component-color-token-migration Specification

## Purpose

TBD - created by archiving change update-color-tokens-components. Update Purpose after archive.

## Requirements

### Requirement: Semantic role layer uses new primary color scale

The theme CSS files SHALL define the action roles from the primary color scale (steps 50–950) so that they meet AA: light `--ds-color-action` = `var(--ds-primary-color-700)`, `-hover` = 800, `-active` = 900, `--ds-color-focus-ring` = 600; dark `--ds-color-action` = 300, `-hover` = 200, `-active` = 100, `--ds-color-focus-ring` = 300.

#### Scenario: Light mode action tokens resolve

- **WHEN** a page loads with theme1–4 CSS applied in default (light) mode
- **THEN** `--ds-color-action` resolves to `var(--ds-primary-color-700)` and `--ds-color-action-hover` resolves to `var(--ds-primary-color-800)`

#### Scenario: Dark mode action tokens resolve

- **WHEN** a page has `[data-mode="dark"]` or `prefers-color-scheme: dark` active
- **THEN** `--ds-color-action` resolves to `var(--ds-primary-color-300)`, `--ds-color-action-hover` resolves to `var(--ds-primary-color-200)`, and `--ds-color-action-active` resolves to `var(--ds-primary-color-100)`

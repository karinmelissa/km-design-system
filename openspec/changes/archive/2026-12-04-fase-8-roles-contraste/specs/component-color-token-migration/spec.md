## MODIFIED Requirements

### Requirement: Semantic role layer uses new primary color scale
The theme CSS files SHALL define the action roles from the primary color scale (steps 50–950) so that they meet AA: light `--ds-color-action` = `var(--ds-primary-color-700)`, `-hover` = 800, `-active` = 900, `--ds-color-focus-ring` = 600; dark `--ds-color-action` = 300, `-hover` = 200, `-active` = 100, `--ds-color-focus-ring` = 300.

#### Scenario: Light mode action tokens resolve
- **WHEN** a page loads with theme1–4 CSS applied in default (light) mode
- **THEN** `--ds-color-action` resolves to `var(--ds-primary-color-700)` and `--ds-color-action-hover` resolves to `var(--ds-primary-color-800)`

#### Scenario: Dark mode action tokens resolve
- **WHEN** a page has `[data-mode="dark"]` or `prefers-color-scheme: dark` active
- **THEN** `--ds-color-action` resolves to `var(--ds-primary-color-300)`, `--ds-color-action-hover` resolves to `var(--ds-primary-color-200)`, and `--ds-color-action-active` resolves to `var(--ds-primary-color-100)`

## REMOVED Requirements

### Requirement: ds-button token file uses new primary color scale
**Reason**: ds-button tokens now point at roles (`--ds-color-action`, `--ds-color-on-action`, feedback roles), not primitive steps.
**Migration**: override `--ds-button--*` or the roles; no primitive step is read by the component.

### Requirement: ds-checkbox token file uses new primary color scale
**Reason**: ds-checkbox tokens now point at roles.
**Migration**: override `--ds-checkbox--*` or the roles.

### Requirement: ds-chip token file uses new primary color scale
**Reason**: ds-chip tokens now point at roles (`--ds-color-action-subtle`, `--ds-color-action`, `--ds-color-on-action`).
**Migration**: override `--ds-chips-*` or the roles.

### Requirement: ds-alert typo corrected
**Reason**: ds-alert no longer reads `--ds-globals-color-*`; its colours come from the feedback roles.
**Migration**: none.

### Requirement: ds-modal package has no stale primary color references
**Reason**: superseded by "Components read roles only" in `color-roles-contrast`.
**Migration**: none.

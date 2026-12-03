# component-color-token-migration Specification

## Purpose
TBD - created by archiving change update-color-tokens-components. Update Purpose after archive.
## Requirements
### Requirement: Semantic role layer uses new primary color scale
The theme CSS files SHALL define all semantic role tokens (`--ds-color-action`, `--ds-color-action-hover`, `--ds-color-action-active`, `--ds-color-action-subtle`, `--ds-color-accent`, `--ds-color-focus-ring`) using only step values that exist in the new primary color scale (50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950).

#### Scenario: Light mode action tokens resolve
- **WHEN** a page loads with theme1–4 CSS applied in default (light) mode
- **THEN** `--ds-color-action` resolves to `var(--ds-primary-color-600)` and `--ds-color-action-hover` resolves to `var(--ds-primary-color-700)`

#### Scenario: Dark mode action tokens resolve
- **WHEN** a page has `[data-mode="dark"]` or `prefers-color-scheme: dark` active
- **THEN** `--ds-color-action` resolves to `var(--ds-primary-color-300)`, `--ds-color-action-hover` resolves to `var(--ds-primary-color-200)`, and `--ds-color-action-active` resolves to `var(--ds-primary-color-100)`

#### Scenario: No undefined custom property references
- **WHEN** any theme CSS file is parsed by the browser
- **THEN** no `--ds-primary-color-{step}` reference uses a step value outside the defined set (50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950)

---

### Requirement: ds-button token file uses new primary color scale
The file `packages/atoms/ds-button/lib/css/button.tokens.js` SHALL reference only valid new-scale `--ds-primary-color-{step}` values for all variant (primary, secondary, tertiary) and state token definitions.

#### Scenario: Primary variant button background resolves
- **WHEN** `ds-button` renders with `variant="primary"` in light mode
- **THEN** `--ds-button--background` resolves to `var(--ds-primary-color-400)` (default), hover to `var(--ds-primary-color-500)`, active to `var(--ds-primary-color-600)`

#### Scenario: Focus ring token resolves
- **WHEN** `ds-button` receives keyboard focus
- **THEN** `--ds-button--border-color-focus` resolves to `var(--ds-primary-color-700)` — a valid new-scale step

#### Scenario: Tertiary variant text color resolves
- **WHEN** `ds-button` renders with `variant="tertiary"`
- **THEN** `--ds-button--color` resolves to `var(--ds-primary-color-400)` (default state)

---

### Requirement: ds-checkbox token file uses new primary color scale
The file `packages/atoms/ds-checkbox/lib/css/checkbox.style.js` SHALL reference only valid new-scale `--ds-primary-color-{step}` values.

#### Scenario: Checked state background resolves
- **WHEN** `ds-checkbox` is in `checked` state
- **THEN** `--ds-checkbox--box-background-checked` resolves to `var(--ds-primary-color-400)`

#### Scenario: Active state background resolves
- **WHEN** user presses/holds a `ds-checkbox`
- **THEN** `--ds-checkbox--box-background-active` resolves to `var(--ds-primary-color-50)` (lightest tint for pressed feedback)

#### Scenario: Focus ring resolves
- **WHEN** `ds-checkbox` is focused via keyboard
- **THEN** `--ds-checkbox--focus-ring-color` resolves to `var(--ds-primary-color-700)`

---

### Requirement: ds-chip token file uses new primary color scale
The file `packages/atoms/ds-chip/lib/css/chip.style.js` SHALL reference only valid new-scale `--ds-primary-color-{step}` values.

#### Scenario: Default chip background resolves
- **WHEN** `ds-chip` renders in its default state
- **THEN** `--ds-chips-background` resolves to `var(--ds-primary-color-200)` (light tint)

#### Scenario: Hover chip background resolves
- **WHEN** user hovers over `ds-chip`
- **THEN** `--ds-chips-background-hover` resolves to `var(--ds-primary-color-400)` (mid interactive)

#### Scenario: Chip icon and label colors resolve
- **WHEN** `ds-chip` renders in default state
- **THEN** `--ds-chips-icon-color` and `--ds-chips-label-color` resolve to `var(--ds-primary-color-600)`

---

### Requirement: ds-alert typo corrected
The file `packages/molecules/ds-alert/lib/css/alert.style.js` SHALL reference `--ds-globals-color-neutrals-*` (with the `s`) consistently. The current reference `--ds-globals-color-neutral-20` (missing `s`) SHALL be corrected to `--ds-globals-color-neutrals-20`.

#### Scenario: Alert font color resolves in all types
- **WHEN** `ds-alert` renders with any `type` prop value
- **THEN** `--ds-alert--font-color` and `--ds-icon--close-color` resolve to a defined token (not `undefined`)

---

### Requirement: ds-modal package has no stale primary color references
The `packages/molecules/ds-modal/` package SHALL contain no references to `--ds-primary-color-{step}` values outside the valid new scale (50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950).

#### Scenario: Modal primary color search returns no stale refs
- **WHEN** a search for `--ds-primary-color-` is run across all files in `packages/molecules/ds-modal/`
- **THEN** every match uses a step value in the set {50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950}


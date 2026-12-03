## Why

The design system's brand color palette was recently updated with new hex values and a new step nomenclature (from a 10-increment scale: 10, 20…100 to a Tailwind-like scale: 50, 100, 200…950). The token JSON files and the compiled theme CSS files have been updated to reflect this, but all component token files still reference the old step numbers (e.g., `--ds-primary-color-40`, `--ds-primary-color-60`), which no longer exist — breaking color rendering for all components in all themes and in both light and dark modes.

## What Changes

- **Fix semantic role layer** in all 4 compiled theme CSS files (`public/themes/css/theme{1,2,3,4}.css`): the light-mode and dark-mode `--ds-color-action`, `--ds-color-action-hover`, `--ds-color-action-active`, `--ds-color-action-subtle`, `--ds-color-accent`, and `--ds-color-focus-ring` variables still reference nonexistent old-scale steps (e.g., `-60`, `-70`, `-30`, `-20`, `-10`).
- **Update atom component token files** to use the correct new-scale step names for all primary color references:
  - `packages/atoms/ds-button/lib/css/button.tokens.js`
  - `packages/atoms/ds-checkbox/lib/css/checkbox.style.js`
  - `packages/atoms/ds-chip/lib/css/chip.style.js`
- **Verify molecule components** (`ds-alert`, `ds-modal`) for any stale primary color references or typos (e.g., `--ds-globals-color-neutral-20` missing the `s`).
- **Add explicit dark mode overrides** in component token files where applicable, so components respond correctly when `[data-mode="dark"]` or `prefers-color-scheme: dark` is active.

## Capabilities

### New Capabilities

- `component-color-token-migration`: Define the mapping from the old 10-increment primary color scale to the new 50–950 scale, enumerate every component token file that needs updating, specify the correct token substitutions for both light and dark mode per component, and document any typos or naming inconsistencies found.

### Modified Capabilities

<!-- No existing spec-level requirements are changing; this is a pure correctness fix. -->

## Impact

- **CSS custom property resolution**: All 4 themes are currently resolving primary color token references to `undefined`/`unset` for any step not in the new scale.
- **Affected files**:
  - `public/themes/css/theme1.css`, `theme2.css`, `theme3.css`, `theme4.css` (semantic role layer — light + dark)
  - `packages/atoms/ds-button/lib/css/button.tokens.js`
  - `packages/atoms/ds-checkbox/lib/css/checkbox.style.js`
  - `packages/atoms/ds-chip/lib/css/chip.style.js`
  - `packages/molecules/ds-alert/lib/css/alert.style.js` (typo check)
- **No API or prop changes**: this is a styling-only fix — no component JS behavior changes.
- **All 4 brand themes** are affected equally since they all define `--ds-primary-color-*` aliases from the new scale.

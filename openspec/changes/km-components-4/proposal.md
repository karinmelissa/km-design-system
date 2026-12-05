## Why

ds-tokens 2.0.0 (change `km-multistyle-tokens`) gives every KM style its roles, shape layer and text styles, but the components still read the shared global scales (`--ds-globals-border-radius-*`, `-stroke-*`, `-font-*`, `-spacing-*`) and their own fixed sizes. In Groovy a button is still a 32 px-radius pill with Titillium proportions, in Terminal a checkbox still has rounded 4 px corners: the styles only change colour. Phase 3 of the migration plan («Plan de migración: uikit-atomico al DS KM») moves the eight existing packages onto the KM layers so they take each style's shape, type, spacing and motion. Decision 8 releases this together with ds-tokens 2.0.0 as "KM 1.0".

Sources: the KM design system artifact (component READMEs and previews, `tokens.json`, `assets/Icons/icons.json`), the migration plan (phase 3 table and cross-cutting work) and the fourth quality audit (public CSS API, per-render `<style>`, fixed sizes).

## What Changes

- **BREAKING** ds-icon 1.0.0: line icons. Every glyph is a stroked path on a 24 × 24 grid (`fill="none"`, `stroke="currentColor"`) whose width, cap and join come from `--ds-icon-stroke`, `--ds-icon-cap` and `--ds-icon-join`, so icons take each style's stroke. The set becomes KM's 35 icons plus `success` and `eye-off` (the eight existing names keep working). `warning`, `error`, `info` and `success` carry KM's state shapes (triangle, square, circle, circle with check).
- **BREAKING** Components 4.0.0 read only roles (`--ds-color-*`), shape (`--ds-radius-*`, `--ds-border-width`, `--ds-motion-*`), text styles (`--ds-type-*`) and the new spacing tokens (`--ds-space-*`). No component reads `--ds-globals-*`; `check:components` fails if one does.
- ds-tokens (same 2.0.0 release): KM's spacing scale as `--ds-space-{1,2,3,4,6,8,12,18,22}` and two text styles for form fields, `field-label` (14 px, 500) and `caption` (13 px).
- **BREAKING** Public CSS API: each component documents its public custom properties with `@cssprop` (they reach the manifest, README and Storybook with a description); every other custom property becomes private (`--_<name>-…`). The `--ds-<name>--spacing-*`, `-font-*` and per-state duplicates are removed. `check:components` fails on an undocumented public property.
- Button and Alert compute their styles statically (host attribute selectors) instead of a `<style>` rebuilt on every render.
- Per component, following KM:
  - ds-checkbox: 20 px box with `--ds-radius-check`, `--ds-border-width` in `border-control` on `surface-raised`, check and minus from ds-icon, 44 px touch area.
  - ds-button: **new** variants `cta-1`, `cta-2`, `cta-3`; secondary transparent with a `border` line, tertiary underlined; `--ds-radius-control`; KM sizes (sm 14 px, md 17 px `--ds-type-button`, lg 19 px) with a 44 px minimum height; disabled on `surface-disabled`; 2 px focus outline with 2 px offset. `state` stays, deprecated (decision 5), mapped to the feedback roles; removed in 5.0.
  - **BREAKING** ds-input: label above the field (KM anatomy) instead of the outlined fieldset notch; box on `surface-raised` with `border-control`, `--ds-radius-control`, 44 px minimum height, helper text below in `caption`.
  - ds-select: the same field anatomy as ds-input; list on `surface-raised` with a `border` line and `--ds-radius-container`.
  - **BREAKING** ds-chip: mono 13 px (`--ds-type-label`), `surface-raised` with `border-control`; selected fills with `action` and shows a leading `check` icon (the trailing close icon of the selected state is removed); 44 px touch height.
  - **BREAKING** ds-alert: `{state}-subtle` background, `{state}` border, title and text, the state icon at 20 px, close button with a 44 px area, `--ds-radius-container`. It no longer sets `state` on the buttons of its `content-button` slot (`state` is deprecated).
  - ds-modal: 6 px `--ds-stripe-signature` at the top, at most 520 px wide, `--ds-radius-container`, title in `heading-3`, entrance with `--ds-motion-base` (none under `prefers-reduced-motion`).
- Every component honours `prefers-reduced-motion` for its transitions.
- Out of scope: textarea, left icon and counter for ds-input (KM TextField extras), removable chips, new components (phases 4–6).

## Capabilities

### New Capabilities

- `km-component-shape`: components read the KM layers (roles, shape, text styles, spacing), never the global scales; touch targets, focus outline and reduced motion.
- `component-css-api`: documented public custom properties (`@cssprop`), private helpers (`--_`), static styles without per-render `<style>`.
- `button-cta-variants`: the `cta-1…3` variants and the deprecated `state`.
- `km-space-tokens`: `--ds-space-*` and the `field-label` / `caption` text styles in ds-tokens.

### Modified Capabilities

- `ds-icon`: line icons that read the style's stroke tokens; the set grows to KM's icons; checkbox and chip also render ds-icon.
- `component-contract`: two new rules (no `--ds-globals-*` reads, documented public custom properties).
- `v3-public-api`: component token naming allows private `--_<name>-*` helpers.

## Impact

- Packages: ds-icon 1.0.0 (from 0.2.0), ds-core 1.0.0 (from 0.1.0, no API change: decision recorded on 2026-12-05), ds-button, ds-checkbox, ds-chip, ds-input, ds-select, ds-alert, ds-modal 4.0.0; ds-tokens stays in its pending 2.0.0 (minor additions folded into its changeset).
- Removed public custom properties are listed per component in the changesets; apps that set them must move to the documented ones.
- Markup changes in ds-input (no `fieldset`/`legend`) and ds-chip (no trailing close icon) affect apps that styled the shadow parts through `::part` or tests that query the shadow root.
- Scripts: `scripts/check-components.mjs`, `scripts/generate-cem.mjs`, `scripts/check-scripts.test.mjs`.
- Stories and specs of the eight packages; README API sections and `llms.txt` regenerated.

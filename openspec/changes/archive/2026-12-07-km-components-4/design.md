## Context

After `km-multistyle-tokens` the roles, the shape layer and the text styles exist per KM style, but the eight packages still read the global scales and hard-coded sizes, so only colour follows the style. The KM artifact describes every existing component (Button, Checkbox, Chip, TextField, Select, Alert, Modal) and the icon set with exact measures. The quality audit adds three points that change the public API and therefore go in this major: a documented public CSS API, static styles in Button and Alert, and fixed sizes moved to tokens.

Constraints: Atomico 2 with Shadow DOM (`c(view, { props, styles })`), styles in `src/css/` as CSS-in-TS, the component contract (`check:components`), axe on every story in 4 styles × 2 modes, specs in a real browser, Spanish defaults for built-in texts. Reference components: ds-checkbox (atom) and ds-alert (molecule).

## Goals / Non-Goals

**Goals:**

- Each component looks like its KM counterpart in the four styles and both modes.
- No component reads `--ds-globals-*`; the contract enforces it.
- A small, documented public CSS API per component; everything else private.
- No `<style>` element rebuilt per render.

**Non-Goals:**

- New features from the KM READMEs that the components do not have today (textarea, left icon and counter in ds-input, removable chip, button arrow).
- New components (phases 4–6) and visual regression tests.

## Decisions

### D1 · Spacing tokens `--ds-space-N` from KM

KM names its spacing `space-1…22` (multiples of 4 px). ds-tokens emits `--ds-space-{1,2,3,4,6,8,12,18,22}` in every style block, each pointing at the global step (`--ds-space-3: var(--ds-globals-spacing-150)`). Components read `--ds-space-*` with the px value as fallback. _Alternative:_ allow components to read `--ds-globals-spacing-*`. Rejected: the audit rule is "no `--ds-globals-*` in a component", and a semantic name keeps the door open to per-style spacing.

### D2 · Two form text styles

KM's TextField uses a 14 px / 500 label and 13 px help text, neither of which is an existing text style (`label` is mono and uppercase in KM). ds-tokens adds `field-label` (14 px, 1.4, 500, sans) and `caption` (13 px, 1.4, 400, sans). Checkbox labels use `body`, helper texts `caption`.

### D3 · Public CSS API through `@cssprop`

Each component's JSDoc lists its public custom properties with `@cssprop --ds-<name>--<property> - description`. `generate-cem.mjs` takes the manifest's `cssProperties` (name and description) from those tags instead of from every declaration. `check:components` fails when a component declares a `--ds-<name>--*` property that has no `@cssprop`. Private helpers are `--_<name>-<what>` (e.g. `--_button-bg`): the contract accepts that prefix and they never reach the manifest. The public set per component is the one a theme or an app plausibly overrides (colours of the main states, radius, border width, size where it varies); spacing and font sub-properties are private.

### D4 · Static styles with host attribute selectors

Button variants and states, and Alert types, become `:host([variant="cta-1"])`, `:host([state="error"])`, `:host([type="warning"])` rules in the static `css` of the package; the props already reflect. The `<style>{customProperties(…)}</style>` elements and the token builder functions go away. Alert's unknown-type fallback (info) is kept by reflecting the normalised type on an inner element class instead of relying on the host attribute.

### D5 · Line icons with non-scaling stroke

Icons are single `<path>` elements (KM's rect and circle primitives converted to path data) with `fill: none` and `stroke: currentColor`; `stroke-width`, `stroke-linecap` and `stroke-linejoin` come from `--ds-icon-stroke`, `--ds-icon-cap`, `--ds-icon-join` (fallbacks 1.5, square, miter) through the public `--ds-icon--stroke-width`. `vector-effect: non-scaling-stroke` keeps the stroke at the style's width at 16, 20 and 24 px, as KM intends (the icon line equals the system line). The `icons` export keeps `{ viewBox, d }` per name so its shape does not change.

### D6 · ds-input anatomy: label above

KM puts the label above a bordered box; the 3.x field draws a Material-style outlined `fieldset` with the label in its `legend`. 4.0 renders `<label>` above a `div.box` that holds the start slot, the `<input>` and the end slot or password toggle, and the helper text below. The input keeps its `id`, `aria-describedby` and `aria-invalid`; the label stays the input's accessible name. ds-select gets the same anatomy so both fields line up in a form.

### D7 · Chip: selected shows a check

KM's active chip shows a leading `check`. The 3.x chip showed a trailing close icon when selected, which reads as "remove" without removing anything. 4.0 shows `<ds-icon name="check">` before the label when selected and no close icon; the `icon` slot is kept for a custom leading icon when not selected.

### D8 · Alert no longer tints its buttons

3.x set `state="<type>"` on the buttons in `content-button`. `state` is deprecated in 4.0 (decision 5) and KM's alert does not tint actions, so the alert stops doing it; apps can still pass `variant` themselves.

### D9 · Button sizes

KM: sm 14 px with 10 × 16 padding, md 17 px with 16 × 26 (`--ds-type-button`), lg 19 px with 20 × 32, all at least 44 px high. Paddings come from `--ds-space-*` (with `calc` for the 10, 20 and 26 px steps); sm and lg font sizes are private literals in rem (no text style covers them, and they are not a design-system-wide idea). Icon-only buttons are 44 × 44 at every size.

### D10 · Reduced motion

Transitions read `--ds-motion-fast` / `--ds-motion-base` and `--ds-motion-easing`; a `@media (prefers-reduced-motion: reduce)` block in each component sets them to `0s`/none. The modal entrance (opacity and a 8 px rise) is disabled there.

## Risks / Trade-offs

- [Apps override removed custom properties] → Each changeset lists the removed properties and their replacement; the README API section shows the documented set.
- [Markup changes break tests that query the shadow root] → Spec and story updates in the same commit; changesets mention the ds-input and ds-chip markup changes.
- [Fallback values drift from Terminal] → Fallbacks are copied from the built Terminal light block; `check:tokens` keeps verifying that every token a component reads exists.
- [44 px minimum height changes layouts] → It is a KM accessibility requirement (touch area); called out in the changesets.

## Migration Plan

1. ds-tokens additions (D1, D2) and the contract/manifest scripts (D3) first, so each component commit is checked.
2. One commit per component in the plan's order (ds-icon, checkbox, button, input, select, chip, alert, modal), each with spec, stories and a changeset.
3. `build-all`, `docs`, `test:stories` in the 8 projects, all checks.
4. Stacked PR on top of `feat/km-multistyle-tokens` (#42); after both merge, changesets opens the release PR for "KM 1.0".

Rollback: revert the PR; ds-tokens 2.0.0 alone still renders the 3.x components.

## Open Questions

None: decisions 5, 8 and 12 cover this phase; D1–D10 are implementation choices recorded here for review.

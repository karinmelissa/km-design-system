## Context

3.0 bundles every breaking change the third audit listed for the public contract. 2.x already
announced the removal of the 1.x events; the rest is renames whose old names are not kept as
aliases (two names for one prop is the problem being fixed).

## Goals / Non-Goals

**Goals:** one name per idea, one token scheme, a small export surface, a guide and a codemod.

**Non-Goals:** KM styles, ds-tokens themes, visual redesign, a native checkbox input, ds-core.

## Decisions

- **`state` over `error` for ds-select.** ds-input already has `state` with three values and
  ds-button uses `state` for its colours; a boolean `error` is the odd one. ds-select accepts
  `"default" | "error"` (no success style exists for it).
- **`open` over `show` for ds-alert.** Matches ds-modal and native `<dialog open>`/`<details open>`.
  `open` defaults to `true` in ds-alert (an alert is shown when rendered) and `false` in ds-modal.
- **No aliases for renamed props.** An alias would keep the two-names problem through 3.x; the
  codemod and the TypeScript JSX types catch the old names instead.
- **Exports.** `scripts/prune-exports.cjs` keeps only `.`, `./jsx` and `./custom-elements.json`
  (also added to `files`). ds-modal and stories already import package roots.
- **Button variables.** The unprefixed aliases on `:host` are removed: the styles read
  `--ds-button--*` directly, so nothing a consumer names `--color` can collide or be inherited by
  slotted content.
- **ds-input label.** The outline stays a `<fieldset>` (its `<legend>` draws the notch) with
  `role="presentation"`; the legend holds a `<label for="field">`. No visual change.
- **ds-chip.** The wrapper becomes `<button type="button" aria-pressed>`; Enter/Space come from the
  button, the keydown handler goes.
- **Codemod.** A dependency-free Node script with an explicit table of regex rewrites; it prints a
  summary and never touches files it was not given.

## Risks / Trade-offs

- Consumers that styled the old tokens lose them silently (CSS has no errors) → the guide lists
  every renamed prefix and the codemod rewrites them.
- Empty defaults can produce unlabeled fields → the stories pass labels and axe fails a story
  without one; the guide says to pass `label` or `ariaLabel`.

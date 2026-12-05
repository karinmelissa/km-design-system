# @karinmelissa/ds-icon

## 1.0.0

### Major Changes

- 0279af7: KM 1.0: line icons. Every icon is now a stroked path on a 24 × 24 grid (`fill="none"`, `stroke="currentColor"`) that takes the active KM style's line: `--ds-icon-stroke`, `--ds-icon-cap` and `--ds-icon-join` (Terminal 1.5 square miter, Groovy 2 round round, Tech 1.25, Andalusian 1.5), the same width at every size (`vector-effect: non-scaling-stroke`).
  
  - The set is KM's 35 icons plus `success` and `eye-off` (37). The 3.x names (`close`, `eye`, `eye-off`, `chevron-down`, `success`, `error`, `warning`, `info`) keep working, redrawn: `info` and `success` are circles, `warning` a triangle, `error` a square.
  - New public custom property `--ds-icon--stroke-width` (default: the style's `--ds-icon-stroke`).
  
  **Breaking:** icons are stroked, not filled. CSS that set `fill` on `ds-icon::part(svg)` must set `stroke` (or `--ds-icon--color`) instead.

## 0.2.0

### Minor Changes

- c122b47: 3.0: one public API. See docs/migration-3.0.md, which comes with a codemod (scripts/codemod-3.0.mjs).
  
  - The 1.x event names (`ChangeCheckbox`, `ClickChip`, `OnInput`, `OnChange`, `ChangeSelect`, `SearchSelect`, `OptionClick`, `CloseAlert`, `CloseModal`) are no longer dispatched. Only the `ds-*` events remain.
  - Renamed props: ds-input `helperMessage` → `helperText`; ds-select `error` → `state="error"`; ds-alert `show` → `open`. Removed: ds-input `inputId`, ds-button `name`.
  - Visible texts default to empty: ds-input `label`, `helperText` and `placeholder`; ds-select `placeholder` and `ariaLabel`; ds-modal `title`.
  - Component tokens are `--ds-<name>--*`: `--ds-chips-*` → `--ds-chip--*`, `--ds-input-*` → `--ds-input--*`, `--ds-select-*` → `--ds-select--*`. ds-button no longer declares unprefixed variables on its host.
  - Exports: `.`, `./jsx` and `./custom-elements.json` only.
  - Accessibility:
    - ds-chip is a native `<button>`.
    - ds-input labels its field with `<label for>`, and its outline is no longer announced as a group.
    - ds-checkbox's helper text is its description, not part of its name.
    - ds-modal has no `aria-labelledby` without a `title`.

### Patch Changes

- 046a5ae: Every package declares its license (MIT) and its repository and folder in `package.json`.

## 0.1.0

### Minor Changes

- c1d168a: New component `<ds-icon>`: the design system icon set (`close`, `eye`, `eye-off`, `chevron-down`, `success`, `error`, `warning`, `info`) on a 24 × 24 grid, painted with `currentColor` (or `--ds-icon--color`). `size` sets width and height in pixels (default 24). Decorative (`aria-hidden`) unless it has a `label`, which makes it `role="img"` with that accessible name. Also exports `icons`, `iconNames` and the `IconName` type.

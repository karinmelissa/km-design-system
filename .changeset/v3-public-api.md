---
"@karinmelissa/ds-alert": major
"@karinmelissa/ds-button": major
"@karinmelissa/ds-checkbox": major
"@karinmelissa/ds-chip": major
"@karinmelissa/ds-input": major
"@karinmelissa/ds-modal": major
"@karinmelissa/ds-select": major
"@karinmelissa/ds-icon": minor
---

3.0: one public API. See docs/migration-3.0.md, which comes with a codemod (scripts/codemod-3.0.mjs).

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

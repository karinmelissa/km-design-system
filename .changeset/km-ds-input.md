---
"@karinmelissa/ds-input": major
---

KM 1.0: the text field takes KM's anatomy and style. The label sits above the field (`--ds-type-field-label`), the box is `surface-raised` with a `--ds-border-width` line in `border-control` and `--ds-radius-control` corners, at least 44 px high, and the helper text is below (`--ds-type-caption`). Focus draws a 2 px `focus-ring` outline offset by 2 px; error and success colour the border and the helper text; disabled (also by a disabled fieldset) uses `surface-disabled` and `text-disabled`. The password toggle uses the 20 px `eye` / `eye-off` line icons.

**Breaking:**

- Markup: the outlined `fieldset`/`legend` (label in the notch) is replaced by `label` + `div.box` + `span#helper`; `#helper` is rendered only with `helperText`. Tests or styles that queried the shadow root must follow.
- The public CSS API is now `--ds-input--width`, `-background`, `-border-color`, `-border-width`, `-radius`, `-text-color`, `-label-color` and `-helper-color`. Removed: `--ds-input--min-width`, `-height`, `-label-width`, `-gap`, every `--ds-input--spacing-*`, `-letter-spacing-8`, `-font-*`, `-font-color*`, `-text-color-*`, `-border-color-*` (hover, focus, error, success, disabled), `-border-style`, `-border-width-focus`, `-background-color*`, `-icon-color*` and `-helper-color-disabled`.

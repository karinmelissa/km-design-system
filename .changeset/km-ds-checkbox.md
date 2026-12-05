---
"@karinmelissa/ds-checkbox": major
---

KM 1.0: the checkbox takes the KM style. A 20 px box with `--ds-radius-check` corners and a `--ds-border-width` border in `border-control` on `surface-raised`; checked and indeterminate fill with `action` and show the `check` or `minus` line icon (`ds-icon`, 2 px) in `on-action`; hover and press use the computed action states; disabled (also by a disabled fieldset) uses `surface-disabled` and `text-disabled`. The label is `--ds-type-body`, the helper text `--ds-type-caption`, and the box and label form one control at least 44 px high. Transitions use `--ds-motion-fast` and stop under `prefers-reduced-motion`.

New dependency: `@karinmelissa/ds-icon`.

**Breaking:** the public CSS API is now the documented set: `--ds-checkbox--box-size`, `-box-radius`, `-box-border-width`, `-box-background`, `-box-border-color`, `-checked-background`, `-checked-color`, `-label-color`, `-helper-color`. Removed: `--ds-checkbox--box-border-radius` (use `-box-radius`), `-box-background-checked` (use `-checked-background`), `-icon-color` (use `-checked-color`), every `-hover`, `-active`, `-disabled`, `-indeterminate` variant, `-label-font-*`, `-label-line-height`, `-helper-font-size`, `-helper-line-height`, `-helper-color-disabled`, `-focus-ring-*` and `-gap` (they follow the roles and text styles).

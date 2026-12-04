---
"@karinmelissa/ds-input": minor
---

Colours come from the semantic roles (`--ds-color-*`) instead of primitive palette steps and hex values, so all four themes and dark mode apply, and text meets WCAG AA. Component token names do not change; their default values do (a visual change).

Placeholder, helper and icons use `--ds-color-text-secondary`; the border `--ds-color-border-control`; the focus outline of the password toggle `--ds-color-focus-ring` (it was nearly invisible). The helper text stays readable when the field is disabled. New token `--ds-input-helper-color-disabled`. The show/hide password icons are `<ds-icon>`. Adds a dependency on `@karinmelissa/ds-icon`.

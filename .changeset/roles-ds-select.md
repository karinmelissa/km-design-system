---
"@karinmelissa/ds-select": minor
---

Colours come from the semantic roles (`--ds-color-*`) instead of primitive palette steps and hex values, so all four themes and dark mode apply, and text meets WCAG AA. Component token names do not change; their default values do (a visual change).

The value text uses `--ds-color-text-primary` (it was neutrals-10 on white), the chevron `--ds-color-text-secondary` and is a `<ds-icon name="chevron-down">`; the listbox uses `--ds-color-surface-raised` and the option text colour is set. The helper text stays readable when disabled. Adds a dependency on `@karinmelissa/ds-icon`.

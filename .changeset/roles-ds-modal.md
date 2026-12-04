---
"@karinmelissa/ds-modal": minor
---

Colours come from the semantic roles (`--ds-color-*`) instead of primitive palette steps and hex values, so all four themes and dark mode apply, and text meets WCAG AA. Component token names do not change; their default values do (a visual change).

Dialog surface `--ds-color-surface-raised`, borders `--ds-color-border`, backdrop `--ds-color-scrim`, text `--ds-color-text-primary` (dark mode works). The close icon is `<ds-icon name="close">`. Adds a dependency on `@karinmelissa/ds-icon`.

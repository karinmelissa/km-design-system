---
"@karinmelissa/ds-chip": minor
---

Colours come from the semantic roles (`--ds-color-*`) instead of primitive palette steps and hex values, so all four themes and dark mode apply, and text meets WCAG AA. Component token names do not change; their default values do (a visual change).

New states: default tinted, hover a stronger tint, selected and pressed filled with the action colour (hover was 2.3:1), selected + hover `--ds-color-action-hover`. New token `--ds-chips-background-selected-hover`. The remove icon is `<ds-icon name="close">`. Adds a dependency on `@karinmelissa/ds-icon`.

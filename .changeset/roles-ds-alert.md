---
"@karinmelissa/ds-alert": minor
---

Colours come from the semantic roles (`--ds-color-*`) instead of primitive palette steps and hex values, so all four themes and dark mode apply, and text meets WCAG AA. Component token names do not change; their default values do (a visual change).

Backgrounds use `--ds-color-<type>-subtle`, the status icon `--ds-color-<type>` (`--ds-icon--start-color` and `--ds-icon--close-color` now apply). Status and close icons are `<ds-icon>`; the `error` and `info` glyphs were swapped and now match their meaning. Adds a dependency on `@karinmelissa/ds-icon`.

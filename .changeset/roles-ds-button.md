---
"@karinmelissa/ds-button": minor
---

Colours come from the semantic roles (`--ds-color-*`) instead of primitive palette steps and hex values, so all four themes and dark mode apply, and text meets WCAG AA. Component token names do not change; their default values do (a visual change).

Primary buttons were below AA (2.37–2.72:1 with primary-400); they now use `--ds-color-action` (≥ 6.3:1) with `--ds-color-on-action`. `state` colours come from the feedback roles. The loading spinner uses `currentColor`.

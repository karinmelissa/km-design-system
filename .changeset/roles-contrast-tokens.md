---
"@karinmelissa/ds-tokens": minor
---

Semantic roles meet WCAG AA in all four themes and both modes, and the role set grows.

- **Changed values (light mode):** `--ds-color-action` primary 600 → 700 (theme3 was 4.13:1), `--ds-color-action-hover` 700 → 800, `--ds-color-action-active` 700 → 900, `--ds-color-focus-ring` 400 → 600, `--ds-color-text-secondary` neutrals-70 → neutrals-80 (was 4.26:1). Text and fills that use these roles get darker.
- **New roles**, in every theme, both modes and `v2/semantic.css`: `--ds-color-border-control` (field boundaries, ≥ 3:1); for `success`, `error`, `warning` and `info`: `--ds-color-<f>`, `-hover`, `-active`, `-subtle` and `--ds-color-on-<f>`; `--ds-color-scrim`.
- `v2/semantic.css`: dark `--ds-color-action` moves from brand-400 to brand-300, matching the themes.
- Roles are now defined once in `roles.js` and generated into `tokens/globals/semantic/dark-mode.css` and `v2/semantic.css` by the build; edit `roles.js`, not the CSS.

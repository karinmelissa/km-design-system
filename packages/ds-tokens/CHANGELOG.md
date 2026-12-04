## Historial de cambios

## 1.3.1

### Patch Changes

- a4106a6: Real package description, and a build test that checks the four themes declare every semantic role in light and dark.
- 046a5ae: Every package declares its license (MIT) and its repository and folder in `package.json`.

## 1.3.0

### Minor Changes

- c1d168a: Semantic roles meet WCAG AA in all four themes and both modes, and the role set grows.
  
  - **Changed values (light mode):** `--ds-color-action` primary 600 → 700 (theme3 was 4.13:1), `--ds-color-action-hover` 700 → 800, `--ds-color-action-active` 700 → 900, `--ds-color-focus-ring` 400 → 600, `--ds-color-text-secondary` neutrals-70 → neutrals-80 (was 4.26:1). Text and fills that use these roles get darker.
  - **New roles**, in every theme, both modes and `v2/semantic.css`: `--ds-color-border-control` (field boundaries, ≥ 3:1); for `success`, `error`, `warning` and `info`: `--ds-color-<f>`, `-hover`, `-active`, `-subtle` and `--ds-color-on-<f>`; `--ds-color-scrim`.
  - `v2/semantic.css`: dark `--ds-color-action` moves from brand-400 to brand-300, matching the themes.
  - Roles are now defined once in `roles.js` and generated into `tokens/globals/semantic/dark-mode.css` and `v2/semantic.css` by the build; edit `roles.js`, not the CSS.

### Patch Changes

- a0b0265: Las peer dependencies opcionales de los wrappers declaran rangos compatibles (`@atomico/react ^2.0.0`, `@atomico/vue ^0.3.0`) en lugar de `*`. Limpieza interna sin cambios de comportamiento (código muerto en ds-alert, campos de npm en ds-tokens).

## 1.2.0

### Minor Changes

- 2b9fdb4: Package hygiene:

  - `exports` only list files that are actually published; stale `./dist/*`, `index2` and test entries were removed, and the `ds-modal` `./components/Modal` path now matches the real file name (it failed on case-sensitive file systems).
  - Every package declares `files`, so only `lib`, `types` and `wrapper` are published.
  - `ds-chip`, `ds-input`, `ds-select`, `ds-alert` and `ds-modal` now declare `"type": "module"` (they already shipped ESM).
  - `ds-tokens` now publishes the `v2/` token files it exports; the `./jsTokens` export, whose file was never generated, was removed.
  - `ds-alert`: fixed the `--ds-globals-color-neutrals-20` token name in the source (font and close icon colours).
  - `ds-input`: `value` is no longer reflected as a host attribute, so typed text (including passwords) is not exposed in the DOM.

Si la versión publicada es por ejemplo la 1.0.0 la versión MAYOR cuando realizas un cambio incompatible en el API, =>
2.0.0 la versión MINOR cuando añades funcionalidad que compatible con versiones anteriores, y => 1.1.0 la versión PATCH
cuando reparas errores compatibles con versiones anteriores. => 1.0.1

### Versión <1.1.0>

Tipo : MINOR
Descripción de cambios : Migración a paleta v2 OKLCH. Se reemplazan los valores hex de los colores de marca (theme1–4) y feedback (success/error/warning/info) por valores perceptuales OKLCH. Se agregan tokens de escala tipográfica v2 (--ds-text-_, --ds-leading-_, --ds-tracking-_), gradientes de marca OKLCH (--ds-gradient-_) y capa semántica de dark mode (--ds-color-_) vía [data-mode="dark"] y prefers-color-scheme. Los nombres de variables CSS existentes se mantienen sin cambios; los archivos v2/_.css continúan disponibles como exportación independiente.
Fecha deploy : 13/06/2026

### Versión <>

Tipo : PATCH, MINOR, MAYOR Descripción de cambios : Se realiza ... Fecha deploy : dd/mm/yyyy

### Versión <1.0.0>

Tipo :

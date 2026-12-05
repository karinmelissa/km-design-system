## Historial de cambios

## 2.0.0

### Major Changes

- 23a99f6: KM design system (KM 1.0): the four brand-hue themes are replaced by the four KM styles, `terminal` (default), `groovy`, `tech` and `andalusian`, each designed in light and dark.
  
  - Style and mode are two attributes on any element, the nearest winning: `data-style="terminal|groovy|tech|andalusian"` and `data-mode="light|dark"` (without it, the OS preference). Colour roles hold `light-dark()` and `data-mode` sets `color-scheme`.
  - New exports: `./kmCss` (the four styles), `./terminalCss`, `./groovyCss`, `./techCss`, `./andalusianCss` and the matching `…Scss` (static light values). `.` now exports `STYLES`, `MODES` and `DEFAULT_STYLE`.
  - Role values come from KM's exact colours. New roles: `surface-band`, `surface-disabled`, `text-label`, `accent-1…3`, `block`, `cta-1…3` with `-hover`, `-active` and `on-cta-1…3`, `code-string`, `code-ok`. Hover and active of action, CTAs and feedback are computed at build time as hex, keeping their text at 4.5:1.
  - New shape layer per style: `--ds-radius-control|container|check|badge|round`, `--ds-border-width`, `--ds-icon-stroke|cap|join`, `--ds-font-display-weight`, `--ds-tracking-display|label`, `--ds-motion-fast|base|easing`.
  - Type: Space Grotesk (`--ds-globals-font-family-primary`) and JetBrains Mono (new `--ds-globals-font-family-mono`); sizes 13, 17, 26, 44, 84 and 104 px, weights 500 and 800; text styles `--ds-type-<name>-size|line-height|weight|tracking|family`. Apps load the fonts.
  - New global steps: radius `75` and `full`, stroke `1-5`, spacing `900` and `1100`.
  - KM spacing `--ds-space-{1,2,3,4,6,8,12,18,22}` (N × 4 px) and the form text styles `field-label` (14 px, 500) and `caption` (13 px), in every style block. Components read these instead of the global scales.
  - `--ds-stripe-signature`: the three accents in equal hard-stop segments.
  
  **Breaking:**
  
  | Removed                                                               | Use instead                                                                                             |
  | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
  | `./theme1Css` … `./theme4Css`, `./theme1Scss` … `./theme4Scss`        | Still work for this major as aliases of Terminal; move to `./terminalCss` or `./kmCss`                  |
  | `--ds-primary-color-*`                                                | The roles: `--ds-color-action`, `--ds-color-accent-1`…                                                  |
  | `./v2`, `./v2/*` and `data-brand` (`--ds-brand-*`)                    | `./kmCss` and `data-style`                                                                              |
  | `--ds-gradient-rainbow`                                               | `--ds-stripe-signature`                                                                                 |
  | Other `--ds-gradient-*` and `--ds-globals-gradient-*`                 | None: KM uses flat illustrations                                                                        |
  | `--ds-globals-elevation-shadow-*`, `--ds-globals-elevation-overlay-*` | `--ds-color-surface-raised`, a border and `--ds-color-scrim`                                            |
  | Titillium Web and Baloo 2                                             | Space Grotesk and JetBrains Mono; `--ds-globals-font-family-secondary` is a deprecated alias of primary |
  | `color-mix()` feedback hover/active                                   | Computed hex values (same names)                                                                        |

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

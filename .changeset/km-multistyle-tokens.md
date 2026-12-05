---
"@karinmelissa/ds-tokens": major
---

KM design system (KM 1.0): the four brand-hue themes are replaced by the four KM styles, `terminal` (default), `groovy`, `tech` and `andalusian`, each designed in light and dark.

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

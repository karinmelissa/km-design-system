## Why

The KM design system (4 styles: Mid-century terminal, Groovy 70s, Tech modern, Andalusian tile, each light and dark) replaces the four brand-hue themes (theme1–4, decision 1 of the integration analysis). Today only the primary hue changes per theme: neutrals, feedback, radii, stroke, motion and type are shared, so KM cannot be expressed. The components already read `--ds-color-*` roles (fase 8), which makes this the moment to change what the roles resolve to, and to add the shape and type layers the components will read in the next change.

Sources: the KM design system artifact (README, `tokens.json`), the analysis doc «Análisis: integrar el DS KM (4 estilos) en uikit-atomico» (decisions 1–4 and 9) and the migration plan «Plan de migración: uikit-atomico al DS KM» (phases 1 and 2).

## What Changes

- **BREAKING** ds-tokens 2.0.0: the four brand themes are replaced by four KM styles. Role values come from per-style JSON (`tokens/themes/{terminal,groovy,tech,andalusian}/`) with KM's exact hex values, light and dark designed per style. The `--ds-primary-color-*` scale and `tokens/brandsColors/theme1–4` are removed.
- **BREAKING** Style and mode are two independent attributes: `data-style="terminal|groovy|tech|andalusian"` and `data-mode="light|dark"` (decision 2). Terminal is also the `:root` default; colour roles hold `light-dark()` and `data-mode` sets `color-scheme`, so without the attribute the OS preference applies. Outputs: `terminal.css`, `groovy.css`, `tech.css`, `andalusian.css` and `km.css` (all four). The `./theme1Css…./theme4Css` and `./theme1Scss…` exports stay for one release as aliases (mapping in the changeset); `./v2/*` exports and `data-brand` are removed.
- 16 new colour roles: `surface-band`, `surface-disabled`, `text-label`, `accent-1…3`, `block`, `cta-1…3` and `on-cta-1…3`, `code-string`, `code-ok`; `scrim` gets per-style values. KM `control-border` maps to the existing `--ds-color-border-control`, KM `{state}-fg/-bg` to the existing `--ds-color-{state}` / `-subtle`. `--ds-color-accent` stays as an alias of `accent-1`.
- State roles `--ds-color-{action,cta-N,success,error,warning,info}-hover/-active` are computed at build time as hex (12 % / 20 % toward the text colour, away from it when contrast would drop below 4.5:1; decision 3). They replace today's runtime `color-mix()`. A value set by hand in the style JSON wins.
- New shape layer per style: `--ds-radius-{control,container,check,badge,round}`, `--ds-border-width`, `--ds-icon-{stroke,cap,join}`, `--ds-font-display-weight`, `--ds-tracking-{display,label}`, `--ds-motion-{fast,base,easing}`.
- Type: families Space Grotesk (primary) and JetBrains Mono (new `mono`); Baloo 2 (`secondary`) becomes a deprecated alias of primary. KM's exact sizes are added (13, 17, 26, 44, 84, 104 px; decision 4), weight 500, and named text styles `--ds-type-{display,heading-1,heading-2,heading-3,lead,body,button,label,nav,code}-{size,line-height,weight,tracking}`.
- New global steps: radius `75` and `full`, stroke `1-5`, spacing `900` (72 px) and `1100` (88 px).
- **BREAKING** No smooth gradients and no shadows (decision 9): the 14 gradient tokens (`--ds-gradient-*`, `--ds-globals-gradient-*`) and the 10 elevation tokens (`--ds-globals-elevation-*`) are removed. `--ds-stripe-signature` (accent-1/2/3 in three equal hard-stop segments) is emitted in every style block and every mode block.
- `check:contrast` covers 4 styles × 2 modes with KM's pairs; the story tests run 8 projects named after the styles.
- Storybook and docs: the theme decorator sets `data-style` instead of swapping a stylesheet, fonts load in the preview, token MDX pages (Colors, Semantic, Typography, Gradients → stripe, Elevation → surfaces, new Shape and Styles) and AGENTS.md, DESIGN-SYSTEM-TOKENS.en.md, `openspec/config.yaml` describe the styles.
- Out of scope: component changes (next change, components 4.0), ds-icon line icons, new components. Components keep reading roles and the existing globals, so they render in every style without changes.

## Capabilities

### New Capabilities

- `km-styles`: per-style token sources, `data-style` + `data-mode` selection, build outputs and export aliases.
- `shape-tokens`: the per-style shape layer (radius, border width, icon stroke, display weight, tracking, motion).
- `km-type-tokens`: KM families, added sizes and weight, and the named `--ds-type-*` text styles.
- `stripe-signature`: the hard-stop accent stripe token and where it is declared.

### Modified Capabilities

- `color-roles-contrast`: the role set gains the KM roles; values are per style; state roles become build-computed hex; contrast pairs and the story-test matrix move from theme1–4 to the 4 styles.
- `dark-mode`: dark values are designed per style (no shared hand-written `dark-mode.css`); brand primary steps no longer exist.
- `v2-gradient-tokens`: removed (decision 9).
- `v2-type-scale`: the scale stays; its outputs are the style files instead of theme1–4.

## Impact

- Packages: `@karinmelissa/ds-tokens` major (2.0.0). Public API of components (props, attributes, events, slots, CSS custom properties) does not change; their look changes because the roles they read change value (patch changesets on the components are not needed: no source change).
- Removed public CSS custom properties: `--ds-primary-color-*`, `--ds-gradient-*`, `--ds-globals-gradient-*`, `--ds-globals-elevation-*`, `--ds-brand-*` (v2 layer). Apps outside the repo must be searched for them before release.
- Consumers must load Space Grotesk and JetBrains Mono (documented; fallbacks `system-ui` / `ui-monospace` in the tokens).
- Accessibility: every text role reaches 4.5:1 and control border, focus ring and icon roles 3:1 against their surfaces in the 8 combinations, enforced by `check:contrast` and axe `color-contrast` in CI. Feedback keeps a shape per state (circle, quarter circle, triangle, square) in the components change, so colour is never the only signal.
- Files: `packages/ds-tokens/{build.js,writeTokens.js,roles.js,tokens/**,v2/,package.json,README.md}`, `scripts/check-contrast.mjs`, `scripts/check-tokens.mjs`, `.storybook/theme-decorators.js`, `.storybook/preview-head.html`, `vitest.config.ts`, `stories/tokens/*.mdx`, `AGENTS.md`, `DESIGN-SYSTEM-TOKENS.en.md`, `openspec/config.yaml`, `.changeset/`.

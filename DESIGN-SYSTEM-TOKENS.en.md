# Design System — Token Reference & Guidelines

`@karinmelissa/ds-tokens` 2.x: the tokens of the **KM design system**. One brand, four styles (Mid-century terminal, Groovy 70s, Tech modern, Andalusian tile), each designed in light and dark. Spanish version: [DESIGN-SYSTEM-TOKENS.md](DESIGN-SYSTEM-TOKENS.md). Visual reference: Storybook › Tokens.

---

## 1. Layers

```
tokens/globals/**            scales: spacing, radius, stroke, font sizes/weights/families, line heights
tokens/themes/<style>/
  primitives.json            named brand colours, KM's exact hex (teak, ochre, olive…)
  light.json · dark.json     colour roles → primitive or literal
  shape.json                 radius, border width, icon stroke, display weight, tracking, motion
roles.js                     role names (the only place), derived roles, hover/active, CSS rendering
build.js                     Style Dictionary for the globals + one block per style
```

**Primitives → roles → component tokens.** Components read only roles (`--ds-color-*`), shape (`--ds-radius-*`, `--ds-border-width`, `--ds-motion-*`…) and text styles (`--ds-type-*`). `check:components` fails on a primitive or a hard-coded colour.

## 2. Choosing style and mode

Two independent attributes on any element; the nearest ancestor wins.

| Attribute    | Values                                     | Default                    |
| ------------ | ------------------------------------------ | -------------------------- |
| `data-style` | `terminal`, `groovy`, `tech`, `andalusian` | Terminal (also on `:root`) |
| `data-mode`  | `light`, `dark`                            | the OS preference          |

Each style is a `[data-style="…"]` block that redeclares every token. Colour roles hold `light-dark(light, dark)` and `data-mode` sets `color-scheme`, so the mode is resolved by the element that uses the token: the nearest `data-mode` always wins, inside shadow DOM too.

## 3. Outputs and exports

| Export                                          | File                              | Content                                                 |
| ----------------------------------------------- | --------------------------------- | ------------------------------------------------------- |
| `./kmCss`                                       | `build/css/km/km.css`             | The four styles; Terminal is the default                |
| `./terminalCss` … `./andalusianCss`             | `build/css/<style>/<style>.css`   | One style, also on `:root`                              |
| `./terminalScss` … `./andalusianScss`           | `build/scss/<style>/<style>.scss` | Static light values (SCSS cannot switch)                |
| `./theme1Css` … `./theme4Css`, `./theme1Scss` … | Terminal                          | **Deprecated** 1.x aliases, removed in 3.0.0            |
| `.`                                             | `index.js`                        | `STYLES`, `MODES`, `DEFAULT_STYLE` for a style switcher |
| `./typography`, `./grid`                        |                                   | Global typography presets and the layout grid           |

Apps load the fonts: Space Grotesk (400, 500, 700) and JetBrains Mono (400, 600, 800).

## 4. Colour roles

| Group                 | Roles (`--ds-color-…`)                                                                                         |
| --------------------- | -------------------------------------------------------------------------------------------------------------- |
| Surfaces              | `surface`, `surface-band`, `surface-raised`, `surface-sunken`, `surface-disabled`, `surface-inverse`           |
| Text                  | `text-primary`, `text-secondary`, `text-disabled`, `text-label`, `text-inverse`                                |
| Borders               | `border`, `border-strong`, `border-control` (≥ 3:1), `focus-ring` (≥ 3:1)                                      |
| Action                | `action`, `action-hover`, `action-active`, `action-subtle`, `on-action`                                        |
| Accents (shapes only) | `accent` (= `accent-1`), `accent-1`, `accent-2`, `accent-3`, `block`                                           |
| Calls to action       | `cta-N`, `cta-N-hover`, `cta-N-active`, `on-cta-N` (N = 1, 2, 3; one per view)                                 |
| Feedback              | `{state}`, `{state}-hover`, `{state}-active`, `{state}-subtle`, `on-{state}` for success, error, warning, info |
| Code, overlay         | `code-string`, `code-ok`, `scrim`                                                                              |

KM → repo: `ink` → `text-primary`, `ink-muted` → `text-secondary`, `line` → `border`, `control-border` → `border-control`, `focus` → `focus-ring`, `action-bg/-fg` → `action`/`on-action`, `{state}-fg/-bg` → `{state}`/`{state}-subtle`, `surface-sunk` → `surface-sunken`. Derived: `surface-inverse` = ink, `text-inverse` = surface, `border-strong` = control-border, `action-subtle` = surface-band, `on-{state}` = surface.

**Hover and active** are computed at build time: 12 % and 20 % mixed in OKLCH toward the text colour, or both away from it when either would drop the text below 4.5:1; mixing toward a near-neutral ink keeps the base hue. A value written in the style's JSON wins.

**Contrast:** every text role reaches 4.5:1 and border-control, focus-ring 3:1 on their surfaces, in 4 styles × 2 modes (`pnpm run check:contrast`, CI), and axe checks every story in the same 8 combinations.

## 5. Shape

| Token                                 | Terminal          | Groovy           | Tech              | Andalusian       |
| ------------------------------------- | ----------------- | ---------------- | ----------------- | ---------------- |
| `--ds-radius-control`                 | 0                 | 999px            | 6px               | 0                |
| `--ds-radius-container`               | 0                 | 20px             | 8px               | 0                |
| `--ds-radius-check`                   | 0                 | 6px              | 4px               | 0                |
| `--ds-radius-badge`                   | 0                 | 999px            | 4px               | 0                |
| `--ds-radius-round`                   | 50%               | 50%              | 50%               | 50%              |
| `--ds-border-width`                   | 1.5px             | 2px              | 1px               | 1.5px            |
| `--ds-icon-stroke` / `-cap` / `-join` | 1.5 square miter  | 2 round round    | 1.25 square miter | 1.5 square miter |
| `--ds-font-display-weight`            | 500               | 700              | 500               | 500              |
| `--ds-tracking-display` / `-label`    | -0.035em / 0.08em | -0.03em / 0.06em | -0.02em / 0.04em  | -0.03em / 0.1em  |
| `--ds-motion-fast` / `-base`          | 160 / 200ms       | 220 / 280ms      | 120 / 160ms       | 180 / 240ms      |

`--ds-motion-easing` per style; respect `prefers-reduced-motion`.

## 6. Typography

Families: `--ds-globals-font-family-primary` (Space Grotesk), `--ds-globals-font-family-mono` (JetBrains Mono); `secondary` is a deprecated alias of primary. Text styles `--ds-type-<name>-{size,line-height,weight,tracking,family}`:

| Name                                    | Size / line height                    | Family                            |
| --------------------------------------- | ------------------------------------- | --------------------------------- |
| `display`                               | 84px / 1.02                           | sans, display weight and tracking |
| `heading-1` · `heading-2` · `heading-3` | 56 / 1.05 · 44 / 1.1 · 26 / 1.2       | sans, display weight              |
| `lead` · `body` · `button`              | 20 / 1.55 · 16 / 1.5 · 17 / 1.2 (500) | sans                              |
| `label` · `nav` · `code`                | 13 / 1.4 · 14 / 1.4 · 14 / 1.9        | mono                              |

The v2 scale (`--ds-text-*`, `--ds-leading-*`, `--ds-tracking-*`) and `--ds-globals-font-size-*` remain.

## 7. Spacing, radius and stroke scales

KM spacing, declared in every style block and the only spacing components read: `--ds-space-{1,2,3,4,6,8,12,18,22}` (N × 4 px: 4, 8, 12, 16, 24, 32, 48, 72, 88).

Global scales (for app layouts; components never read `--ds-globals-*`, `check:components` fails): `--ds-globals-spacing-{0,50,100,150,200,250,300,400,500,600,700,800,900,1100}` (0–88px), `--ds-globals-border-radius-{0…800,75,full}`, `--ds-globals-stroke-{1,1-5,2,3,4}`.

## 8. Accent stripe

`--ds-stripe-signature`: `accent-1`, `accent-2` and `accent-3` in three equal hard-stop segments (never a smooth gradient), declared in every style block. Gradients and elevation tokens were removed in 2.0.0: layers are separated with `surface-raised`, a border and `scrim`.

## 9. Consuming tokens

```ts
// an Atomico component: read roles with the Terminal light value as fallback
css`
  :host {
    --ds-button--background: var(--ds-color-action, #17181c);
    border-radius: var(--ds-radius-control, 0);
    padding: var(--ds-space-3, 0.75rem) var(--ds-space-4, 1rem);
  }
`;
```

```css
@import "@karinmelissa/ds-tokens/kmCss";
```

## 10. Migrating from 1.x

| 1.x                                                | 2.x                                                       |
| -------------------------------------------------- | --------------------------------------------------------- |
| `./theme1Css` … `./theme4Css`                      | `./terminalCss` (or `./kmCss` with `data-style`)          |
| `--ds-primary-color-*`                             | Roles: `--ds-color-action`, `--ds-color-accent-1`…        |
| `data-brand`, `./v2/*`                             | `data-style`, `./kmCss`                                   |
| `--ds-gradient-rainbow`                            | `--ds-stripe-signature`                                   |
| other `--ds-gradient-*`, `--ds-globals-gradient-*` | none (flat illustrations)                                 |
| `--ds-globals-elevation-*`                         | `--ds-color-surface-raised` + border + `--ds-color-scrim` |
| Titillium Web, Baloo 2                             | Space Grotesk, JetBrains Mono                             |

## 11. Adding a style

Add `tokens/themes/<style>/` with the four JSON files, add the name to `STYLES` in `roles.js` and `index.js`, and run `pnpm run build-all` and `pnpm run check:contrast`. No component changes.

# Design System — Token Reference & Guidelines

> **Status:** Living document. Update whenever new palettes, scales, or conventions are added.

---

## 1. Overview

This is a **Multi-Brand Design System**. The same set of components can adopt the visual identity of four different brands without changing any component file — only the theme CSS file injected into the page changes.

The token system is built with **Style Dictionary 5** and follows a two-layer architecture:

```
tokens/
├── globals/          → Universal tokens (scale, typography, neutrals, semantics)
└── brandsColors/     → Brand-specific color palettes (theme1–theme4)
```

The generated build files (`build/css/themeN/themeN.css`) merge both layers into a single `:root {}` block ready to consume.

---

## 2. Token Architecture

### 2.1 Global Layer (theme-agnostic)

Contains everything that **does not change between brands**: typographic scale, spacing, borders, shadows, neutral colors, and semantic colors (success, error, warning, info).

CSS naming convention:

```
--ds-globals-{category}-{subcategory}-{scale}
```

Examples:

```css
--ds-globals-spacing-200        /* 1rem */
--ds-globals-font-size-16       /* 1rem */
--ds-globals-color-neutrals-90  /* #3B3936 */
--ds-globals-elevation-shadow-10
```

### 2.2 Brand Layer

Contains the primary color palettes for each theme. At build time, Style Dictionary also creates semantic aliases `--ds-primary-color-{scale}` pointing to the active theme.

CSS naming convention:

```
--ds-{themeN}-primary-{scale}   → raw value per theme
--ds-primary-color-{scale}      → active alias (points to the injected theme)
```

Examples (theme1 active):

```css
--ds-theme1-primary-50: #244162;
--ds-primary-color-50: var(--ds-theme1-primary-50); /* brand principal color */
```

> **Golden rule:** Components always consume `--ds-primary-color-*`, never `--ds-themeN-primary-*` directly. This ensures theme switching is transparent.

---

## 3. Color System

### 3.1 Brand Color Scale

Each brand palette uses **7 levels** numbered from 10 to 70, where:

| Level  | Semantic use                                                    |
| ------ | --------------------------------------------------------------- |
| **10** | Backgrounds, very light surfaces, hover states                  |
| **20** | Active backgrounds, subtle borders                              |
| **30** | Secondary icons, text on light backgrounds                      |
| **40** | Secondary buttons, interactive states                           |
| **50** | **Principal brand color** — CTAs, primary buttons, active links |
| **60** | Hover / pressed states of the principal color                   |
| **70** | Text on colored backgrounds, dark variants                      |

> `--ds-primary-color-50` is **always** the principal color in any palette. This invariant must be respected when creating new palettes.

### 3.2 Current Brand Palettes

#### Theme 1 — Blue

| CSS Token               | Hex value | Description        |
| ----------------------- | --------- | ------------------ |
| `--ds-primary-color-10` | `#E0E6F0` | Very light blue    |
| `--ds-primary-color-20` | `#A2B2CC` | Grayish blue       |
| `--ds-primary-color-30` | `#62759E` | Mid blue           |
| `--ds-primary-color-40` | `#3A507A` | Dark blue          |
| `--ds-primary-color-50` | `#244162` | **Principal blue** |
| `--ds-primary-color-60` | `#1B314C` | Very dark blue     |
| `--ds-primary-color-70` | `#122238` | Navy               |

#### Theme 2 — Green / Teal

| CSS Token               | Hex value | Description         |
| ----------------------- | --------- | ------------------- |
| `--ds-primary-color-10` | `#D4ECE4` | Pale aqua green     |
| `--ds-primary-color-20` | `#A1D5C3` | Mid aqua green      |
| `--ds-primary-color-30` | `#6FBEA1` | Teal green          |
| `--ds-primary-color-40` | `#4AA585` | Saturated green     |
| `--ds-primary-color-50` | `#3A806A` | **Principal green** |
| `--ds-primary-color-60` | `#2B6150` | Dark green          |
| `--ds-primary-color-70` | `#1C4136` | Forest green        |

#### Theme 3 — Orange

| CSS Token               | Hex value | Description          |
| ----------------------- | --------- | -------------------- |
| `--ds-primary-color-10` | `#FFE8CC` | Light peach          |
| `--ds-primary-color-20` | `#FFC780` | Light amber          |
| `--ds-primary-color-30` | `#F9A43D` | Warm orange          |
| `--ds-primary-color-40` | `#F69217` | Saturated orange     |
| `--ds-primary-color-50` | `#F3870B` | **Principal orange** |
| `--ds-primary-color-60` | `#C96A07` | Dark orange          |
| `--ds-primary-color-70` | `#9E5105` | Burnt sienna         |

#### Theme 4 — Pink / Magenta

| CSS Token               | Hex value | Description           |
| ----------------------- | --------- | --------------------- |
| `--ds-primary-color-10` | `#F2D7E4` | Pale pink             |
| `--ds-primary-color-20` | `#E198B9` | Mid pink              |
| `--ds-primary-color-30` | `#C6598D` | Dark pink             |
| `--ds-primary-color-40` | `#A72D6C` | Magenta               |
| `--ds-primary-color-50` | `#960651` | **Principal magenta** |
| `--ds-primary-color-60` | `#6E043B` | Dark magenta          |
| `--ds-primary-color-70` | `#4B0228` | Wine                  |

---

### 3.3 Global Neutral Colors

A 12-step grayscale, universal across all themes.

| CSS Token                           | Value     | Suggested use         |
| ----------------------------------- | --------- | --------------------- |
| `--ds-globals-color-neutrals-0`     | `#FFFFFF` | Pure white background |
| `--ds-globals-color-neutrals-10`    | `#E4E2DD` | Page backgrounds      |
| `--ds-globals-color-neutrals-20`    | `#D9D6D0` | Subtle dividers       |
| `--ds-globals-color-neutrals-30`    | `#CBC7C0` | Inactive borders      |
| `--ds-globals-color-neutrals-40`    | `#BEBAB2` | Placeholders          |
| `--ds-globals-color-neutrals-50`    | `#AFAAA3` | Disabled text         |
| `--ds-globals-color-neutrals-60`    | `#99948D` | Secondary icons       |
| `--ds-globals-color-neutrals-70`    | `#7F7A73` | Subtitles             |
| `--ds-globals-color-neutrals-80`    | `#5E5A55` | Body text             |
| `--ds-globals-color-neutrals-90`    | `#3B3936` | Primary text          |
| `--ds-globals-color-neutrals-100`   | `#292826` | Headings              |
| `--ds-globals-color-neutrals-black` | `#292929` | Functional black      |

### 3.4 Global Semantic Colors

Each category has 5 levels (10–50), from lightest to darkest. Components must consume these tokens for validation states — never hardcoded literal colors.

#### Success (Green)

| Token                           | Value     |
| ------------------------------- | --------- |
| `--ds-globals-color-success-10` | `#E1EDE1` |
| `--ds-globals-color-success-20` | `#C8E0C8` |
| `--ds-globals-color-success-30` | `#6A8A6A` |
| `--ds-globals-color-success-40` | `#4B6B4B` |
| `--ds-globals-color-success-50` | `#2E4E2E` |

#### Error (Red)

| Token                         | Value     |
| ----------------------------- | --------- |
| `--ds-globals-color-error-10` | `#FDEFF1` |
| `--ds-globals-color-error-20` | `#F4C9CF` |
| `--ds-globals-color-error-30` | `#C84D5F` |
| `--ds-globals-color-error-40` | `#A03B4B` |
| `--ds-globals-color-error-50` | `#7A2B3A` |

#### Warning (Amber/Earth)

| Token                           | Value     |
| ------------------------------- | --------- |
| `--ds-globals-color-warning-10` | `#FBF3DE` |
| `--ds-globals-color-warning-20` | `#F4E2C0` |
| `--ds-globals-color-warning-30` | `#A38850` |
| `--ds-globals-color-warning-40` | `#81673D` |
| `--ds-globals-color-warning-50` | `#5D4B2B` |

#### Info (Cyan blue)

| Token                        | Value     |
| ---------------------------- | --------- |
| `--ds-globals-color-info-10` | `#D9EDF7` |
| `--ds-globals-color-info-20` | `#B6DEE8` |
| `--ds-globals-color-info-30` | `#5B8A96` |
| `--ds-globals-color-info-40` | `#406875` |
| `--ds-globals-color-info-50` | `#2C4B57` |

---

## 4. Typography

### Font Families

| Token                                | Value                         | Use               |
| ------------------------------------ | ----------------------------- | ----------------- |
| `--ds-globals-font-family-primary`   | `'Titillium Web', sans-serif` | Body, UI, labels  |
| `--ds-globals-font-family-secondary` | `'Baloo 2', cursive`          | Headings, display |

### Font Sizes (14 steps)

| Token                       | rem        | px equiv.      |
| --------------------------- | ---------- | -------------- |
| `--ds-globals-font-size-12` | `0.75rem`  | 12px           |
| `--ds-globals-font-size-14` | `0.875rem` | 14px           |
| `--ds-globals-font-size-16` | `1rem`     | 16px — base    |
| `--ds-globals-font-size-18` | `1.125rem` | 18px           |
| `--ds-globals-font-size-20` | `1.25rem`  | 20px           |
| `--ds-globals-font-size-24` | `1.5rem`   | 24px           |
| `--ds-globals-font-size-28` | `1.75rem`  | 28px           |
| `--ds-globals-font-size-32` | `2rem`     | 32px           |
| `--ds-globals-font-size-36` | `2.25rem`  | 36px           |
| `--ds-globals-font-size-40` | `2.5rem`   | 40px           |
| `--ds-globals-font-size-50` | `3.125rem` | 50px           |
| `--ds-globals-font-size-56` | `3.5rem`   | 56px           |
| `--ds-globals-font-size-64` | `4rem`     | 64px           |
| `--ds-globals-font-size-88` | `5.5rem`   | 88px — display |

### Font Weights

| Token                                   | Value | Use                 |
| --------------------------------------- | ----- | ------------------- |
| `--ds-globals-font-weight-regular-400`  | `400` | Body, descriptions  |
| `--ds-globals-font-weight-semibold-600` | `600` | Subtitles, emphasis |
| `--ds-globals-font-weight-bold-700`     | `700` | Headings, CTAs      |

### Line Heights (10 steps)

| Token                               | Value    |
| ----------------------------------- | -------- |
| `--ds-globals-font-line-height-16`  | `1rem`   |
| `--ds-globals-font-line-height-24`  | `1.5rem` |
| `--ds-globals-font-line-height-32`  | `2rem`   |
| `--ds-globals-font-line-height-40`  | `2.5rem` |
| `--ds-globals-font-line-height-48`  | `3rem`   |
| `--ds-globals-font-line-height-56`  | `3.5rem` |
| `--ds-globals-font-line-height-64`  | `4rem`   |
| `--ds-globals-font-line-height-72`  | `4.5rem` |
| `--ds-globals-font-line-height-80`  | `5rem`   |
| `--ds-globals-font-line-height-112` | `7rem`   |

---

## 5. Spacing

A 12-step scale based on multiples of 4px. The token name is the scale number (not the px value).

| Token                      | rem       | px equiv. |
| -------------------------- | --------- | --------- |
| `--ds-globals-spacing-0`   | `0rem`    | 0px       |
| `--ds-globals-spacing-50`  | `0.25rem` | 4px       |
| `--ds-globals-spacing-100` | `0.5rem`  | 8px       |
| `--ds-globals-spacing-150` | `0.75rem` | 12px      |
| `--ds-globals-spacing-200` | `1rem`    | 16px      |
| `--ds-globals-spacing-250` | `1.25rem` | 20px      |
| `--ds-globals-spacing-300` | `1.5rem`  | 24px      |
| `--ds-globals-spacing-400` | `2rem`    | 32px      |
| `--ds-globals-spacing-500` | `2.5rem`  | 40px      |
| `--ds-globals-spacing-600` | `3rem`    | 48px      |
| `--ds-globals-spacing-700` | `3.5rem`  | 56px      |
| `--ds-globals-spacing-800` | `4rem`    | 64px      |

---

## 6. Border Radius

Same numeric scale as spacing (0–800).

| Token                            | Value                          |
| -------------------------------- | ------------------------------ |
| `--ds-globals-border-radius-0`   | `0rem` — no rounding           |
| `--ds-globals-border-radius-50`  | `0.25rem` — subtle             |
| `--ds-globals-border-radius-100` | `0.5rem` — inputs, small cards |
| `--ds-globals-border-radius-150` | `0.75rem`                      |
| `--ds-globals-border-radius-200` | `1rem` — medium cards          |
| `--ds-globals-border-radius-250` | `1.25rem`                      |
| `--ds-globals-border-radius-300` | `1.5rem`                       |
| `--ds-globals-border-radius-400` | `2rem`                         |
| `--ds-globals-border-radius-500` | `2.5rem`                       |
| `--ds-globals-border-radius-600` | `3rem`                         |
| `--ds-globals-border-radius-700` | `3.5rem`                       |
| `--ds-globals-border-radius-800` | `4rem` — pill / fully round    |

---

## 7. Stroke (Border Width)

4 border width values.

| Token                   | Value      | px equiv. |
| ----------------------- | ---------- | --------- |
| `--ds-globals-stroke-1` | `0.063rem` | ~1px      |
| `--ds-globals-stroke-2` | `0.125rem` | 2px       |
| `--ds-globals-stroke-3` | `0.188rem` | 3px       |
| `--ds-globals-stroke-4` | `0.25rem`  | 4px       |

---

## 8. Elevation

### Shadows (5 opacity levels)

| Token                              | Value                                   |
| ---------------------------------- | --------------------------------------- |
| `--ds-globals-elevation-shadow-5`  | `0px 4px 20px 0px rgba(36,36,38, 0.05)` |
| `--ds-globals-elevation-shadow-10` | `0px 4px 20px 0px rgba(36,36,38, 0.10)` |
| `--ds-globals-elevation-shadow-15` | `0px 4px 20px 0px rgba(36,36,38, 0.15)` |
| `--ds-globals-elevation-shadow-20` | `0px 4px 20px 0px rgba(36,36,38, 0.20)` |
| `--ds-globals-elevation-shadow-25` | `0px 4px 20px 0px rgba(36,36,38, 0.25)` |

### Overlays (5 levels)

| Token                              | Value              | Use           |
| ---------------------------------- | ------------------ | ------------- |
| `--ds-globals-elevation-overlay-1` | `rgba(0,0,0, 0.9)` | Dark modal    |
| `--ds-globals-elevation-overlay-2` | `rgba(0,0,0, 0.8)` |               |
| `--ds-globals-elevation-overlay-3` | `rgba(0,0,0, 0.7)` |               |
| `--ds-globals-elevation-overlay-4` | `rgba(0,0,0, 0.6)` |               |
| `--ds-globals-elevation-overlay-5` | `rgba(0,0,0, 0.5)` | Subtle drawer |

---

## 9. Gradients

Global gradients are aliases of the named gradient tokens:

| Alias (for use in components)                  | Base gradient                 | Definition                                                                          |
| ---------------------------------------------- | ----------------------------- | ----------------------------------------------------------------------------------- |
| `--ds-globals-gradient-horizontally-dark`      | purpleblue-horizontally-dark  | `linear-gradient(90deg, #232272 0%, #12122B 100%)`                                  |
| `--ds-globals-gradient-horizontally-light`     | purpleblue-horizontally-light | `linear-gradient(90deg, #232272 0%, #5F5ECF 100%)`                                  |
| `--ds-globals-gradient-vertically-light`       | purpleblue-vertically-light   | `linear-gradient(180deg, #232272 0%, #5F5ECF 100%)`                                 |
| `--ds-globals-gradient-diagonally-transversal` | purplered-diagonally          | `linear-gradient(168deg, #232272 0%, #6A2E92 57.03%, #9A1F87 77.85%, #E60D2E 100%)` |

> **Note:** Current gradients have a fixed identity (purple-blue and purple-red) independent of brand palettes. Evaluate whether each theme should have its own gradients.

---

## 10. Grid & Layout System

Import with `@karinmelissa/ds-tokens/grid`.

- **12-column grid**
- **6 breakpoints**: `xs` (≤576px) · `sm` (576–768px) · `md` (768–1024px) · `lm` (1024–1280px) · `lg` (1280–1440px) · `xl` (>1440px)
- **Classes**: `.row`, `.col`, `.col-{1-12}`, `.col-{bp}-{1-12}`, `.col-offset-{1-12}`
- **Gutters**: `--gutter-s-x: 0.5rem` / `--gutter-m-x: 1rem` / `--gutter-l-x: 1.5rem`

---

## 11. Typography Presets (CSS)

Import with `@karinmelissa/ds-tokens/typography`.

| Class                                                   | Use                            |
| ------------------------------------------------------- | ------------------------------ |
| `.weight-regular` / `.weight-semibold` / `.weight-bold` | Font weight                    |
| `h1` – `h5`                                             | Headings with responsive scale |
| `.large` / `.medium` / `.small` / `.extra-small`        | Body variants                  |
| `.display-s` / `.display-m` / `.display-l`              | Display / hero text            |

All classes scale down automatically at ≤576px.

---

## 12. How to Consume Tokens

### In an Atomico component

```js
import "@karinmelissa/ds-tokens/theme1Css"; // or theme2, theme3, theme4

// Inside the component, use CSS custom properties:
// color: var(--ds-primary-color-50);
// padding: var(--ds-globals-spacing-200);
```

### In SCSS

```scss
@use "@karinmelissa/ds-tokens/theme1Scss" as *;

.button {
  background: var(--ds-primary-color-50);
  padding: var(--ds-globals-spacing-100) var(--ds-globals-spacing-200);
  border-radius: var(--ds-globals-border-radius-100);
}
```

### In JavaScript / TypeScript

```ts
import tokens from "@karinmelissa/ds-tokens/jsTokens";

// tokens.dsPrimaryColor50 → '#244162' (theme1)
```

---

## 13. Naming Convention — Summary

```
--ds-{scope}-{category}-{subcategory?}-{scale}
```

| Scope     | Contains                                                              |
| --------- | --------------------------------------------------------------------- |
| `globals` | Universal tokens (neutral, semantic, typography, spacing, elevation…) |
| `themeN`  | Raw primary colors for theme N                                        |
| `primary` | Active brand color alias (no `globals` scope)                         |

---

## Semantic roles (what components read)

Components never read a primitive step: every colour comes from a role,
`--ds-color-*`, defined in `packages/ds-tokens/roles.js` (the only place to edit them)
and written into each theme and into `v2/semantic.css` by the tokens build. Each role
is declared for light (`:root`, `[data-mode="light"]`) and dark (`[data-mode="dark"]`,
`prefers-color-scheme: dark`).

| Group    | Roles                                                                                           | Use                                                                       |
| -------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Surfaces | `surface`, `surface-sunken`, `surface-raised`, `surface-inverse`                                | Backgrounds: page, wells and disabled fills, cards/menus/dialogs, inverse |
| Text     | `text-primary`, `text-secondary`, `text-disabled`, `text-inverse`                               | Values and labels, helper/placeholder/icons, disabled text                |
| Borders  | `border`, `border-strong`, `border-control`                                                     | Dividers, emphasis, boundaries of fields and checkboxes (3:1)             |
| Action   | `action`, `action-hover`, `action-active`, `action-subtle`, `on-action`, `accent`, `focus-ring` | Primary fills, links, tints, text on fills, focus                         |
| Feedback | `success`, `error`, `warning`, `info`, each with `-hover`, `-active`, `-subtle` and `on-…`      | Status text and fills, tinted backgrounds, text on fills                  |
| Overlay  | `scrim`                                                                                         | Backdrop of modal dialogs                                                 |

**Contrast:** in all four themes and both modes, text roles and `action`/feedback
colours reach 4.5:1 on `surface` (and on their `-subtle` tint), `on-*` roles reach 4.5:1
on their fill, and `border-control`/`focus-ring` reach 3:1. `pnpm run check:contrast`
verifies every pair after a build, and axe checks every story in the 8 theme × mode
combinations (`pnpm run test:stories`).

---

## 14. Current Gaps & Suggested Improvements

| #   | Issue                                                                                    | Proposal                                                                                      |
| --- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 1   | Gradients are fixed (purple-blue) and do not vary per theme                              | Create per-theme gradients derived from each brand palette                                    |
| 2   | Only 7 levels in the brand scale (10–70) — no explicit `500` level marking the principal | Add alias `--ds-primary-color-500` → `var(--ds-primary-color-50)` for clearer semantic intent |
| 3   | ~~Semantic colors (success, error, etc.) have no component-level alias~~                 | Done: feedback roles `--ds-color-success`, `--ds-color-error`… (see Semantic roles)           |
| 4   | ~~No surface/background color token exists~~                                             | Done: `--ds-color-surface-*` roles                                                            |
| 5   | Spacing scale uses abstract numbers (50, 100…800) — not intuitive                        | Consider semantic aliases (`--ds-spacing-xs`, `--ds-spacing-sm`…) as a second layer           |
| 6   | Current gradients are not tied to any specific theme                                     | Decide whether gradients should be brand-specific or remain global                            |

---

## 15. Adding a New Brand Palette

1. Create `tokens/brandsColors/theme5/color.json` with this structure:

```json
{
  "ds": {
    "theme5": {
      "primary": {
        "10": { "value": "#XXXXXX" },
        "20": { "value": "#XXXXXX" },
        "30": { "value": "#XXXXXX" },
        "40": { "value": "#XXXXXX" },
        "50": { "value": "#XXXXXX" },
        "60": { "value": "#XXXXXX" },
        "70": { "value": "#XXXXXX" }
      }
    }
  }
}
```

2. Create `tokens/brandsColors/theme5/brand.json` referencing values with `{ds.theme5.primary.N}`.

3. Add `theme5` to the themes array in `build.js` and `config.js`.

4. Run `npm run build` inside the `ds-tokens` package.

5. Export the new CSS/SCSS in `package.json` under `./theme5Css` and `./theme5Scss`.

> **Mandatory invariant:** `--ds-primary-color-50` must always be the principal identifying color of the brand in any new palette.

---

_Generated from source tokens in `packages/ds-tokens/tokens/` — Style Dictionary 5.0.0_

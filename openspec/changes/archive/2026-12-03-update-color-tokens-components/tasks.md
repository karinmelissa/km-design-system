## 1. Investigation

- [x] 1.1 Locate the script or template that appends the semantic role layer to each theme CSS file (search for `writeTokens.js` or similar) and confirm whether fixing theme CSS files must go there or directly in the output files
- [x] 1.2 Search `packages/molecules/ds-modal/` for any `--ds-primary-color-` references and document which steps are used

## 2. Fix Semantic Role Layer in Theme CSS (All 4 Themes)

- [x] 2.1 Update light-mode semantic tokens in `public/themes/css/theme1.css`: replace `--ds-primary-color-60` → `600`, `-70` → `700`, `-50` → `500`, `-40` → `400`, and any other stale refs in the `:root` block
- [x] 2.2 Update dark-mode semantic tokens in `public/themes/css/theme1.css`: replace `--ds-primary-color-30` → `300`, `-20` → `200`, `-10` → `100`, `-40` → `400` in `[data-mode="dark"]` and `@media (prefers-color-scheme: dark)` blocks
- [x] 2.3 Apply the same light-mode semantic token fixes to `public/themes/css/theme2.css`
- [x] 2.4 Apply the same dark-mode semantic token fixes to `public/themes/css/theme2.css`
- [x] 2.5 Apply the same light-mode semantic token fixes to `public/themes/css/theme3.css`
- [x] 2.6 Apply the same dark-mode semantic token fixes to `public/themes/css/theme3.css`
- [x] 2.7 Apply the same light-mode semantic token fixes to `public/themes/css/theme4.css`
- [x] 2.8 Apply the same dark-mode semantic token fixes to `public/themes/css/theme4.css`
- [x] 2.9 If a build script owns this output, apply the same fixes there so regeneration doesn't overwrite the corrections

## 3. Fix ds-button Component Tokens

- [x] 3.1 In `packages/atoms/ds-button/lib/css/button.tokens.js`, update base token defaults: `--ds-primary-color-50` → `500`, `-70` → `700`, `-40` → `400`, `-60` → `600`
- [x] 3.2 Update the `primary` variant token block in `button.tokens.js`: background `-40` → `400`, hover `-50` → `500`, active/focus `-60` → `600`
- [x] 3.3 Update the `secondary` variant token block in `button.tokens.js`: color `-40` → `400`, hover/focus `-50` → `500`/`-60` → `600`, border-color refs
- [x] 3.4 Update the `tertiary` variant token block in `button.tokens.js`: color `-40` → `400`, hover `-60` → `600`, active/focus `-70` → `700`

## 4. Fix ds-checkbox Component Tokens

- [x] 4.1 In `packages/atoms/ds-checkbox/lib/css/checkbox.style.js`, update checked/indeterminate background and border: `-40` → `400`
- [x] 4.2 Update hover border color: `-50` → `500`
- [x] 4.3 Update active background: `-10` → `50` (lightest tint)
- [x] 4.4 Update active border color: `-60` → `600`
- [x] 4.5 Update checked-hover background/border: `-50` → `500`
- [x] 4.6 Update checked-active background/border: `-60` → `600`
- [x] 4.7 Update focus ring color: `-70` → `700`

## 5. Fix ds-chip Component Tokens

- [x] 5.1 In `packages/atoms/ds-chip/lib/css/chip.style.js`, update default background: `-30` → `200`
- [x] 5.2 Update icon, label, skip colors (default and selected): `-60` → `600`
- [x] 5.3 Update selected background: `-20` → `100`
- [x] 5.4 Update hover background: `-40` → `400`
- [x] 5.5 Update hover icon/label/skip colors: `-20` → `100`
- [x] 5.6 Update pressed background: `-50` → `500`
- [x] 5.7 Update pressed icon/label/skip colors: `-20` → `100`

## 6. Fix ds-alert Typo

- [x] 6.1 In `packages/molecules/ds-alert/lib/css/alert.style.js`, fix `--ds-globals-color-neutral-20` → `--ds-globals-color-neutrals-20` (two occurrences: `--ds-alert--font-color` and `--ds-icon--close-color`)

## 7. Fix ds-modal (if stale refs found in task 1.2)

- [x] 7.1 Apply scale mapping to any stale `--ds-primary-color-{old-step}` references found in `packages/molecules/ds-modal/`

## 8. Smoke Test

- [x] 8.1 Visually verify ds-button renders correctly in all 3 variants (primary, secondary, tertiary) in light mode across at least one theme
- [x] 8.2 Visually verify ds-button renders correctly in dark mode (`[data-mode="dark"]`)
- [x] 8.3 Visually verify ds-checkbox checked and focus states in light and dark modes
- [x] 8.4 Visually verify ds-chip default, hover, and pressed states in light mode
- [x] 8.5 Visually verify ds-alert renders all types (success, error, warning, info) without undefined color tokens

## 1. Update Brand Color Values (theme1–4)

- [x] 1.1 Update `tokens/brandsColors/theme1/color.json` — replace 7 hex steps (10–70) with OKLCH values mapped from the v2 Blue scale per the step mapping table in design.md (10→100, 20→200, 30→300, 40→500, 50→600, 60→700, 70→800)
- [x] 1.2 Update `tokens/brandsColors/theme2/color.json` — same step mapping, Teal OKLCH scale (hue 165)
- [x] 1.3 Update `tokens/brandsColors/theme3/color.json` — same step mapping, Orange OKLCH scale (hue 58)
- [x] 1.4 Update `tokens/brandsColors/theme4/color.json` — same step mapping, Magenta OKLCH scale (hue 350)

## 2. Update Feedback Color Values

- [x] 2.1 Update `tokens/globals/color/globals.json` — replace success hex values (10–50) with OKLCH from `v2/feedback.css` (success hue 145)
- [x] 2.2 Update `tokens/globals/color/globals.json` — replace error hex values with OKLCH (hue 20)
- [x] 2.3 Update `tokens/globals/color/globals.json` — replace warning hex values with OKLCH (hue 55)
- [x] 2.4 Update `tokens/globals/color/globals.json` — replace info hex values with OKLCH (hue 215)

## 3. Add v2 Type Scale Tokens

- [x] 3.1 Create `tokens/globals/font/type-scale.json` — 9 `--ds-text-*` tokens (xs through 5xl) with rem values from `v2/type.css`
- [x] 3.2 Create `tokens/globals/font/leading.json` — 4 `--ds-leading-*` tokens (tight, snug, normal, relaxed) as unitless numbers
- [x] 3.3 Create `tokens/globals/font/tracking.json` — 5 `--ds-tracking-*` tokens (tighter, tight, normal, wide, wider) as em values

## 4. Add v2 Gradient Tokens

- [x] 4.1 Create `tokens/globals/gradients/v2-brand.json` — 9 `--ds-gradient-*` tokens with inline OKLCH `linear-gradient(in oklch …)` values (diagonal and horizontal variants for blue-magenta, blue-teal, orange-teal, orange-magenta, plus rainbow)

## 5. Add Dark Mode Layer

- [x] 5.1 Create `tokens/globals/semantic/dark-mode.css` — a CSS partial with `[data-mode="dark"]`, `@media (prefers-color-scheme: dark)`, and `[data-mode="light"]` blocks defining all `--ds-color-*` role variables using OKLCH warm dark values from `v2/semantic.css`
- [x] 5.2 Update `writeTokens.js` — after building each per-theme CSS file, append the contents of `dark-mode.css` to it so the dark mode block is included in every theme output

## 6. Run Build and Verify

- [x] 6.1 Run `npm run build` inside `packages/ds-tokens` — confirm all four CSS and SCSS files are generated without errors
- [x] 6.2 Verify `build/css/theme1/theme1.css` contains `--ds-text-xs`, `--ds-gradient-blue-magenta`, `--ds-color-surface`, and `[data-mode="dark"]` block
- [x] 6.3 Verify `--ds-theme1-primary-10` through `--ds-theme1-primary-70` are present with OKLCH values in the output
- [x] 6.4 Confirm `--ds-globals-gradient-purpleblue-horizontally-dark` (v1 gradient) is still present in the output (no regressions)

## 7. Patch Version Bump

- [x] 7.1 Bump `packages/ds-tokens/package.json` version from `1.0.0` to `1.1.0` (minor bump — additive tokens + dark mode)
- [x] 7.2 Add an entry to `packages/ds-tokens/CHANGELOG.md` describing the v2 palette migration

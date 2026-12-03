## Context

`ds-tokens` is a Style Dictionary monorepo package that builds CSS/SCSS/JS token files from JSON sources. Four per-theme CSS files (`theme1–4.css`) are the primary consumer artifact: each combines all global tokens plus the active brand's primary color scale into a flat `:root {}` block. Components reference `--ds-primary-color-*` (7 steps, hex) and `--ds-globals-color-*` (hex). Brand switching is achieved by swapping the whole stylesheet — no runtime `data-brand` attribute.

The v2 design layer (added in the previous session under `packages/ds-tokens/v2/`) introduced OKLCH color values, an 11-step brand ladder, semantic role variables, dark mode, a new type scale, and OKLCH gradients. These currently live as standalone CSS files and are **not** part of the Style Dictionary build.

The constraint: adopt v2 color definitions inside the existing architecture (JSON → Style Dictionary → per-theme CSS), without introducing `data-brand` or breaking any existing CSS variable names.

## Goals / Non-Goals

**Goals:**
- Replace hex color values in theme JSON files with OKLCH equivalents from the v2 brand scales.
- Expand brand step count from 7 (10–70) to 11 (50–950) in the JSON and built CSS.
- Replace v1 feedback hex values in `globals.json` with OKLCH values from `v2/feedback.css`.
- Add dark mode support (`[data-mode="dark"]` + `@media (prefers-color-scheme: dark)`) to each per-theme CSS output via a handcrafted CSS layer appended during build.
- Add v2 type scale, leading, tracking, and gradient tokens to the Style Dictionary globals.
- Keep all existing `--ds-theme*-primary-*` and `--ds-primary-color-*` variable names intact.

**Non-Goals:**
- Introducing `data-brand` runtime brand switching.
- Migrating component internals (`ds-button`, etc.) to consume `--ds-color-action` or other role variables.
- Removing the `v2/*.css` standalone files (they stay as a secondary export).
- Changing the SCSS or JS token outputs beyond what the JSON changes produce automatically.

## Decisions

### D1 — Token step mapping: 7 → 11 steps

**Decision:** Map old 7-step names (10, 20, 30, 40, 50, 60, 70) to new semantic positions in the 11-step OKLCH ladder (50–950):

| Old step | Old intent | New step | OKLCH |
|----------|-----------|----------|-------|
| 10 | lightest tint | 100 | `oklch(0.940 …)` |
| 20 | light tint | 200 | `oklch(0.885 …)` |
| 30 | mid-light | 300 | `oklch(0.810 …)` |
| 40 | action default | 500 | `oklch(0.620 …)` |
| 50 | brand principal | 600 | `oklch(0.530 …)` |
| 60 | action hover | 700 | `oklch(0.450 …)` |
| 70 | action active/deep | 800 | `oklch(0.375 …)` |

The `color.json` files keep their existing keys (10–70) but now hold OKLCH values mapped to the above ladder positions. This preserves every `--ds-theme*-primary-*` and `--ds-primary-color-*` variable name with no component changes required.

**Alternative considered:** Rename JSON keys to 50–950 and add CSS variable aliases. Rejected — unnecessary complexity when the current keys are valid identifiers and components don't enumerate the scale numerically.

---

### D2 — Dark mode delivery: handcrafted CSS layer, not Style Dictionary

**Decision:** Dark mode overrides (`[data-mode="dark"]` block + `@media` block) are written as a static CSS partial in `tokens/globals/semantic/dark-mode.css` and appended to each per-theme output by `writeTokens.js` (or a new post-build step). They are **not** modeled as Style Dictionary tokens.

**Rationale:** Style Dictionary's CSS format wraps all tokens in a single `:root {}`. Media queries and attribute selectors cannot be expressed in the standard `css/variables` format without a custom formatter. Writing a custom formatter adds fragile plumbing. The dark mode layer is a small, stable file; appending it is simpler and more maintainable.

**Alternative considered:** Custom Style Dictionary formatter. Rejected — over-engineered for a ~30-line override file.

---

### D3 — Type, leading, tracking, gradient tokens: new JSON globals

**Decision:** Add three new JSON files to `tokens/globals/`:
- `font/type-scale.json` — `--ds-text-*` (9 steps)
- `font/leading.json` — `--ds-leading-*` (4 steps)
- `font/tracking.json` — `--ds-tracking-*` (5 steps)
- `gradients/v2-brand.json` — `--ds-gradient-*` (9 OKLCH gradients, referencing `--ds-c-*-500`)

These flow through Style Dictionary naturally and appear in all build outputs (CSS, SCSS, JS).

**Note on OKLCH gradient values:** Style Dictionary's `size/px` transform does not touch gradient strings. The values pass through as-is, so `linear-gradient(in oklch …)` is safe.

**Note on `--ds-c-*-500` references in gradients:** The primitive brand color variables (`--ds-c-blue-500`, etc.) are defined in `v2/brand-scales.css`, not in the Style Dictionary JSON. Gradient tokens in the JSON must therefore use literal OKLCH values (not `{ds.c.blue.500}` references) until the primitives are also added to the JSON.

---

### D4 — Standalone `v2/` files remain unchanged

The `v2/*.css` files added in the previous session are kept. They serve as a direct CSS import path for consumers who don't go through the build (e.g., the design tool preview). Post-migration, the per-theme CSS outputs and the `v2/` files will be consistent because both derive from the same OKLCH values.

## Risks / Trade-offs

- **OKLCH browser support** → Modern evergreen browsers (Chrome 111+, Firefox 113+, Safari 15.4+) support OKLCH. For older targets, a fallback hex value can be added as a preceding declaration. For this project (internal design system, no IE requirement) this is acceptable.
- **Step mapping mismatch** → The 7→11 mapping is semantic, not mathematical. Visual QA on all four themes after the build is required to confirm that interactive states (hover, active, focus) still read correctly.
- **Dark mode appended to per-theme CSS** → The dark mode partial references `--ds-globals-color-neutrals-*` and `--ds-brand-*`. `--ds-brand-*` is only defined in `v2/brand-scales.css`, not in the per-theme output. The appended partial must instead use the already-built `--ds-theme*-primary-*` variables (mapped to the nearest step) or inline OKLCH values. This requires per-theme dark mode variants rather than a single generic partial.
- **SCSS output** → OKLCH values are valid CSS, so SCSS consumers work correctly. However, SASS `darken()`/`lighten()` helpers applied to OKLCH variables will fail at compile time (they expect parseable colors). This is not a current usage in this repo, but worth noting.

## Migration Plan

1. Update `tokens/brandsColors/theme*/color.json` — replace hex values with OKLCH per the step mapping table (D1).
2. Update `tokens/globals/color/globals.json` — replace feedback hex values with OKLCH.
3. Add new JSON files: `font/type-scale.json`, `font/leading.json`, `font/tracking.json`, `gradients/v2-brand.json`.
4. Create dark mode CSS partials (`tokens/globals/semantic/dark-mode-theme*.css`, one per theme, or a generic one using already-resolved variables).
5. Update `writeTokens.js` to append the dark mode partial to each per-theme output file.
6. Run `npm run build` inside `ds-tokens` and verify the four CSS outputs.
7. Visual QA: inspect button, input, chip, alert, modal in all four themes and both light/dark modes.
8. Bump `ds-tokens` patch version in `package.json`.

**Rollback:** Git revert the JSON changes and rerun the build. The build output is committed, so a revert restores both source and output atomically.

## Open Questions

- Should dark mode per-theme partials be 4 separate files (one per theme, with theme-specific primary color overrides) or one generic file using only neutral + globals variables? (Recommendation: start with one generic file and verify it covers all four themes visually.)
- Do the `--ds-c-*-500` OKLCH primitive brand color variables need to be added to the Style Dictionary JSON now (enabling `{ds.c.blue.500}` references in gradient tokens), or is inlining the OKLCH values in `gradients/v2-brand.json` acceptable for now?

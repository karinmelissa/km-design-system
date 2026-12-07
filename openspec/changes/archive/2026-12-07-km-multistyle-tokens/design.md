## Context

ds-tokens 1.3.0 builds one CSS (and SCSS) per brand theme with Style Dictionary 5 (`build.js` + `writeTokens.js`). Each theme is an 11-step OKLCH scale of one hue (`--ds-primary-color-*`); everything else is shared. `roles.js` is the only place roles are defined: it writes `tokens/globals/semantic/dark-mode.css` (appended to each theme, four blocks: light `:root`, `[data-mode="dark"]`, the `prefers-color-scheme` media query, `[data-mode="light"]`) and the standalone `v2/semantic.css` (`data-brand`). Feedback hover/active are runtime `color-mix()`.

The 7 components read only `--ds-color-*` roles for colour (enforced by `check:components`), but still read `--ds-globals-border-radius-*`, `-stroke-*`, `-font-*` and `-spacing-*` directly. Storybook swaps the href of one `<link>` per theme; story tests run 8 projects (`storybook:theme1-light` … `theme4-dark`).

KM defines 35 colour roles with a final hex per theme (8 themes), no primitive scales, and a shape layer per style. Its contrast is already verified in the KM artifact.

## Goals / Non-Goals

**Goals:**

- Emit the 4 KM styles × 2 modes from JSON, with `roles.js` still the single source of role names.
- Add the shape and type layers so the components change (next) only re-points tokens.
- Keep every role pair at WCAG AA in the 8 combinations, enforced in CI.
- Switch style and mode by attribute, instantly, on any element.

**Non-Goals:**

- Changing component source (components 4.0, next change).
- ds-icon line icons, the 21 new KM components, site pieces (Navbar, ThemeSwitcher…).
- Visual regression tests.

## Decisions

### D1. KM styles replace theme1–4 (analysis decision 1)

The four hue themes are removed, not kept beside KM. Export paths `./theme{1-4}Css` and `./theme{1-4}Scss` stay one release as aliases. _Alternative:_ keep both sets — rejected: two role sources and 16 story projects for no consumer need.

### D2. `data-style` + `data-mode` (analysis decision 2, option C)

Each style compiles to one `[data-style="<style>"]` block that declares every token (Terminal also on `:root`, and first in `km.css` so a later style block overrides it). The mode is **not** a selector: every colour role holds `light-dark(<light>, <dark>)`, and `data-mode` only sets `color-scheme`:

```css
:root { color-scheme: light dark; }          /* no attribute: the OS preference */
[data-mode="light"] { color-scheme: light; }
[data-mode="dark"] { color-scheme: dark; }
[data-style="groovy"] { --ds-color-surface: light-dark(#F4EBDD, #1B1A24); … }
```

A custom property keeps `light-dark()` unresolved until an element uses it, and that element resolves it against its own `color-scheme`. So the nearest `data-mode` and the nearest `data-style` always win, in any nesting order and inside shadow roots. _Rejected during implementation:_ mode selectors (`[data-style="x"] [data-mode="dark"]`, `[data-mode="dark"] [data-style="x"]`): with two styles and two modes nested, two selectors of equal specificity match the same element and file order decides, so a light island inside a nested style could pick another style's values. Support: `light-dark()` is in every evergreen browser since May 2024 (Chrome 123, Firefox 120, Safari 17.5). The "Tokens/KM styles" story checks the nesting cases in Chrome in all 8 projects. _Alternatives:_ one stylesheet per style swapped by href (today; flashes, one style per page) and KM's `data-theme="groovy-dark"` (system mode needs JS) — rejected.

### D3. Primitives per style, roles reference them

`tokens/themes/<style>/primitives.json` holds KM's named colours with exact hex (`ds.c.terminal.teak = #B5652B`). `light.json` / `dark.json` map each role to a primitive or a single-use literal (feedback backgrounds, disabled). `roles.js` keeps the role tables (names, groups, comments) and reads values from those files instead of scale steps. _Alternative:_ fit KM accents into an 11-step OKLCH scale — rejected: it changes the hex values and the verified contrast.

Role mapping (KM → repo): surface/-raised/-sunk → `--ds-color-surface`/`-surface-raised`/`-surface-sunken`; ink/-muted/-disabled → `--ds-color-text-primary`/`-secondary`/`-disabled`; line → `--ds-color-border`; control-border → `--ds-color-border-control`; focus → `--ds-color-focus-ring`; action-bg/-fg → `--ds-color-action`/`--ds-color-on-action`; `{state}-fg`/`-bg` → `--ds-color-{state}`/`-subtle`. Roles KM lacks are derived: `surface-inverse` = ink, `text-inverse` = surface, `border-strong` = control-border, `action-subtle` = surface-band, `on-{state}` = surface. New: the 16 roles listed in the proposal.

### D4. Build-computed state roles (analysis decision 3)

Refined during implementation: one direction for hover and active (toward the text only if both keep 4.5:1), and mixing toward a near-neutral ink (OKLCH chroma < 0.06) keeps the base hue. Without the latter, KM's ochre drifted to pink (`#CF894C`), the andalusian-dark concern of the analysis; with it the albero hover is `#C9A050`.

A step after role resolution computes, per style and mode, `-hover` (12 %) and `-active` (20 %) for action, cta-1…3 and the four feedback roles: mix in OKLCH toward the role's text colour (`on-…`); if the text contrast would fall below 4.5:1, mix away from it. Output is hex so `check:contrast` reads it. A value present in the style JSON is kept as is. Secondary/tertiary hovers use `surface-band` (component concern, next change).

### D5. Style Dictionary for the globals, roles.js for the styles

Style Dictionary builds the globals (scales, spacing, type) once. The per-style blocks are rendered by `roles.js` from the style JSON: role values are final hex, the state roles need contrast-aware computation, and each colour pairs a light and a dark value in one declaration, none of which Style Dictionary's formats express. `build.js` writes `build/css/<style>/<style>.css`, `build/css/km/km.css` and `build/scss/<style>/<style>.scss`; `writeTokens.js` copies the CSS to `public/themes/css/`. `dark-mode.css`, `tokens/brandsColors/` and `v2/` are deleted.

### D6. Shape layer per style

`shape.json` per style; values are literals or references to new global steps (radius `75` = 0.375rem, `full` = 999px; stroke `1-5`). Terminal values are the `:root` defaults. Shape does not vary by mode, so it is emitted only in the light block of each style (inherited by the dark block).

### D7. Type: exact KM sizes (analysis decision 4)

Add sizes 13, 17, 26, 44, 84, 104 px (rem) to `globals/font/size.json`, weight 500, family `mono`; `secondary` points at primary and is marked deprecated in its comment. `--ds-type-*` named styles reference the scale. Display weight and tracking come from the shape layer so Groovy's 700 applies.

### D8. Stripe instead of gradients (analysis decision 9)

`--ds-stripe-signature: linear-gradient(90deg, var(--ds-color-accent-1) 0 33.333%, var(--ds-color-accent-2) 33.333% 66.667%, var(--ds-color-accent-3) 66.667% 100%)`. `var()` is substituted where the property is declared, so the token is emitted in every style block; the accents it substitutes are `light-dark()` values, resolved by the element that paints, so no mode block is needed. `globals/gradients/` and `globals/elevation/` are deleted.

### D9. SCSS outputs

SCSS variables cannot switch at runtime: each style's SCSS holds its light values and the globals. Kept for parity with today's exports; documented as static.

### D10. Story-test projects follow the styles

`vitest.config.ts` projects become `storybook:{terminal,groovy,tech,andalusian}-{light,dark}`; PRs keep running only the default pair (`terminal-light`, `terminal-dark`), main runs the 8.

## Risks / Trade-offs

- [Visual change in every component at once, no visual tests] → review each component story in the 8 combinations before merging; the component change follows right after.
- [Apps outside the repo use removed tokens] → search `--ds-gradient-`, `--ds-globals-gradient-`, `--ds-globals-elevation-`, `--ds-primary-color-`, `--ds-brand-` in consumer apps before publishing; changeset lists replacements.
- [Selector specificity: nested `data-style`/`data-mode` combinations] → selectors generated, not hand-written; `build.test.mjs` asserts a nested dark inside a light Groovy, and a nested Groovy inside Terminal, resolve correctly in a DOM test.
- [Computed hover drifts in hue (andalusian-dark albero → #D9975C)] → hand-set value in `andalusian/dark.json` if design rejects it.
- [Groovy `radius-control` 999px turns textareas into pills] → only affects components; decided in the components change (open question 12).
- [Google Fonts load late] → consumers load fonts; fallbacks in the families; Storybook preloads them.
- [8 story projects slower] → unchanged from today (already 8).

## Migration Plan

1. Merge after 3.0 is published (PR #40) so no KM changeset joins that release.
2. Release ds-tokens 2.0.0 with a changeset holding the export alias table and the removed-token list with replacements.
3. Rollback: consumers pin ds-tokens 1.x; components need no change since they only read roles and globals that keep their names.
4. The alias exports are removed in ds-tokens 3.0.0.

## Decisions closed on 2026-12-05 (owner)

- **7.** `v2/*.css` (`data-brand`) and the `./v2*` exports are removed in 2.0.0.
- **8.** ds-tokens 2.0.0 and the components 4.0 ship in the same release; ds-tokens 2.0.0 is not released on its own (this change's changeset waits for the components change).
- **10.** Feedback keeps the existing `--ds-color-{state}` / `-subtle` names.
- **11.** `./theme1Css` … `./theme4Css` and `./theme1Scss` … `./theme4Scss` all alias Terminal.
- **12.** (components change) Groovy single-line inputs take `--ds-radius-control` (pill); textarea takes `--ds-radius-container` (20px).
- **5.** (components change) ds-button `state` stays in 4.0, deprecated and mapped to the feedback roles; removed in 5.0.
- Pressed at 20 % is accepted. ds-icon and ds-core go to 1.0.0 in the same release.
- No app outside the repo reads `--ds-primary-color-*`, the gradients or the elevation tokens: no transition period beyond the export aliases.

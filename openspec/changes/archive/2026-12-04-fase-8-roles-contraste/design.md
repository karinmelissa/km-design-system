## Context

Measured on the generated theme CSS (2026-12-04), WCAG ratio against white / against the dark surface `#1B1916`:

| Token | theme1 | theme2 | theme3 | theme4 |
|---|---|---|---|---|
| primary-400 (primary button today) | 2.54 | 2.37 | 2.37 | 2.72 |
| primary-600 (`--ds-color-action` today) | 5.34 | 4.68 | **4.13** | 5.78 |
| primary-700 | 7.48 | 6.69 | 6.31 | 8.09 |
| primary-300 on dark (dark action) | 9.66 | 10.18 | 9.42 | 9.24 |

Neutrals on white: 70 = **4.26** (`--ds-color-text-secondary` today; the labels' 4.25), 80 = 6.84. Feedback on white: success-40 4.57, -50 9.15; error-40 5.83; warning-40 3.58, -50 6.78; info-40 4.37, -50 8.24. On the dark surface every 30 step is ≥ 5.69.

The roles are written once in `packages/ds-tokens/tokens/globals/semantic/dark-mode.css` (appended to each theme by `writeTokens.js`) and mirrored in `v2/semantic.css`. Each file repeats the role block four times: `:root`, `[data-mode="dark"]`, the `prefers-color-scheme` media query and `[data-mode="light"]`.

## Goals / Non-Goals

**Goals:** every component colour from a role; AA in the roles for all 4 themes × 2 modes; axe `color-contrast` on in CI; one icon atom replacing the duplicated SVG.

**Non-Goals:** KM styles (next phase, swaps primitives under these roles); visual regression (owner decision); typography and spacing tokens; renaming component tokens (`--ds-chips-*`, `--ds-select-*` keep their names, a later major can align them).

## Decisions

1. **Fix contrast in the roles, not in components.** Light: `action` 700 / hover 800 / active 900, `focus-ring` 600 (≥ 3:1 in all themes), `text-secondary` neutrals-80. Dark values already pass. *Alternative:* per-component overrides; rejected, KM would inherit nothing.
2. **Feedback roles** per family: `--ds-color-{f}` is the strong colour for text, borders and fills (light: success-50, error-40, warning-50, info-50; dark: the 30 step), `-subtle` the tinted background (light: 10 step; dark: 16 % of the 30 step over the surface), `--ds-color-on-{f}` text on a fill (white / `#110F0D`). `-hover`/`-active` mix the strong colour 85 % / 70 % with `--ds-color-text-primary`: darker in light, lighter in dark, so contrast with the on-colour grows in both. This is the KM rule already decided for state tokens.
3. **Every role is declared in every mode block**, including the derived ones: a custom property that references another is resolved where it is declared, so a derived role declared only on `:root` would keep its light value inside a `[data-mode="dark"]` subtree.
4. **`--ds-color-border-control`** (neutrals-70 in both modes, ≥ 4.1:1) for input, select and checkbox boundaries (WCAG 1.4.11 needs 3:1); `--ds-color-border` stays for decorative dividers.
5. **Component mapping** (component token → role): surfaces → `surface` / `surface-raised` (modal, listbox); disabled fills → `surface-sunken`; labels and values → `text-primary`; helper, placeholder and icons → `text-secondary`; disabled text → `text-disabled` (exempt from 1.4.3); fills, checked boxes, links → `action` (+ `on-action`); tinted chip → `action-subtle`; focus → `focus-ring`; button `state` and field `error`/`success` → feedback roles; modal backdrop → `scrim`. Each `var()` keeps a literal fallback (theme1 light value).
6. **ds-chip states:** default tinted (`action-subtle` / `action` text), hover a stronger tint (22 % `action` over surface), selected and pressed filled (`action` / `action-active` with `on-action`), selected + hover `action-hover`. Today's hover is a 400 fill with 100 text (≈ 2.3:1).
7. **ds-icon** is an atom with a built-in set (`close`, `eye`, `eye-off`, `chevron-down`, `success`, `error`, `warning`, `info`), each `{ viewBox, d }` from the paths already in the components. `size` (number, px, default 24) sets width/height; colour is `currentColor`; without `label` the SVG is `aria-hidden`, with it `role="img"` + `aria-label`. Atoms may depend on ds-icon; nothing else crosses atoms. The checkbox check/minus glyphs stay in ds-checkbox: they are stroked drawings of the control, already `currentColor`.
8. **Story-test matrix:** 8 Vitest projects generated in `vitest.config.ts`, each defining `STORYBOOK_THEME`/`STORYBOOK_MODE`, read by `initialGlobals` in `preview.js`. A project-level `beforeEach` waits for the theme `<link>` to load (rejects on error), and the mode decorator paints `body` with `--ds-color-surface` / `--ds-color-text-primary` so axe measures what a user sees. `test:stories` runs `--project 'storybook*'`.
9. **Disabled fields keep readable helper text.** axe already skips the label of a disabled control (it labels it), but not the helper text referenced by `aria-describedby`. The helper often says why the field is off, so ds-input and ds-select keep it at `text-secondary` when disabled instead of hiding it from axe; the label and value stay `text-disabled` (exempt under WCAG 1.4.3).
10. **Story-test projects run in sequence** (`sequence.groupOrder`): 8 Chrome pools at once never finished on a laptop; in sequence the 8 take ~4 min.
11. **Contract:** `check-components.mjs` fails on a primitive (`--ds-primary-color-`, `--ds-globals-color-`, `--ds-brand-`, `--ds-c-`) or on a literal colour that is not the fallback of a role (`var(--ds-color-x, #hex)` is the only allowed form).

## Risks / Trade-offs

- [Visible colour change in every component] → minor changesets that say so; the README of each package documents its tokens; theme overrides by consumers keep working because token names are unchanged.
- [Story tests 8× longer] → ~4 min in sequence for 65 stories × 8 (224 s locally); a failing combination names its project (`storybook:theme3-dark`), and one project can be run alone.
- [Shadow DOM inside shadow DOM for icons] → `currentColor` and custom properties inherit across shadow roots; specs check the rendered SVG through two shadow roots.
- [Placeholder text at `text-secondary`] → darker than before (6.84:1), by design: WCAG 1.4.3 covers placeholders.

## Migration Plan

Stacked on #27 (phase 7). Released with 2.0.0: the component bumps are minor, so the combined release stays 2.0.0. Consumers that pinned component tokens to primitives keep their overrides.

## Open Questions

(none: scope, ds-icon and no visual regression decided by the owner on 2026-12-04)

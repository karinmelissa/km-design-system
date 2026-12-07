## Why

KM 1.0 (ds-tokens 2.0.0, components 4.0.0) gave the eight existing packages the KM look, but KM defines 16 generic components the uikit still lacks. Phase 4 of the migration plan («Plan de migración: uikit-atomico al DS KM») adds them in three waves; wave 1 is the six atoms that complete the form set and that later molecules compose: Radio and Switch close the form controls and reuse `ds-core`; Badge, Loader, Tooltip and Avatar are building blocks for Card, Table, EmptyState and icon-only buttons (waves 2 and 3). The gate before wave 1 (generator with Prettier, contract against inline SVG, `|| "…"` fallbacks and views inside `c()`) lands in PR #46, so the six start clean.

Sources: the KM design system artifact (READMEs and previews of Radio, Switch, Badge, Loader, Tooltip, Avatar), the migration plan (phase 4 table, order criteria) and the ARIA Authoring Practices patterns named below.

## What Changes

Six new packages, each created with `pnpm run new:component` and meeting AGENTS.md's definition of done. They read only roles, shape, text styles and `--ds-space-*`; texts they render or announce on their own are Spanish-default string props.

- **`ds-radio`** (atom, new): two elements in one package. `<ds-radio-group>` is the form-associated field (`name`, `value`, `required`, `disabled`, `label` rendered as the group's legend in `label` style, `helperText`, `state`, `requiredMessage`); it owns the value, roving focus and the APG radiogroup keyboard (arrows move and select, Tab enters the checked radio). `<ds-radio>` is the option (`value`, `label`, `checked`, `disabled`): a 20 px circle with `--ds-border-width` in `border-control` and a 10 px `action` dot, 44 px touch row. Event `ds-change` with `{ value, name }` on the group.
- **`ds-switch`** (atom, new): `role="switch"` with `aria-checked`, form-associated like ds-checkbox (submits `name=value` while on, form reset, fieldset disabled). Sizes `md` (44 × 24 track, 16 px thumb, default) and `sm` (36 × 20, 12 px). Off: `surface-raised` track, `border-control` border and thumb; on: `action` track, `on-action` thumb; `--ds-radius-control` (square in Terminal, pill in Groovy); 160 ms thumb transition with `--ds-motion-fast`, none under reduced motion. Slots `start` and `end` for flanking icons (KM's sun/moon theme toggle). Event `ds-change` with `{ checked, value, name }`.
- **`ds-badge`** (atom, new): short mono uppercase label (`--ds-type-label`), 4 × 10 px padding, `--ds-radius-badge`. Variants `neutral` (default: `border` line, `text-primary`), `cta-1`…`cta-3` (CTA fill with its `on-cta-N`) and `info`, `success`, `warning`, `error` (`-subtle` fill with the state colour as text, decision 10). Not interactive, no icons.
- **`ds-loader`** (atom, new): `variant` `bar` (default: the three `accent-1…3` segments lighting in sequence, 1.2 s cycle), `composition` (KM's square, sun, quarter circle and block pulsing clockwise, drawn in CSS), `console` (`$` + label + a character spinner and blinking cursor in `code-string`) and `progress` (determinate: `value`/`max`, `border` track, `action` fill, percentage in mono). `role="status"` with `label` (default «Cargando») for the indeterminate variants, `role="progressbar"` with `aria-valuenow`/`aria-valuemax` for `progress`. `delay` (default 300 ms) before it shows; under `prefers-reduced-motion` every animation stops and a static state shows.
- **`ds-tooltip`** (atom, new): wraps its trigger (default slot) and shows `text` on hover and focus after 300 ms. Background `surface-inverse`, text `text-inverse` (KM's ink on surface), mono 12 px, 6 × 10 px padding, `--ds-radius-badge`, a 6 px square arrow; `placement` `top` (default), `bottom`, `start`, `end`. WCAG 1.4.13: Esc dismisses it, it stays while the pointer is over it, and it hides on blur or leave. It describes the trigger to assistive technology (see design: the shadow boundary rules out a plain `aria-describedby`). No actions or links inside.
- **`ds-avatar`** (atom, new): a circle (`--ds-radius-round`) of `size` `sm` 32, `md` 48 (default), `lg` 72 px. `src` shows the photo (cover crop, no border); without it, or when it fails to load, the initials of `name` in mono 600 at 40 % of the diameter on `surface-sunken`. Optional `status` `available` (`code-ok`) or `away` (`text-secondary`): a 10 px square at the bottom right with a 2 px `surface` border and `--ds-radius-check`. `role="img"` named by `name` plus the status label (`availableLabel` «disponible», `awayLabel` «ausente»).
- Storybook: stories for every state of the six, with `play` functions for keyboard and pointer interaction and axe in the 4 styles × 2 modes; the ThemeSwitcher recipe (decision 6) becomes a story built from `ds-switch` with `sun`/`moon`.

Out of scope: indeterminate and determinate circular loaders beyond KM's four variants; tooltip auto-flip on viewport edges; avatar groups; removable or clickable badges (that is ds-chip).

## Capabilities

### New Capabilities

- `radio-group`: `<ds-radio-group>` and `<ds-radio>`: form value, radiogroup keyboard, validation, KM look.
- `switch`: `<ds-switch>`: on/off form field with `role="switch"`, sizes, icon slots.
- `badge`: `<ds-badge>`: neutral, CTA and state variants.
- `loader`: `<ds-loader>`: four variants, status/progressbar semantics, delay, reduced motion.
- `tooltip`: `<ds-tooltip>`: hover/focus disclosure, dismissible and hoverable, accessible description across the shadow boundary.
- `avatar`: `<ds-avatar>`: photo or initials, sizes, status with an accessible label.

### Modified Capabilities

None. The contract, token and story rules already cover the new packages.

## Impact

- New packages: `@karinmelissa/ds-radio`, `ds-switch`, `ds-badge`, `ds-loader`, `ds-tooltip`, `ds-avatar` (new public API; first version per design), each with `./jsx` types and a changeset. Root `package.json` gains them as `workspace:*` devDependencies. No existing component package changes; ds-icon already has `sun` and `moon`. `scripts/check-contrast.mjs` gains three role pairs.
- Accessibility: new roles `radiogroup`/`radio`, `switch`, `status`, `progressbar`, `tooltip`, `img`; arrow-key navigation in the radio group; Esc for the tooltip; 44 px targets for radio and switch; the badge pairs (`on-cta-N` on `cta-N`, `{state}` on `{state}-subtle`) are already checked by `check:contrast`; it gains `text-inverse` on `surface-inverse` (tooltip), `text-primary` on `surface-sunken` (avatar initials) and `action` on `surface-raised` at 3:1 (radio dot).
- `llms.txt` and the README API sections grow by six entries; Storybook gains six component pages.

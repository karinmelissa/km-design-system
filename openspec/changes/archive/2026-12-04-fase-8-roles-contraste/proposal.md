## Why

No component reads the v2 semantic roles: they reference primitive steps (`--ds-primary-color-400`, `--ds-globals-color-neutrals-70`…) and 12 hex colours, so dark mode only half works and the coming KM styles (which replace theme1–4) would have to be wired component by component. Contrast is below WCAG AA in the roles themselves (`--ds-color-action` 4.13:1 in theme3, `--ds-color-text-secondary` 4.26:1) and in the components (primary button 2.37–2.72:1), and axe's `color-contrast` rule is switched off in the story tests to hide it.

## What Changes

- ds-tokens: role values that fail AA change (light `--ds-color-action` 600→700, hover 800, active 900; `--ds-color-text-secondary` neutrals-70→80; `--ds-color-focus-ring` 400→600). New roles: `--ds-color-border-control`, feedback roles (`--ds-color-{success|error|warning|info}`, `-hover`, `-active`, `-subtle`, `--ds-color-on-{…}`) and `--ds-color-scrim`, in every theme and in both modes. The standalone `v2/semantic.css` gets the same.
- The 7 components point every colour token at a role (literal fallback), with no primitive palette step and no hex colour left. Component token **names** do not change; their default **values** do (visual change, not an API change).
- New atom `@karinmelissa/ds-icon` (`<ds-icon name size label>`): the icons repeated as inline SVG (close, eye, eye-off, chevron-down, success, error, warning, info), drawn with `currentColor`. ds-chip, ds-input, ds-select, ds-alert and ds-modal render it instead of their own SVG.
- Story tests run axe with `color-contrast` on, in 8 projects: theme1–4 × light/dark. The preview waits for the theme stylesheet before a story renders, and paints the canvas with the surface role.
- `check-components.mjs` fails on a primitive palette step or a hex colour in a component's source.
- Visual regression is out of scope (owner decision, 2026-12-04).

## Capabilities

### New Capabilities
- `color-roles-contrast`: the role set (including feedback, control border and scrim), its AA contrast guarantees per theme and mode, and the story-test matrix that enforces them.
- `ds-icon`: the icon atom, its icon set, sizing, colour and accessible name.

### Modified Capabilities
- `component-color-token-migration`: component tokens and the action role now resolve to roles instead of primitive steps (the 2026-12-03 requirements pinned primitive steps).

## Impact

- Packages: ds-tokens (minor: role values and new roles), ds-icon (new), ds-button, ds-checkbox, ds-chip, ds-input, ds-select, ds-alert, ds-modal (minor: visual change; ds-chip, ds-input, ds-select, ds-alert, ds-modal gain a dependency on ds-icon). Props, attributes, events, slots and CSS custom property names do not change.
- Atoms may depend on `ds-icon` (the one exception to "atoms depend on no other DS component"); AGENTS.md and the architecture doc say so.
- Accessibility: AA contrast for text (4.5:1) and control boundaries/focus ring (3:1) in all 4 themes and both modes; axe `color-contrast` enforced in CI. Icons are `aria-hidden` unless given a `label`.
- CI: story tests take about 8× longer (8 projects).

## ADDED Requirements

### Requirement: Loader API

`<ds-loader>` SHALL have these props: `variant` (`"bar" | "composition" | "console" | "progress"`, `"bar"`, reflected), `label` (String, `"Cargando"`), `value` (Number, `0`), `max` (Number, `100`), `delay` (Number, ms, `300`). No slots, no events. Public CSS custom properties are documented with `@cssprop`.

#### Scenario: Default props

- **WHEN** `<ds-loader>` renders
- **THEN** `variant` is `"bar"`, `label` is `"Cargando"` and nothing is visible until 300 ms have passed

#### Scenario: No delay

- **WHEN** `<ds-loader delay="0">` renders
- **THEN** the indicator is visible on the first render

### Requirement: Loader semantics

The indeterminate variants (`bar`, `composition`, `console`) SHALL expose `role="status"` with `label` as their text (visually hidden for `bar` and `composition`, shown after `$` in `console`). `progress` SHALL expose `role="progressbar"` with `aria-valuenow` = `value`, `aria-valuemin="0"`, `aria-valuemax` = `max` and `label` as its accessible name, and show the percentage in the `code` text style.

#### Scenario: Progress values

- **WHEN** `<ds-loader variant="progress" value="62" delay="0">` renders
- **THEN** the progressbar has `aria-valuenow="62"` and `aria-valuemax="100"`, and the text `62%` shows

### Requirement: Loader KM look and motion

`bar`: three segments in `--ds-color-accent-1`, `-2`, `-3` going from 25 % to 100 % opacity in a 1.2 s cycle with a 0.2 s offset. `composition`: a square (`accent-1`), circle (`accent-2`), quarter circle (`accent-3`) and block (`--ds-color-block`) scaling 0.6 → 1 clockwise over 1.6 s, drawn with CSS (no SVG). `console`: `$ <label>` in `--ds-type-code-*`, a `| / — \` spinner and a blinking cursor in `--ds-color-code-string`. `progress`: a track with a `--ds-border-width` border in `--ds-color-border` and an `--ds-color-action` fill. Radii follow `--ds-radius-badge`. Under `prefers-reduced-motion: reduce` every animation SHALL stop and a static state show (bar segments fully opaque).

#### Scenario: Reduced motion

- **WHEN** the user prefers reduced motion
- **THEN** no element inside the loader has a running animation and the label is still announced

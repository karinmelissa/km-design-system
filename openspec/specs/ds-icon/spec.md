# ds-icon Specification

## Purpose

TBD - created by archiving change fase-8-roles-contraste. Update Purpose after archive.

## Requirements

### Requirement: Icon element

`@karinmelissa/ds-icon` SHALL register `<ds-icon>` with props `name` (an icon of the set: KM's 35 line icons plus `success` and `eye-off`, which include the 3.x names `close`, `eye`, `eye-off`, `chevron-down`, `success`, `error`, `warning`, `info`), `size` (pixels, default 24) and `label` (default empty). It SHALL render one SVG of `size` × `size` on a 24 × 24 grid, stroked with `currentColor` and not filled, and nothing for an unknown name. The stroke width, cap and join SHALL come from `--ds-icon-stroke`, `--ds-icon-cap` and `--ds-icon-join` (fallbacks 1.5, square, miter) and SHALL not scale with `size`.

#### Scenario: Colour from the context

- **WHEN** `<ds-icon name="close">` is placed in an element with `color: red`
- **THEN** the SVG paths are stroked red

#### Scenario: Unknown name

- **WHEN** `name="nope"`
- **THEN** no SVG is rendered and no error is thrown

#### Scenario: Stroke from the style

- **WHEN** `<ds-icon name="check">` renders inside `data-style="groovy"`
- **THEN** its path has a 2px stroke with round caps and round joins

#### Scenario: State shapes

- **WHEN** the icons `info`, `success`, `warning` and `error` render
- **THEN** they are a circle with "i", a circle with a check, a triangle with "!" and a square with "×"

### Requirement: Accessible name

Without `label` the SVG SHALL be `aria-hidden="true"`; with `label` it SHALL have `role="img"` and `aria-label` equal to the label.

#### Scenario: Decorative icon

- **WHEN** `<ds-icon name="info">` renders
- **THEN** the icon is not exposed to assistive technology

#### Scenario: Meaningful icon

- **WHEN** `<ds-icon name="warning" label="Warning">` renders
- **THEN** the accessibility tree exposes an image named "Warning"

### Requirement: Components use ds-icon

ds-checkbox (check and minus), ds-chip (selected check), ds-input (show/hide password), ds-select (chevron), ds-alert (status and close) and ds-modal (close) SHALL render `<ds-icon>` instead of inline SVG.

#### Scenario: Alert status icon

- **WHEN** `<ds-alert type="warning">` renders
- **THEN** its shadow root contains `<ds-icon name="warning">` coloured by `--ds-color-warning`

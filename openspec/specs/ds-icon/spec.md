# ds-icon Specification

## Purpose

TBD - created by archiving change fase-8-roles-contraste. Update Purpose after archive.

## Requirements

### Requirement: Icon element

`@karinmelissa/ds-icon` SHALL register `<ds-icon>` with props `name` (one of `close`, `eye`, `eye-off`, `chevron-down`, `success`, `error`, `warning`, `info`), `size` (pixels, default 24) and `label` (default empty). It SHALL render one SVG of `size` × `size` filled with `currentColor`, and nothing for an unknown name.

#### Scenario: Colour from the context

- **WHEN** `<ds-icon name="close">` is placed in an element with `color: red`
- **THEN** the SVG paths are painted red

#### Scenario: Unknown name

- **WHEN** `name="nope"`
- **THEN** no SVG is rendered and no error is thrown

### Requirement: Accessible name

Without `label` the SVG SHALL be `aria-hidden="true"`; with `label` it SHALL have `role="img"` and `aria-label` equal to the label.

#### Scenario: Decorative icon

- **WHEN** `<ds-icon name="info">` renders
- **THEN** the icon is not exposed to assistive technology

#### Scenario: Meaningful icon

- **WHEN** `<ds-icon name="warning" label="Warning">` renders
- **THEN** the accessibility tree exposes an image named "Warning"

### Requirement: Components use ds-icon

ds-chip (remove), ds-input (show/hide password), ds-select (chevron), ds-alert (status and close) and ds-modal (close) SHALL render `<ds-icon>` instead of inline SVG.

#### Scenario: Alert status icon

- **WHEN** `<ds-alert type="warning">` renders
- **THEN** its shadow root contains `<ds-icon name="warning">` coloured by `--ds-color-warning`

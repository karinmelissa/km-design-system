# km-component-shape Specification

## Purpose

How components read the KM shape, text-style and spacing tokens instead of `--ds-globals-*`.

## Requirements

### Requirement: Components read the KM layers only

Every component SHALL take colours from the roles (`--ds-color-*`), corners, borders and motion from the shape tokens (`--ds-radius-*`, `--ds-border-width`, `--ds-motion-*`), type from the text styles (`--ds-type-*`) and spacing from `--ds-space-*`, each with the Terminal light value as fallback. No component SHALL read a `--ds-globals-*` custom property.

#### Scenario: Style changes the shape

- **WHEN** a `<ds-button>` renders inside `data-style="groovy"` and another inside `data-style="terminal"`
- **THEN** the first has a 999px border radius and the second a 0 radius

#### Scenario: Contract

- **WHEN** a component's styles read `var(--ds-globals-font-size-16)`
- **THEN** `pnpm run check:components` fails naming the file and the token

### Requirement: Touch targets

Buttons, the chip, the checkbox (box and label), the alert close button and the modal close button SHALL have an interactive area at least 44 px high (44 × 44 for icon-only controls).

#### Scenario: Small button

- **WHEN** `<ds-button size="sm">` renders
- **THEN** its inner button is at least 44 px high

### Requirement: Focus outline

Focusable parts SHALL show a 2 px outline in `--ds-color-focus-ring` with a 2 px offset on `:focus-visible`, without changing their size.

#### Scenario: Keyboard focus on a chip

- **WHEN** a chip receives keyboard focus
- **THEN** its button shows a 2 px outline offset by 2 px in the focus-ring role

### Requirement: Reduced motion

Component transitions SHALL use `--ds-motion-fast` or `--ds-motion-base` with `--ds-motion-easing`, and SHALL be disabled under `prefers-reduced-motion: reduce`.

#### Scenario: Modal entrance

- **WHEN** the OS asks for reduced motion and a modal opens
- **THEN** the dialog appears without the entrance animation

### Requirement: KM anatomy of the form fields

ds-input and ds-select SHALL render the label above a box on `surface-raised` with a `--ds-border-width` border in `border-control`, `--ds-radius-control` corners and a 44 px minimum height, and the helper text below in the `caption` text style. The error state SHALL colour the border and the helper text with `--ds-color-error`; disabled SHALL use `surface-disabled` and `text-disabled`.

#### Scenario: Label names the field

- **WHEN** `<ds-input label="Email">` renders
- **THEN** the label element sits above the box and the inner input's accessible name is "Email"

### Requirement: KM look of the remaining components

- ds-checkbox SHALL draw a 20 px box with `--ds-radius-check`, filled with `action` and a `check` (or `minus` when indeterminate) icon in `on-action` when checked.
- ds-chip SHALL use the `label` text style, `surface-raised` with a `border-control` border, and when selected fill with `action`, text in `on-action` and a leading `check` icon.
- ds-alert SHALL use `{type}-subtle` as background and `{type}` for its border, title, text and 20 px state icon, with `--ds-radius-container` corners.
- ds-modal SHALL show a 6 px `--ds-stripe-signature` bar at the top of a panel at most 520 px wide on `surface-raised` with a `border` line and `--ds-radius-container` corners, with its title in `heading-3`.

#### Scenario: Selected chip

- **WHEN** `<ds-chip selected>` renders
- **THEN** its shadow root shows `<ds-icon name="check">` before the label and no close icon

#### Scenario: Modal stripe

- **WHEN** a modal is open
- **THEN** a 6 px high element with the `--ds-stripe-signature` background sits at the top of the dialog

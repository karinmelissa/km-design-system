## ADDED Requirements

### Requirement: Radio group API

The `@karinmelissa/ds-radio` package SHALL register `<ds-radio-group>` and `<ds-radio>`.

`<ds-radio-group>` props: `name` (String, `""`), `value` (String, `""`, reflected), `label` (String, `""`, shown as the group legend in the `label` text style), `helperText` (String, `""`), `state` (`"default" | "error"`, `"default"`, reflected), `required` (Boolean, `false`, reflected), `disabled` (Boolean, `false`, reflected), `requiredMessage` (String, `"Selecciona una opción."`). Default slot: the `ds-radio` options. Event: `ds-change` with detail `{ value: string; name: string }`, bubbling and composed.

`<ds-radio>` props: `value` (String, `""`), `label` (String, `""`), `checked` (Boolean, `false`, reflected), `disabled` (Boolean, `false`, reflected). Public CSS custom properties are documented with `@cssprop`.

#### Scenario: Default props

- **WHEN** `<ds-radio-group>` with three `<ds-radio>` renders without attributes
- **THEN** `value` is `""`, no radio is checked and the group has `role="radiogroup"`

#### Scenario: Value reflects the checked radio

- **WHEN** the group's `value` is set to `"b"`
- **THEN** the radio with `value="b"` has `checked` and `aria-checked="true"`, and the others `aria-checked="false"`

### Requirement: Radio group keyboard

The group SHALL follow the APG radio group pattern: only one radio is in the tab order (the checked one, or the first enabled one when none is checked); ArrowDown and ArrowRight move focus to the next enabled radio and check it, ArrowUp and ArrowLeft to the previous one, wrapping at the ends; Space checks the focused radio. Disabled radios are skipped.

#### Scenario: Arrow selects the next option

- **WHEN** focus is on the checked radio `a` and the user presses ArrowDown
- **THEN** radio `b` is focused and checked, and `ds-change` fires with `{ value: "b" }`

#### Scenario: Disabled option is skipped

- **WHEN** radio `b` is disabled and the user presses ArrowDown on `a`
- **THEN** focus and selection move to `c`

#### Scenario: One tab stop

- **WHEN** the user tabs into a group whose value is `c`
- **THEN** focus lands on radio `c`, and the next Tab leaves the group

### Requirement: Radio group form participation

`<ds-radio-group>` SHALL be form-associated: it submits `name=value` when a radio is checked, restores its initial value on form reset, is disabled by an ancestor `<fieldset disabled>`, and with `required` and no value reports `valueMissing` with `requiredMessage`.

#### Scenario: Submit

- **WHEN** a form containing `<ds-radio-group name="plan" value="pro">` is submitted
- **THEN** the form data contains `plan=pro`

#### Scenario: Required without a value

- **WHEN** `required` is set and no radio is checked
- **THEN** `checkValidity()` returns `false` and `validationMessage` is the `requiredMessage`

### Requirement: Radio KM look

Each radio SHALL be a 20 px circle (`--ds-radius-round`) with a `--ds-border-width` border in `--ds-color-border-control` on `--ds-color-surface-raised`, and when checked a 10 px dot in `--ds-color-action`; the option row SHALL be at least 44 px high with the label in the `body` text style; focus SHALL show a 2 px `--ds-color-focus-ring` outline offset by 2 px; disabled uses `--ds-color-text-disabled`; `state="error"` colours the border and helper text with `--ds-color-error`.

#### Scenario: Touch target

- **WHEN** a radio option renders
- **THEN** its clickable row is at least 44 px high and clicking the label checks the radio

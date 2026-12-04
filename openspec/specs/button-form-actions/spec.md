# button-form-actions Specification

## Purpose

TBD - created by archiving change fase-10-arreglos-2x. Update Purpose after archive.

## Requirements

### Requirement: Button type

ds-button SHALL have a `type` prop (`"button" | "submit" | "reset"`, default `"button"`, reflected) and SHALL be a form-associated custom element. With the default `"button"` it SHALL NOT act on any form, as in 2.0.

#### Scenario: Default does nothing to the form

- **GIVEN** a `<form>` with a submit listener and a `<ds-button>` without `type`
- **WHEN** the button is clicked
- **THEN** the form's `submit` event does not fire

### Requirement: Submit and reset

A ds-button with `type="submit"` inside a form (or linked with `form="<id>"`) SHALL call `requestSubmit()` on that form when activated by click, Enter or Space, so constraint validation runs and the `submit` event fires. A ds-button with `type="reset"` SHALL call `reset()` on that form. A disabled or loading button SHALL do neither.

#### Scenario: Submit with valid fields

- **GIVEN** a form with `<ds-input name="email" value="a@b.c">` and `<ds-button type="submit">`
- **WHEN** the button is clicked
- **THEN** one `submit` event fires and `new FormData(form)` holds `email=a@b.c`

#### Scenario: Submit blocked by validation

- **GIVEN** a form with a required, empty `<ds-checkbox name="terms" required>` and a submit ds-button
- **WHEN** the button is clicked
- **THEN** no `submit` event fires

#### Scenario: Reset

- **GIVEN** a form whose ds-input was changed by the user, and `<ds-button type="reset">`
- **WHEN** the button is clicked
- **THEN** the input returns to its initial value

#### Scenario: Loading does not submit

- **GIVEN** `<ds-button type="submit" loading>` in a form
- **WHEN** it is clicked
- **THEN** no `submit` event fires

### Requirement: Disabled fieldset

A ds-button inside a disabled `<fieldset>` SHALL render its inner button disabled while the fieldset is disabled, without changing its own `disabled` prop.

#### Scenario: Fieldset disabled

- **WHEN** the fieldset containing `<ds-button type="submit">` becomes disabled
- **THEN** the inner `<button>` is disabled and `el.disabled` is still `false`

### Requirement: Disabled link

A ds-button with `href` and `disabled` or `loading` SHALL render an `<a>` without `href`, with `role="link"`, `aria-disabled="true"` and no tab stop, so neither pointer nor keyboard follows it.

#### Scenario: Keyboard on a disabled link

- **GIVEN** `<ds-button href="/next" disabled>Next</ds-button>`
- **THEN** the inner `<a>` has no `href` attribute, has `aria-disabled="true"` and is skipped by Tab

### Requirement: Accessible name while loading

While `loading`, ds-button SHALL keep its label in the accessibility tree (visually hidden), mark the spinner `aria-hidden`, and keep `aria-busy="true"`, so the accessible name is the same as when not loading. `ariaLabel`, when set, keeps taking precedence.

#### Scenario: Loading text button

- **GIVEN** `<ds-button loading>Save</ds-button>`
- **THEN** the inner button's accessible name is "Save" and the label is not visible

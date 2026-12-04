# form-associated-fields Specification

## Purpose

TBD - created by archiving change fase-7-v2. Update Purpose after archive.

## Requirements

### Requirement: Fields submit their value

`ds-input`, `ds-checkbox` and `ds-select` SHALL be form-associated custom elements. Inside a `<form>` (or linked with the `form="<id>"` attribute) they SHALL contribute `name=value` to the form data: ds-input its text; ds-checkbox its `value` (default `'on'`) only while checked; ds-select its `value` only when it is not empty. An element without `name` SHALL contribute nothing.

#### Scenario: Submitting

- **GIVEN** a form with `<ds-input name="email">` typed `a@b.c`, a checked `<ds-checkbox name="terms" value="yes">` and `<ds-select name="fruit">` with value `pear`
- **WHEN** `new FormData(form)` is read
- **THEN** it holds `email=a@b.c`, `terms=yes` and `fruit=pear`

#### Scenario: Unchecked and empty

- **WHEN** the checkbox is unchecked and the select has no value
- **THEN** the form data has no `terms` and no `fruit` entries

#### Scenario: form attribute

- **GIVEN** `<form id="f">` and, outside it, `<ds-input name="q" form="f">`
- **THEN** the input's value is part of `f`'s form data

### Requirement: Fields follow form reset

On `form.reset()` each field SHALL return to the value it had when it was first rendered (ds-checkbox also to its initial `indeterminate`), without dispatching change events.

#### Scenario: Reset

- **GIVEN** a select rendered with value `apple` and then changed by the user to `pear`
- **WHEN** the form is reset
- **THEN** its value is `apple` and no `ds-change` event fires

### Requirement: Fields follow a disabled fieldset

A field inside a disabled `<fieldset>` SHALL behave as disabled (no interaction, no events, excluded from the form data) while the fieldset is disabled, without changing its own `disabled` prop.

#### Scenario: Disabled fieldset

- **WHEN** the fieldset containing a ds-checkbox becomes disabled
- **THEN** clicking it does not toggle it, its focusable element has `aria-disabled="true"`, and `el.disabled` is still `false`

### Requirement: Fields report validity

Fields SHALL report their validity to the form: ds-input mirrors the native constraints of its inner input (`required`, `type`, `pattern`, `minLength`, `maxLength`); ds-checkbox and ds-select report `valueMissing` when `required` and empty, with their `requiredMessage` prop as `validationMessage`. `form.checkValidity()` and `form.requestSubmit()` SHALL honour it, and `reportValidity()` SHALL focus the field.

#### Scenario: Required select

- **GIVEN** a form with `<ds-select name="fruit" required>` and no value
- **WHEN** `form.checkValidity()` is called
- **THEN** it returns `false` and the select's `validity.valueMissing` is `true`; after the user picks an option it returns `true`

#### Scenario: Pattern on input

- **GIVEN** `<ds-input name="zip" pattern="[0-9]{5}">` with value `12a`
- **THEN** the element's `validity.patternMismatch` is `true`

#### Scenario: Custom required message

- **GIVEN** `<ds-checkbox name="terms" required required-message="Accept the terms">` unchecked
- **THEN** the element's `validationMessage` is "Accept the terms"

### Requirement: ds-input form prop removed

**BREAKING.** ds-input SHALL NOT have a `form` property; form ownership comes from the native `form` attribute of form-associated elements.

#### Scenario: form property

- **WHEN** a consumer reads `input.form` on a ds-input inside a form
- **THEN** it gets that `HTMLFormElement` (the native form-associated getter is not shadowed by a prop)

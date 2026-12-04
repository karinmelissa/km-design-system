## MODIFIED Requirements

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

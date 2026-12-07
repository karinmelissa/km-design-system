# @karinmelissa/ds-radio

## 1.0.0

### Major Changes

- d08c2d8: New package (first version 1.0.0, KM wave 1): `<ds-radio-group>` and `<ds-radio>`.
  
  - `<ds-radio-group>` is a form-associated field: `name`, `value`, `label` (legend), `helperText`,
    `state="error"`, `required` with `requiredMessage` («Selecciona una opción.»), `disabled` and a
    disabled `<fieldset>`; emits `ds-change` with `{ value, name }`.
  - APG radio group keyboard: one tab stop, arrow keys move and select (wrapping, skipping disabled
    options), Space selects.
  - KM look: a 20 px circle with a 10 px action dot, 44 px option rows, the legend in the mono label
    style.

# @karinmelissa/ds-switch

## 1.0.0

### Major Changes

- eed921a: New package (first version 1.0.0, KM wave 1): `<ds-switch>`, an on/off switch.
  
  - A native button with `role="switch"` and `aria-checked` inside a label: the whole row toggles,
    Space and Enter work. `ariaLabel` names it when there is no visible `label`.
  - Form-associated like ds-checkbox: submits `name=value` (default `on`) while on, form reset,
    disabled `<fieldset>`; emits `ds-change` with `{ checked, value, name }`.
  - KM look: `size="md"` (44 x 24 track) or `"sm"` (36 x 20), `--ds-radius-control` (square in
    Terminal, pill in Groovy), action track when on, no transition under reduced motion.
  - `start` and `end` slots for icons beside the track (the sun/moon theme toggle recipe).

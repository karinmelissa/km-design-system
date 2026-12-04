# component-text-props Specification

## Purpose

TBD - created by archiving change fase-10-arreglos-2x. Update Purpose after archive.

## Requirements

### Requirement: Built-in texts are props

Every text a component renders or announces on its own (accessible names, validation messages) SHALL come from a prop with a default value, never from a literal in the view. In 2.x the defaults SHALL be the current Spanish texts: ds-alert `closeLabel` "Cerrar alerta"; ds-modal `closeLabel` "Cerrar"; ds-input `showPasswordLabel` "Mostrar contraseña" and `hidePasswordLabel` "Ocultar contraseña"; ds-checkbox `requiredMessage` "Marca esta casilla para continuar."; ds-select `requiredMessage` "Selecciona una opción.".

#### Scenario: Default text unchanged

- **GIVEN** `<ds-alert close-button>` without `closeLabel`
- **THEN** its close button's accessible name is "Cerrar alerta"

#### Scenario: Localized text

- **GIVEN** `<ds-modal open close-label="Close">`
- **THEN** its close button's accessible name is "Close"

#### Scenario: Password toggle

- **GIVEN** `<ds-input type="password" show-password-label="Show password" hide-password-label="Hide password">`
- **WHEN** the toggle is pressed once
- **THEN** its accessible name changes from "Show password" to "Hide password"

### Requirement: Alert type is validated

ds-alert SHALL render a `type` outside `error | info | success | warning` as `info` (icon, colours and `role="status"`).

#### Scenario: Unknown type

- **GIVEN** `<ds-alert type="danger" title="x">`
- **THEN** it shows the `info` icon and has `role="status"`

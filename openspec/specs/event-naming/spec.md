# event-naming Specification

## Purpose

TBD - created by archiving change fase-7-v2. Update Purpose after archive.

## Requirements

### Requirement: ds-* event names

Components SHALL dispatch their public events as `ds-<verb>` in kebab case, with `bubbles: true` and `composed: true`: ds-checkbox `ds-change` (`{ checked, value, name }`); ds-chip `ds-click` (`{ selected }`); ds-input `ds-input` and `ds-change` (the text); ds-select `ds-change` (`{ value, label }`) and `ds-search` (`{ query }`); ds-select-option `ds-option-click`; ds-alert `ds-close`; ds-modal `ds-close`.

#### Scenario: Checkbox change

- **WHEN** the user toggles an unchecked `<ds-checkbox name="t" value="y">`
- **THEN** one `ds-change` event with detail `{ checked: true, value: 'y', name: 't' }` reaches a listener on `document`

#### Scenario: Disabled controls

- **WHEN** a disabled control is clicked
- **THEN** no event is dispatched

### Requirement: Deprecated 1.x names during 2.x

For every renamed event the component SHALL also dispatch the 1.x name (`ChangeCheckbox`, `ClickChip`, `OnInput`, `OnChange`, `ChangeSelect`, `SearchSelect`, `OptionClick`, `CloseAlert`, `CloseModal`) right after the new one, with the same `detail`. The README API and `custom-elements.json` SHALL mark them deprecated, to be removed in 3.0.

#### Scenario: Old listener keeps working

- **GIVEN** a listener on `ChangeSelect` written for 1.x
- **WHEN** the user picks an option
- **THEN** the listener runs once with `{ value, label }`, after the `ds-change` listener

#### Scenario: Documented

- **WHEN** a reader opens the Events table of a package README
- **THEN** the 1.x names are listed with "Deprecated: use `ds-…`; removed in 3.0"

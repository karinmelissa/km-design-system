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

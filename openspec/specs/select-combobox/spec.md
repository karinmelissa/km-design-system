# select-combobox Specification

## Purpose

TBD - created by archiving change fase-6-select-y-calidad. Update Purpose after archive.

## Requirements

### Requirement: Public API of ds-select is unchanged

`<ds-select>` SHALL keep its props, their types, defaults and reflection exactly as today, and SHALL keep the names of the events it dispatches. Only the event `detail` and the `active` prop of `<ds-select-option>` are added.

| Prop           | Attribute       | Type                                                     | Default         | Reflect |
| -------------- | --------------- | -------------------------------------------------------- | --------------- | ------- |
| `required`     | `required`      | `boolean`                                                | `false`         | yes     |
| `variant`      | `variant`       | `'string' \| 'number'`                                   | `'string'`      | yes     |
| `ariaLabel`    | `aria-label`    | `string`                                                 | `'select'`      | yes     |
| `label`        | `label`         | `string \| null`                                         | `null`          | yes     |
| `helperText`   | `helper-text`   | `string \| null`                                         | `''`            | yes     |
| `isOpen`       | `is-open`       | `boolean`                                                | `false`         | yes     |
| `error`        | `error`         | `boolean`                                                | `false`         | yes     |
| `disabled`     | `disabled`      | `boolean`                                                | `false`         | yes     |
| `options`      | `options`       | `{ value: string; label: string; selected?: boolean }[]` | `[]`            | yes     |
| `isFilterable` | `is-filterable` | `boolean`                                                | `false`         | yes     |
| `placeholder`  | `placeholder`   | `string`                                                 | `'Placeholder'` | yes     |
| `value`        | `value`         | `string`                                                 | `''`            | yes     |

Events (`bubbles: true`, `composed: true`): `ChangeSelect` with `detail: { value: string, label: string }`; `SearchSelect` with `detail: { query: string }`. Slots: none. Component tokens: the existing `--ds-select-*` custom properties, unchanged.

`<ds-select-option>` props: `key`, `value`, `label`, `selected` (unchanged) and `active: boolean` (new, reflected, default `false`). Event: `OptionClick` (unchanged).

#### Scenario: Default props

- **GIVEN** a `<ds-select>` with no attributes
- **WHEN** it renders
- **THEN** every prop has the default listed above and `custom-elements.json` lists the same props and events as before this change, plus the `detail` types

### Requirement: The chosen option is derived from value

ds-select SHALL show the label of the option whose `value` equals the `value` prop, and SHALL NOT write the `placeholder` prop.

#### Scenario: Selecting an option keeps the placeholder

- **GIVEN** a select with `placeholder="Choose a fruit"` and options Apple, Banana, Cherry
- **WHEN** the user clicks Banana
- **THEN** `value` is `banana`, the combobox shows `Banana`, and the `placeholder` property is still `Choose a fruit`

#### Scenario: Value set from outside

- **GIVEN** a select with the same options
- **WHEN** the consumer sets `select.value = 'cherry'`
- **THEN** the combobox shows `Cherry` and no `ChangeSelect` event is dispatched

#### Scenario: Initial selected option

- **GIVEN** options where Banana has `selected: true` and `value` is empty
- **WHEN** the select mounts
- **THEN** `value` becomes `banana` and no `ChangeSelect` event is dispatched

### Requirement: Events fire only on user action

`ChangeSelect` SHALL be dispatched only when the user picks an option that differs from the current value, and `SearchSelect` only when the user types in a filterable select.

#### Scenario: No events on mount

- **GIVEN** a listener for `ChangeSelect` and `SearchSelect` attached before the element is connected
- **WHEN** the select mounts, opens and closes without a choice
- **THEN** neither event has been dispatched

#### Scenario: ChangeSelect detail

- **WHEN** the user picks Banana
- **THEN** exactly one `ChangeSelect` is dispatched with `detail` `{ value: 'banana', label: 'Banana' }`

#### Scenario: Picking the current option

- **GIVEN** `value` is `banana`
- **WHEN** the user picks Banana again
- **THEN** the list closes and no `ChangeSelect` is dispatched

#### Scenario: SearchSelect detail

- **GIVEN** a filterable select
- **WHEN** the user types `ban`
- **THEN** the last `SearchSelect` has `detail` `{ query: 'ban' }` and only Banana is listed

### Requirement: Keyboard interaction follows the APG combobox pattern

With focus on the combobox, ds-select SHALL support these keys:

| Key        | List closed                                              | List open                                                                                    |
| ---------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| ArrowDown  | opens; the selected option (or the first) becomes active | moves active to the next option, stopping at the last                                        |
| ArrowUp    | opens; the selected option (or the last) becomes active  | moves active to the previous option, stopping at the first                                   |
| Home / End | —                                                        | first / last option active (non-filterable only; in a filterable select they move the caret) |
| Enter      | opens                                                    | picks the active option and closes                                                           |
| Escape     | —                                                        | closes; in a filterable select, also clears the query                                        |
| Tab        | —                                                        | closes without picking; focus moves on                                                       |

The active option SHALL be referenced by `aria-activedescendant` on the combobox and SHALL have the `active` attribute. Focus SHALL stay on the combobox.

#### Scenario: Pick with the keyboard

- **GIVEN** a closed select with Apple, Banana, Cherry and no value
- **WHEN** the user presses ArrowDown, ArrowDown, Enter
- **THEN** `value` is `banana`, the list is closed and focus is on the combobox

#### Scenario: Active descendant

- **WHEN** the list is open and Cherry is active
- **THEN** the combobox has `aria-expanded="true"` and `aria-activedescendant` equal to Cherry's `id`, and Cherry has `aria-selected` matching whether it is the current value

#### Scenario: Escape

- **GIVEN** an open filterable select with query `ch`
- **WHEN** the user presses Escape
- **THEN** the list closes, the query is empty and `value` is unchanged

#### Scenario: Filter without results

- **GIVEN** a filterable select
- **WHEN** the user types `zzz` and presses Enter
- **THEN** no option is listed, nothing is picked and no error is thrown

#### Scenario: Disabled

- **GIVEN** `disabled`
- **WHEN** the user clicks or presses ArrowDown
- **THEN** the list stays closed

### Requirement: The list closes on outside click without leaking listeners

A click outside the element SHALL close the list. Each opening SHALL add at most one document listener, and closing SHALL remove that same listener.

#### Scenario: Repeated outside clicks

- **WHEN** the user opens the list and clicks outside three times in a row
- **THEN** the list closes each time and the document listeners added equal the ones removed

### Requirement: The list is anchored to the combobox

The option list SHALL be positioned against the combobox with CSS anchor positioning and SHALL flip above it when there is no room below. Where anchor positioning is not supported, the list SHALL render directly below the combobox.

#### Scenario: Room below

- **GIVEN** a select near the top of the viewport
- **WHEN** the list opens
- **THEN** the list's top edge is at the combobox's bottom edge, within 2px

#### Scenario: No room below

- **GIVEN** a select whose bottom is within 100px of the viewport bottom and 5 options
- **WHEN** the list opens
- **THEN** the list's bottom edge is at the combobox's top edge, within 2px

### Requirement: The numeric variant is valid ARIA

A filterable select with `variant="number"` SHALL render the combobox as `<input type="text" inputmode="numeric">`, accept only digits, and reject a number larger than the largest option.

#### Scenario: No aria-allowed-role violation

- **WHEN** axe runs on the Number Variant story with `isFilterable`
- **THEN** it reports no `aria-allowed-role` violation

#### Scenario: Digits only

- **GIVEN** options 1, 2, 3, 10, 12
- **WHEN** the user types `1e`, then `5`
- **THEN** the query is `1`, because `e` is rejected and 15 is larger than 12

### Requirement: ds-select-option has no side effects

`<ds-select-option>` SHALL NOT dispatch any event when it mounts and SHALL render without list bullets.

#### Scenario: Selected option on mount

- **GIVEN** a `<ds-select-option selected>` with an `OptionClick` listener
- **WHEN** it mounts
- **THEN** no `OptionClick` is dispatched

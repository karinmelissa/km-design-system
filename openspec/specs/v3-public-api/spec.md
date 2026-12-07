# v3-public-api Specification

## Purpose

TBD - created by archiving change fase-11-v3. Update Purpose after archive.

## Requirements

### Requirement: One prop name per idea

The helper text below a field SHALL be `helperText` in every component; the validation look of a
field SHALL be `state` (`"default"`, `"error"` and, in ds-input, `"success"`); the visibility of an
alert or modal SHALL be `open`.

#### Scenario: Select error state

- **WHEN** a consumer sets `<ds-select state="error">`
- **THEN** the select shows its error style and its combobox has `aria-invalid="true"`

#### Scenario: Alert open

- **GIVEN** `<ds-alert open closeButton>`
- **WHEN** the user presses the close button
- **THEN** `open` becomes `false` and `ds-close` is dispatched

### Requirement: Empty visible defaults

A prop whose value is shown on screen SHALL default to an empty string: ds-input `label`,
`helperText` and `placeholder`, ds-select `placeholder` and `ariaLabel`, ds-modal `title`.

#### Scenario: Bare input

- **WHEN** a consumer renders `<ds-input>` with no attributes
- **THEN** no "Label", "Text message" or "Placeholder" text is rendered

### Requirement: Component token naming

Every public custom property a component declares or reads for itself SHALL be named
`--ds-<name>--<property>`, where `<name>` is the tag without `ds-`; private helpers SHALL be named
`--_<name>-<what>`. A component SHALL NOT declare other unprefixed custom properties on its host.

#### Scenario: Contract

- **WHEN** a component reads `--ds-chips-background` or `--ds-select-label-color`
- **THEN** `pnpm run check:components` fails naming the token

#### Scenario: Private helper

- **WHEN** a component declares `--_chip-bg`
- **THEN** `pnpm run check:components` accepts it

### Requirement: Minimal package exports

Each component package SHALL export `.`, `./jsx` and `./custom-elements.json` and nothing else.

#### Scenario: Deep import

- **WHEN** a consumer imports `@karinmelissa/ds-alert/components/Alert.type`
- **THEN** module resolution fails; the types are available from `@karinmelissa/ds-alert/jsx`

### Requirement: Migration guide and codemod

The repository SHALL ship `docs/migration-3.0.md` and `scripts/codemod-3.0.mjs`, which rewrites
the renamed props, 1.x event names and tokens in the files it is given.

#### Scenario: Codemod

- **GIVEN** a file with `<ds-input helperMessage="x">`, `addEventListener('ChangeSelect', …)` and
  `--ds-chips-background`
- **WHEN** `node scripts/codemod-3.0.mjs <file>` runs
- **THEN** the file reads `helperText="x"`, `'ds-change'` and `--ds-chip--background`

### Requirement: Native semantics where the design allows

ds-chip SHALL render a native `<button aria-pressed>`; ds-input SHALL label its field with a
`<label for>` and its outline SHALL NOT be exposed as a group; ds-checkbox SHALL expose its helper
text as a description, not as part of its name.

#### Scenario: Input name

- **WHEN** a screen reader focuses `<ds-input label="Email">`
- **THEN** the field is announced as "Email", without a group before it

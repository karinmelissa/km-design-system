## MODIFIED Requirements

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

## ADDED Requirements

### Requirement: No global scale reads

`check:components` SHALL fail when a component's source reads a `--ds-globals-*` custom property, naming the file and the token.

#### Scenario: Global radius

- **WHEN** a component's styles contain `var(--ds-globals-border-radius-50)`
- **THEN** `pnpm run check:components` fails with a message pointing at the shape tokens

### Requirement: Documented public custom properties

`check:components` SHALL fail when a component declares a `--ds-<name>--*` custom property without an `@cssprop` tag for it in its sources, and SHALL accept private helpers named `--_<name>-*`. `pnpm run test:scripts` SHALL cover both rules.

#### Scenario: Missing cssprop

- **WHEN** a component declares `--ds-button--gap` and no source has `@cssprop --ds-button--gap`
- **THEN** `pnpm run check:components` fails naming the property

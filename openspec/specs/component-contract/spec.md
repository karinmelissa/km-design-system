# component-contract Specification

## Purpose

TBD - created by archiving change fase-12-escala. Update Purpose after archive.

## Requirements

### Requirement: One file layout

Every component SHALL import its props from `./<Name>.type`, keep its styles in `src/css/`, render no
visible text or literal `aria-label`, `title`, `placeholder` or `alt`, and declare
`useEvent<Detail>` for every event it dispatches with a detail. `check:components` SHALL fail
otherwise.

#### Scenario: Styles in the component file

- **WHEN** a component file defines css`…`
- **THEN** `pnpm run check:components` fails naming the file

### Requirement: The checks are tested

`pnpm run test:scripts` SHALL run each check script on a fixture copy of the repository, once as is
(passes) and once per rule with that rule broken (fails with its message).

#### Scenario: A check stops catching

- **GIVEN** a change to check-components that no longer detects 1.x event names
- **WHEN** CI runs `pnpm run test:scripts`
- **THEN** the run fails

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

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

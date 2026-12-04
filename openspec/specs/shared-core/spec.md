# shared-core Specification

## Purpose

TBD - created by archiving change fase-12-escala. Update Purpose after archive.

## Requirements

### Requirement: Shared hooks live in ds-core

Code used by more than one component SHALL live in `@karinmelissa/ds-core`, a published package
with `atomico` as a peer dependency. It SHALL provide `useFormField()` (ElementInternals plus the
native field API on the host) and `useFieldsetDisabled()`.

#### Scenario: Form fields

- **WHEN** ds-input, ds-checkbox, ds-select or ds-button needs form association
- **THEN** it imports the hook from `@karinmelissa/ds-core` and has no local copy

### Requirement: Atom dependencies

An atom SHALL depend on no `@karinmelissa/*` package other than `ds-icon` and `ds-core`.

#### Scenario: Atom importing an atom

- **WHEN** an atom's package.json depends on `@karinmelissa/ds-button`
- **THEN** `pnpm run check:components` fails

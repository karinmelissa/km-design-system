# atomico-2-runtime Specification

## Purpose

TBD - created by archiving change fase-7-v2. Update Purpose after archive.

## Requirements

### Requirement: Components run on Atomico 2

Every component package SHALL depend on `atomico` `^2.2.0` and declare its element as `c(view, { props, styles, form? })`, with its props schema in `<Name>.type.ts` and every default `value` written as a function. No package SHALL depend on `@atomico/hooks`, `@atomico/react` or `@atomico/vue`.

#### Scenario: Dependencies

- **WHEN** a reviewer reads the component package manifests and the catalog
- **THEN** `atomico` resolves to 2.x and `@atomico/hooks`, `@atomico/react` and `@atomico/vue` appear nowhere

#### Scenario: Defaults applied

- **GIVEN** a ds-checkbox created without attributes
- **THEN** `label` is `''`, `checked` is `false` and `value` is `'on'`

### Requirement: Full TypeScript strict mode

`packages/config/tsconfig.base.json` SHALL enable `strict: true` without exceptions.

#### Scenario: Typecheck

- **WHEN** `pnpm run typecheck` runs
- **THEN** every package passes with 0 errors and `strictFunctionTypes` is not disabled anywhere

### Requirement: No framework wrappers

Packages SHALL NOT publish `./react`, `./preact` or `./vue` subpaths nor a `wrapper/` folder. Every package SHALL publish `./jsx`: type declarations that add its tags to React's `JSX.IntrinsicElements`, generated from its `custom-elements.json`, with each public property, `class`, `children` and an `on<event-name>` handler per dispatched event typed with its `detail`.

#### Scenario: Exports

- **WHEN** `pnpm run build-all` finishes
- **THEN** each package's `exports` has `.`, `./jsx` and its component subpaths, and no wrapper subpath

#### Scenario: Typed tag in React

- **GIVEN** a TypeScript React 19 file that imports `type {} from '@karinmelissa/ds-select/jsx'`
- **WHEN** it renders `<ds-select options={[{ value: 'a', label: 'A' }]} onds-change={(e) => e.detail.value} />`
- **THEN** it typechecks, and a misspelled property is a type error

### Requirement: Shared test and story templates

`packages/config` SHALL provide `html` (tagged templates producing Atomico vnodes, keeping positional children) and `test-dom` (`fixture`), used by every spec and story instead of `html` from `atomico` and `fixture` from `atomico/test-dom`.

#### Scenario: Specs render

- **WHEN** a spec calls `fixture(html\`<${Checkbox} checked></${Checkbox}>\`)`
- **THEN** it receives the rendered `<ds-checkbox>` element, mounted in the document

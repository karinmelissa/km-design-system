## Why

The design system is pinned to Atomico 1, whose `c()` typings force `strictFunctionTypes: false`, whose wrappers depend on `@atomico/hooks` sub-packages that only accept `atomico@^1.75`, and which cannot make a custom element take part in a `<form>`. Today `ds-input`, `ds-checkbox` and `ds-select` render inside a form but submit nothing, are not reset by `form.reset()`, and are not validated by `required`. The event names are also inconsistent (`ChangeCheckbox`, `ClickChip`, `OnInput`, `OnChange`, `ChangeSelect`, `SearchSelect`, `CloseAlert`, `CloseModal`), so consumers have to learn one name per component. Atomico 2 (2.2.0) brings typed config (`c(view, { props, styles, form })`), form-associated custom elements (`ElementInternals`) and `useSlot` in core. The 2.0 release is the moment to change the public contract once.

## What Changes

- **BREAKING: Atomico 2.2** in every package: components are written as `c(view, { props, styles, form })`; default values become functions; `Props`/`Host` types are replaced by the inferred config types; `@atomico/hooks` is removed (`useSlot` comes from `atomico`).
- **BREAKING: no framework wrappers.** `@atomico/exports` 2 only generates React wrappers, and `@atomico/react` 3 (the only Atomico 2 line) is a prerelease that logs on every render and pulls `react@latest` as a dependency. The `./react`, `./preact` and `./vue` subpaths and the `@atomico/react`/`@atomico/vue` optional peers are removed. Every package instead ships `./jsx`, JSX type declarations for its tags generated from `custom-elements.json`, for React 19, which renders custom elements natively.
- **Form-associated fields** (`formAssociated` + `ElementInternals`):
  - `ds-input`, `ds-checkbox` and `ds-select` submit `name=value` with their form, restore their initial value on `form.reset()`, follow a disabled `<fieldset>`, and report `required` (and, for ds-input, the native constraints) through the form's validation.
  - **BREAKING:** the `form` prop of ds-input (typed `HTMLFormElement`, never usable as an attribute) is removed; the native `form="id"` attribute now works because the element is form-associated.
  - ds-select gains a `name` prop.
- **Event naming**: one convention, `ds-<verb>` in kebab case, `bubbles` and `composed`:
  - `ds-change`: ds-checkbox, ds-input (on commit), ds-select. `ds-input`: ds-input while typing. `ds-search`: ds-select. `ds-click`: ds-chip. `ds-close`: ds-alert, ds-modal.
  - The 1.x names keep being dispatched, with the same `detail`, through 2.x, documented as deprecated; they are removed in 3.0.
  - ds-select-option's internal `OptionClick` becomes `ds-option-click` (the old name is kept as well).
- **Tooling**: `strictFunctionTypes: false` is removed (full `strict`); `scripts/prune-exports.cjs` stops handling wrapper peers; the generator, docs, CEM and the component contract follow the new shape.
- Major changesets (2.0.0) for the seven component packages, with a migration guide in each changeset.

## Capabilities

### New Capabilities

- `atomico-2-runtime`: how a component is declared and packaged on Atomico 2: config shape, defaults, strict types, no wrappers, `./jsx` types.
- `form-associated-fields`: form participation of ds-input, ds-checkbox and ds-select: value, reset, disabled, validity, `form` attribute.
- `event-naming`: the `ds-*` event names, their `detail`, and the deprecated 1.x aliases.

### Modified Capabilities

(none)

## Impact

- **Packages**: all seven component packages go to 2.0.0 (major). Consumers that used `./react`, `./preact` or `./vue` move to the custom element (React 19, Vue and Preact render custom elements directly). Listeners on 1.x event names keep working in 2.x.
- **Dependencies**: `atomico ^2.2.0`, `@atomico/exports ^2.1.0`; `@atomico/hooks`, `@atomico/react` and `@atomico/vue` leave the catalog and the packages. `@atomico/storybook` is checked against Atomico 2.
- **Docs**: AGENTS.md (conventions, known debt: the Atomico 2 entry goes), component-architecture.md, component-creation-guide.md, the generator (`scripts/create-component.mjs`), README, regenerated API sections and `llms.txt`.
- **Stories**: listeners move to the `ds-*` names; play functions for form submission and reset.

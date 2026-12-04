## 1. Dependencies and shared tooling

- [x] 1.1 Catalog: `atomico ^2.2.0`, `@atomico/exports ^2.1.0`, add `htm`; remove `@atomico/hooks`, `@atomico/react`, `@atomico/vue`; drop wrapper peers from every package; `pnpm install`
- [x] 1.2 `packages/config`: `html` and `test-dom` helpers (Atomico 2.2.0 `h` defect noted), exported subpaths
- [x] 1.3 `tsconfig.base.json`: full `strict` (remove `strictFunctionTypes: false`)
- [x] 1.4 `build:exports` without `--wrappers` in every package and in the generator; `prune-exports.cjs` without wrapper peers, adds `./jsx`

## 2. Components on Atomico 2

- [x] 2.1 ds-checkbox: `c(view, config)`, defaults as functions, form-associated (value, reset, fieldset, `required`), `ds-change` + `ChangeCheckbox`
- [x] 2.2 ds-chip: config shape, `ds-click` (`{ selected }`) + `ClickChip`
- [x] 2.3 ds-button: config shape
- [x] 2.4 ds-input: config shape, form-associated (value, reset, fieldset, mirrored validity), remove `form` prop, `ds-input`/`ds-change` + `OnInput`/`OnChange`
- [x] 2.5 ds-select and ds-select-option: config shape, form-associated (`name`, value, reset, fieldset, `required`), `ds-change`/`ds-search`/`ds-option-click` + 1.x names
- [x] 2.6 ds-alert: config shape, slot read on demand (core `useSlot` throws when its slot is not rendered), `ds-close` + `CloseAlert`
- [x] 2.7 ds-modal: config shape, `ds-close` + `CloseModal`
- [x] 2.8 Every spec on the `packages/config` helpers; new specs for form data, reset, fieldset, validity and both event names

## 3. Types, docs and stories

- [x] 3.1 `scripts/generate-jsx-types.mjs` in `build-all`: `types/jsx.d.ts` per package from the CEM; a typecheck fixture under `scripts/` proves a React 19 usage compiles
- [x] 3.2 CEM and docs: both event names, the 1.x ones marked deprecated
- [x] 3.3 Stories: `html` from the helper, listeners on `ds-*`, play functions for form submit, reset and fieldset
- [x] 3.4 `check-components.mjs` contract for the new shape
- [x] 3.5 Generator, AGENTS.md (conventions, remove Atomico 2 debt), component-architecture.md, component-creation-guide.md, README (consuming from React/Vue without wrappers)

## 4. Release

- [x] 4.1 Major changesets (2.0.0) for the seven packages with migration notes
- [x] 4.2 Gates: build-all with no diff, lint, typecheck, check:components, check:tokens, docs:check, test-all, test:stories, build-storybook

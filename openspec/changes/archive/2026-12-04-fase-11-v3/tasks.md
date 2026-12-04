## 1. Events and props

- [x] 1.1 Remove the 1.x event aliases from every component, the `DEPRECATED_EVENTS` table of `generate-cem.mjs` and the `@deprecated` exception of `check-components.mjs`
- [x] 1.2 ds-input `helperMessage` → `helperText`, remove `inputId`; ds-select `error` → `state`; ds-alert `show` → `open`; ds-button remove `name`
- [x] 1.3 Empty defaults: ds-input `label`/`helperText`/`placeholder`, ds-select `placeholder`/`ariaLabel`, ds-modal `title`

## 2. Tokens and exports

- [x] 2.1 Rename `--ds-chips-*`, `--ds-select-*`, `--ds-input-*` to `--ds-<name>--*`; ds-button reads `--ds-button--*` without host aliases
- [x] 2.2 `check-components`: fail on the old prefixes and on unprefixed custom properties declared by a component
- [x] 2.3 `prune-exports.cjs`: exports `.`, `./jsx`, `./custom-elements.json` only

## 3. Accessibility

- [x] 3.1 ds-chip on `<button type="button" aria-pressed>`
- [x] 3.2 ds-input `<label for>` inside the legend, `<fieldset role="presentation">`
- [x] 3.3 ds-checkbox helper text as `aria-describedby`

## 4. Tests, stories, docs

- [x] 4.1 Specs updated (renamed props, no aliases, empty defaults, chip button, input label, checkbox description)
- [x] 4.2 Stories updated; no story without an accessible name
- [x] 4.3 `docs/migration-3.0.md`, `scripts/codemod-3.0.mjs` with a test, README links, AGENTS.md (token debt closed, events rule)
- [x] 4.4 Major changesets (7 components), minor for ds-icon

## 5. Checks

- [x] 5.1 build-all, docs, lint, typecheck, format:check, test-all, test:stories, check:components, check:tokens, check:contrast, check:jsx-types, docs:check

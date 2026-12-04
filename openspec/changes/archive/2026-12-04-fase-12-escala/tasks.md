## 1. ds-core

- [x] 1.1 Package `@karinmelissa/ds-core` with `useFormField`, `useFieldsetDisabled`, specs and README
- [x] 1.2 ds-input, ds-checkbox, ds-select and ds-button use it; delete the copies of `form.ts`
- [x] 1.3 clean-build, .gitignore and ESLint cover its output; AGENTS.md dependency rule

## 2. Contract

- [x] 2.1 check-components: props from `.type`, styles in `src/css/`, no visible text, typed event details, atom dependencies
- [x] 2.2 Move ds-button, ds-modal and ds-select-option styles (and SelectOption props)
- [x] 2.3 `DS_ROOT` in the check scripts; `scripts/check-scripts.test.mjs`; ds-tokens build test

## 3. Browsers and CI

- [x] 3.1 `test:browsers` (Chrome, Firefox, WebKit) in the shared Vitest config, every package and CI
- [x] 3.2 Fix ds-input `inputmode` in Firefox
- [x] 3.3 Story matrix: full on main and on token/Storybook PRs, theme 1 otherwise

## 4. Storybook

- [x] 4.1 `stories/define.ts` replaces `@atomico/storybook`; remove its aliases, the dependency and `argTypesRegex`

## 5. Release

- [x] 5.1 Changesets; build-all, docs, every check, test-all, test:browsers, test:scripts, test:stories

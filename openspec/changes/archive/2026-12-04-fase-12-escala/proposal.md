## Why

The third audit's scale phase. Several things grow worse with every component:

- `form.ts` is copied into three packages, and the fieldset hook into four.
- The contract does not say where props and styles live, so new components copy whichever
  example they find.
- Tests run only in Chrome, although popover, ElementInternals and `<dialog>` differ between
  engines.
- The scripts that guard CI have no tests.
- Storybook depends on a bridge written for Atomico 1.

## What Changes

- New published package `@karinmelissa/ds-core` with `useFormField()` and `useFieldsetDisabled()`.
  ds-input, ds-checkbox, ds-select and ds-button use it; the copies are deleted. Atoms may depend
  on `ds-icon` and `ds-core` only (checked).
- Wider component contract (`check-components`):
  - props imported from `./<Name>.type`;
  - styles only in `src/css/`;
  - no visible text or literal `aria-label`/`title`/`placeholder`/`alt` in JSX;
  - `useEvent<Detail>` for every event dispatched with a detail.

  ds-button, ds-modal and ds-select-option move their styles (and SelectOption its props) to
  follow it.

- `pnpm run test:browsers`: the unit specs also run in Firefox and WebKit, locally and in CI.
  This found that ds-input lost `inputmode` in Firefox; it is now rendered as an attribute.
- Story tests: the full 4 themes × 2 modes matrix runs on `main` and on PRs that touch tokens or the
  Storybook setup; other PRs run theme 1 in light and dark.
- `pnpm run test:scripts` covers check-components, check-tokens, check-contrast and the
  codemod on fixture copies. ds-tokens gets a build test (four themes, every role in light and dark).
- Storybook without `@atomico/storybook`: default args come from `stories/define.ts`, controls
  from the manifests. The Storybook 8 aliases and `argTypesRegex` are removed.

## Capabilities

### New Capabilities

- `shared-core`: the ds-core package and the dependency rule for atoms.
- `component-contract`: the checks every component package must pass, and their tests.
- `cross-browser-tests`: unit specs in Chrome, Firefox and WebKit; the story matrix rule.

### Modified Capabilities

(none)

## Impact

- New package ds-core (0.1.0). Patch releases of ds-input, ds-checkbox, ds-select, ds-button and
  ds-tokens. No public API change.
- CI: new steps for Firefox/WebKit and script tests; a shorter story matrix on most PRs.
- Root devDependencies: `@atomico/storybook` removed.

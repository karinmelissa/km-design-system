## Why

The third audit (7.8/10) left the public contract as the weakest dimension: the same idea has
different prop names (`helperMessage`/`helperText`, `error`/`state`, `show`/`open`), component
tokens follow three naming schemes, visible defaults leak placeholder text ("Label",
"Modal Title"), every internal file is a package export, and the 1.x event names are still
dispatched. Each of these is a breaking change, so they go together in one major: 3.0.

## What Changes

- **BREAKING** Remove the 1.x event aliases (`ChangeCheckbox`, `ClickChip`, `OnInput`, `OnChange`,
  `ChangeSelect`, `SearchSelect`, `OptionClick`, `CloseAlert`, `CloseModal`); only `ds-*` events.
- **BREAKING** One prop name per idea: ds-input `helperMessage` → `helperText`; ds-select
  `error` (boolean) → `state="error"`, like ds-input; ds-alert `show` → `open`, like ds-modal.
- **BREAKING** Remove props with no effect: ds-button `name`, ds-input `inputId`.
- **BREAKING** Empty visible defaults: ds-input `label`, `helperText`, `placeholder`; ds-select
  `placeholder` and `ariaLabel`; ds-modal `title`. Built-in accessible and validation texts keep
  their Spanish defaults (`closeLabel`, `requiredMessage`…).
- **BREAKING** Component tokens are `--ds-<name>--<property>` everywhere: `--ds-chips-*` →
  `--ds-chip--*`, `--ds-select-*` → `--ds-select--*`, `--ds-input-*` → `--ds-input--*`;
  ds-button stops declaring unprefixed variables (`--background`, `--color`…) on its host.
- **BREAKING** Package exports are `.`, `./jsx` and `./custom-elements.json` only; the deep
  exports of internal files (`./components/*`, `./css/*`, `./button.style`…) are removed.
- Accessibility: ds-chip renders a native `<button>`; ds-input labels its field with
  `<label for>` and its outline `<fieldset>` no longer announces a group; ds-checkbox's helper
  text describes the box instead of being part of its name.
- `docs/migration-3.0.md` and `scripts/codemod-3.0.mjs` (rewrites props, events and tokens in a
  consumer's sources).
- The component contract rejects any non-`ds-*` event (no `@deprecated` exception) and the
  1.x token prefixes.

## Capabilities

### New Capabilities

- `v3-public-api`: prop names, defaults, token naming and package exports of 3.0, with the
  migration guide and codemod.

### Modified Capabilities

- `event-naming`: the 1.x names are no longer dispatched.

## Impact

- All seven component packages: major (3.0.0); ds-icon: minor (0.x, exports only).
- Consumers: listeners on 1.x names, the renamed props and tokens, and imports of deep paths
  must change; the codemod covers props, events and tokens.
- Stories, specs, READMEs, `llms.txt`, `scripts/check-components.mjs`, `scripts/prune-exports.cjs`,
  `AGENTS.md` (known debt on token names is closed).
- Out of scope (decided in the plan): KM styles and ds-tokens themes; ds-checkbox on a native
  `<input type="checkbox">` (the custom box stays, with `role="checkbox"`); shared `ds-core`
  (phase 12).

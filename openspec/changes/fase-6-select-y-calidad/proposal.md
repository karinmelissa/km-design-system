## Why

The second quality audit (December 2026) rated ds-select the weakest component: an `async` hook re-run on every render, two duplicated position states, side effects inside state updaters, `ChangeSelect`/`SearchSelect` dispatched on mount, the public `placeholder` prop overwritten with the chosen label, no arrow-key navigation, and `role="combobox"` on an `<input type="number">` (an axe `aria-allowed-role` violation listed as known debt in AGENTS.md). At the same time the unit tests run in jsdom, which cannot exercise `showModal()`, focus, Shadow DOM styles or Constructable Stylesheets — the last one blocks the Atomico 2 migration planned for phase 7 — and TypeScript `strict` is off. Phase 6 fixes the component internals and the test base before the 2.0 release changes the public contract.

## What Changes

- **ds-select internals rewritten** (public props, attributes, events and slots unchanged):
  - The chosen option is derived from `value` + `options`; the `placeholder` prop is no longer written by the component.
  - No `async` hooks; the position helpers of `hooks.ts` (`useSelectDropdownNewPositionHook`, `generateOptionsWrapperNewPositionObject`) and their two position states are removed. `hooks.ts` keeps only `useClickListenerEffect`, so the `./components/hooks` subpath still resolves; the removed helpers were internal (they took the component's refs) and are listed in the changeset.
  - The list is anchored to the input with CSS anchor positioning and flips above when there is no room below (`position-try-fallbacks: flip-block`); in the top layer as a manual popover where supported, plain absolute positioning otherwise.
  - Keyboard per the ARIA APG combobox pattern: ArrowDown/ArrowUp open and move the active option, Home/End (non-filterable), Enter selects, Escape closes, Tab closes; `aria-activedescendant` points at the active option.
  - `ChangeSelect` fires only when the user picks an option and `SearchSelect` only when the user types; both now carry a `detail` (`{ value, label }` / `{ query }`) — additive.
  - `variant="number"` + filterable uses `<input type="text" inputmode="numeric">` with digit filtering, which removes the `aria-allowed-role` violation.
  - An option with `selected: true` sets the initial `value` without dispatching `ChangeSelect`.
- **ds-select-option**: no event on mount, no list bullets, invalid `//` CSS comment removed, new reflected `active` prop used for the highlighted option (additive).
- **ds-modal**: the jsdom fallback around `showModal()`/`close()` is removed (every supported browser has them).
- **Unit tests in a real browser**: the shared Vitest config (`packages/config/vitest.config.js`) runs every package's specs in Chrome through `@vitest/browser-playwright`, like the story tests. `Button.test.ts` is rewritten without `@open-wc/testing`; `@open-wc/testing` leaves the workspace and `jsdom` leaves the catalog and every component package (it stays a root devDependency of `scripts/generate-cem.mjs`).
- **Play functions** for the interactive states that still lack one: Checkbox (indeterminate → checked), Select (arrow keys, Escape, filter with no results), Alert (close), Modal (Escape and focus inside the dialog).
- **TypeScript `strict: true`** in `packages/config/tsconfig.base.json` for every package, with `strictFunctionTypes: false` documented as an Atomico 1 limitation (the `c()` signature rejects typed props under it; revisit with Atomico 2).

No **BREAKING** changes. Behaviour changes, all bug fixes: `ChangeSelect`/`SearchSelect` no longer fire on mount; `placeholder` keeps the value the consumer set.

## Capabilities

### New Capabilities

- `select-combobox`: behaviour of ds-select and ds-select-option — selection state, events and their timing, keyboard interaction, ARIA attributes, list positioning, numeric variant.
- `component-test-baseline`: what every component package must meet for tests and types — unit specs run in a real browser, interactive stories have play functions, TypeScript strict passes.

### Modified Capabilities

(none: the existing specs cover tokens, dark mode and type scale, which this change does not touch)

## Impact

- **Packages**:
  - `@karinmelissa/ds-select`: minor, because of the additive event `detail` and the `active` prop on ds-select-option.
  - `@karinmelissa/ds-modal`: patch.
  - `@karinmelissa/ds-input`, `ds-alert`, `ds-button`: patch (strict typing fixes, no behaviour change).
- **Accessibility**: ds-select gains full keyboard operation and `aria-activedescendant`; the axe `aria-allowed-role` debt is removed from AGENTS.md. No contrast changes.
- **Tooling**: `packages/config` (Vitest and tsconfig), the root catalog (drops `jsdom` and `@open-wc/testing`; adds `@vitest/browser`, `@vitest/browser-playwright` and `playwright`), CI runtime (unit tests now start Chrome per package; Chrome is preinstalled on `ubuntu-latest`).
- **Docs**: AGENTS.md known-debt list, component-creation-guide (tests run in the browser), regenerated README API sections.

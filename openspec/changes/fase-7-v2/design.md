## Context

Seven component packages (`ds-button`, `ds-checkbox`, `ds-chip`, `ds-input`, `ds-select`, `ds-alert`, `ds-modal`) are on Atomico 1.79 with `@atomico/exports` 1 (React, Preact and Vue wrappers) and `@atomico/hooks` 4. Phase 6 left `strictFunctionTypes: false` because of Atomico 1's `c()` typing, and the unit tests already run in Chrome (Vitest browser mode), so Constructable Stylesheets — which Atomico 2 uses for `styles` — are no longer a blocker. Consumers today: the Storybook in this repo; the packages are published to GitHub Packages.

Findings from a spike on ds-checkbox (Atomico 2.2.0):
- `c(view, { props, styles, form })` replaces `Component.props`/`Component.styles`. Props are inferred from the config, so `Props<>`/`Host<>` go away; the component compiles with full `strict` (including `strictFunctionTypes`).
- A default `value` is called as a function (`defaultValue.call(...)`); literal defaults such as `value: ''` or `value: false` are ignored, so every default becomes a function.
- `atomico` no longer exports `html`. And `createElement`/`h` in 2.2.0 drops positional children (`h(type, props, child)` computes `children` but never stores it; the JSX runtime is unaffected because it passes `props.children`). As a result `fixture` from `atomico/test-dom`, which wraps with `h("host", null, vnode)`, renders nothing.
- `@atomico/hooks` 4 pulls sub-packages that peer-depend on `atomico@^1.75`; `useSlot` is now in `atomico` core.
- `@atomico/exports` 2 generates React wrappers only (`@atomico/react` 3). `@atomico/react` 3.1.0-beta logs `Rendering Wrapper for:` on every render, depends on `react@latest` and `@types/react@latest`, and its wrapper is `createElement(tagName, props)`, which React 19 does natively.
- `@atomico/storybook` 2.6 reads `Element.props`, still exposed by Atomico 2 as a static getter.

## Goals / Non-Goals

**Goals:**
- Every package on Atomico 2.2 with full TypeScript `strict`.
- ds-input, ds-checkbox and ds-select take part in native forms.
- One event naming convention, without breaking 1.x listeners during 2.x.
- No dependency on a prerelease or on Atomico 1-only packages.

**Non-Goals:**
- Migrating components to the v2 semantic tokens and fixing contrast (phase 8).
- New components or visual changes.
- Server-side rendering.

## Decisions

### Component shape
`export const X = c((props) => …, { props: XT, styles: [...], form?: true })`, keeping `XT` in `<Name>.type.ts`, defaults as functions (`value: (): string => ''`). The named function plus `X.props = …` pattern is gone: the view's props are typed from the config. `useEvent`, `useProp`, `useRef`, `useState`, `useEffect` stay the same.
*Alternative*: event props with `event()` (typed JSX events). Rejected for now: the event name would be the prop name (`'ds-change'` as a prop key) and dual dispatch for the deprecated names would need two props per event.

### Test and story templates
`packages/config` gains `html` (htm bound to an `h` that moves positional children into `props.children`) and `test-dom` (`fixture` with the same contract as Atomico's: one container per test, reused within a test, removed after it). Specs change only their imports; stories import `html` from the same helper. Both helpers note the Atomico 2.2.0 `h` defect so they can be dropped when it is fixed upstream.
*Alternative*: rewrite every spec and story to JSX. Rejected: a large mechanical diff that hides the real changes of this release.

### No wrappers; `./jsx` types instead
`build:exports` runs without `--wrappers`; the `./react`, `./preact`, `./vue` subpaths and the wrapper peers leave every package. A new script, `scripts/generate-jsx-types.mjs`, runs in `build-all` after the CEM and writes `types/jsx.d.ts` per package: for each tag, an entry in React's `JSX.IntrinsicElements` with its properties (camelCase, as React 19 assigns properties on custom elements), `class`, `children`, and `on<event>` handlers typed with the event's `detail`. It is exported as `./jsx` and is opt-in (`import type {} from '@karinmelissa/ds-button/jsx'`), so packages do not depend on `@types/react`.
*Alternative*: keep `@atomico/react` 3 beta. Rejected by the owner: console output in consumers, `latest` dependencies, no value over React 19.

### Form association
`form: true` on ds-input, ds-checkbox and ds-select, using `useInternals`, `useFormReset` and `useFormDisabled` from Atomico:
- Value: `internals.setFormValue(...)` in an effect on the value (checkbox: `value` while checked, `null` otherwise; select: `value` or `null` when empty; input: the text).
- Reset: each component captures its initial value on first render and restores it on `formResetCallback`.
- Disabled: a disabled ancestor `<fieldset>` disables the control (effective disabled = prop OR fieldset).
- Validity: ds-input mirrors the inner `<input>`'s `validity` and `validationMessage` with the inner input as anchor; ds-checkbox and ds-select set `valueMissing` when `required` and empty, anchored to their focusable element. `useFormValidity` is not used: it defers reporting until the args change, which hides `valueMissing` on the first submit.
- ds-input loses its `form` prop (typed `HTMLFormElement`, unusable as an attribute); the native `form` attribute works on form-associated elements. ds-select gains `name`; ds-checkbox gains `required`, and its default `value` becomes `'on'`, like a native checkbox.

### Events
`ds-<verb>`, `bubbles: true`, `composed: true`, same `detail` as today:

| Component | 2.0 name | 1.x name (deprecated, still dispatched) | detail |
|---|---|---|---|
| ds-checkbox | `ds-change` | `ChangeCheckbox` | `{ checked, value, name }` |
| ds-chip | `ds-click` | `ClickChip` | `{ selected }` (new: 1.x had no detail) |
| ds-input | `ds-input` / `ds-change` | `OnInput` / `OnChange` | the text |
| ds-select | `ds-change` / `ds-search` | `ChangeSelect` / `SearchSelect` | `{ value, label }` / `{ query }` |
| ds-select-option | `ds-option-click` | `OptionClick` | — |
| ds-alert | `ds-close` | `CloseAlert` | — |
| ds-modal | `ds-close` | `CloseModal` | — |

The new name is dispatched first, then the old one, from the same handler. The CEM lists both, the old one with a deprecation note. ds-input's `OnInput`/`OnChange` today use `bubbles: !disabled`; both names now bubble (a disabled input does not dispatch at all).
*Alternative*: rename without aliases. Rejected by the owner: listeners would break silently.

### Tooling
- `tsconfig.base.json`: remove `strictFunctionTypes: false` and its comment.
- `scripts/prune-exports.cjs`: no wrapper peers to restore; it writes the canonical `exports` with `./jsx` added.
- `scripts/clean-build.mjs`: still removes a leftover `wrapper/`.
- `scripts/create-component.mjs`, `component-architecture.md`, `component-creation-guide.md`, AGENTS.md: new component shape, events and form guidance; the "Atomico 2 deferred" known debt entry goes.
- `check-components.mjs`: the contract checks `c(..., { props` instead of `.props =`, and `ds-` event names.

## Risks / Trade-offs

- [Consumers of `./react`, `./preact`, `./vue` break] → 2.0.0 major with a migration section in each changeset: use the tag directly (React 19, Vue, Preact) and `./jsx` for types. React 18 users lose typed props/events through the wrapper; React 18 also sets attributes, not properties, on custom elements, so array props (`options` of ds-select) must be set through a ref there.
- [Atomico 2.2.0 `h` defect] → contained in `packages/config` helpers used only by specs and stories; components use JSX. Reported in the PR to be raised upstream.
- [`@atomico/storybook` written for Atomico 1] → only its `define()` (argTypes) is used; its decorator rendered nothing under Atomico 2 (the `h` defect) and is replaced by `.storybook/atomico-decorator.js`, which renders through the `packages/config` `h` and emits the docs snippet.
- [Atomico 2.2.0 core `useSlot` throws when its slot is not rendered] → found in the ds-alert Hidden story; ds-alert reads `assignedElements()` of the slot on demand (on `slotchange` and when `type`/`open` change) instead. Covered by a regression spec. Reported in the PR to be raised upstream.
- [`@atomico/exports` 2 peer-depends on `@atomico/react`] → pnpm auto-installs `@atomico/react` 2.7.9 (which peers `atomico@^1`) in the dev tree and prints a peer warning on install. Dev-only: no published package depends on it, and `check-components.mjs` fails if a wrapper peer reaches a package.json.
- [Form-associated elements and `jsdom`] → `generate-cem.mjs` loads the built components in jsdom, which lacks `attachInternals`; `useInternals` runs only on render, which the CEM script does not trigger. Verified by running `pnpm run cem`.
- [Two events per action during 2.x] → documented; listeners for one name are unaffected by the other.

## Migration Plan

1. Merge #24 and #25 first; this branch stacks on #25.
2. Release all seven packages as 2.0.0 together (changesets, one per package with the migration notes).
3. Rollback: consumers pin `^1`; the 1.x line keeps working because nothing is unpublished.

## Open Questions

(none: wrappers, event names and aliases were decided by the owner on 2026-12-04)

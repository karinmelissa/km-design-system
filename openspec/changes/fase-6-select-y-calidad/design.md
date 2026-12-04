## Context

ds-select (`packages/atoms/ds-select`) is ~290 lines in `Select.tsx` plus ~140 in `hooks.ts`. Its list position is computed in JS by `useSelectDropdownNewPositionHook`, an `async` function that is called on every render and chained with `.then(setPosition)`. That costs a microtask and an extra render per render, and keeps two copies of the position state. The chosen option is stored by overwriting the public `placeholder` prop. `ChangeSelect` and `SearchSelect` fire from effects keyed on `value` and on the search query, so they also fire on mount. Enter picks the first option whose text *contains* the query. There is no arrow-key navigation.

Unit specs use `fixture` from `atomico/test-dom` (and `@open-wc/testing` in one file) under jsdom. Story tests already run in Chrome through `@storybook/addon-vitest` and `@vitest/browser-playwright` (root `vitest.config.ts`), so the browser toolchain is installed.

The reference components are ds-checkbox (atom) and ds-alert (molecule). The public API stays unchanged until the 2.0 release (phase 7).

## Goals / Non-Goals

**Goals:**
- A ds-select whose state is derived and synchronous, keyboard-complete per the APG combobox pattern, with positioning done by CSS.
- One test environment (Chrome) for unit and story tests; jsdom and @open-wc gone.
- `strict` TypeScript in every package.
- Play functions on every interactive state listed in the spec.

**Non-Goals:**
- Renaming events, props or attributes, or changing defaults (`ariaLabel="select"`, `placeholder="Placeholder"`). Those belong to the 2.0 contract (phase 7).
- Form association (`ElementInternals`), which needs Atomico 2.
- Migrating ds-select to v2 semantic tokens or changing its visuals (phase 8).
- Type-ahead by first letter on a non-filterable select (APG lists it as optional).

## Decisions

### 1. Derive the chosen option instead of storing it
`const chosen = options.find(o => o.value === value)` on every render. The combobox shows `chosen?.label`. When filterable and closed, the placeholder attribute shows `chosen?.label ?? placeholder`, which matches what users see today. The only internal state left is `query`, the active option index and `isOpen` (already a public prop).
*Alternative*: keep a `selectedLabel` state synced from `value`. Rejected: one more source of truth to keep in sync, which is how the `placeholder` bug started.

### 2. Dispatch events from handlers, not effects
`pick(option)` sets `value`, closes, and dispatches `ChangeSelect` with `{ value, label }` when the value changed. `onInput` sets the query and dispatches `SearchSelect` with `{ query }`. A value set by the consumer, or derived from `options[].selected` on mount, never dispatches.
*Alternative*: keep the effects and skip the first run. Rejected: effects also fire when the consumer changes `value`, which is not a user action.

### 3. Top-layer popover plus CSS anchor positioning, with a fallback
The `<ul role="listbox">` gets `popover="manual"`. The component calls `showPopover()` and `hidePopover()` from an effect on `isOpen`. The combobox wrapper declares `anchor-name: --ds-select-anchor`. The list uses `position-anchor`, `position-area: block-end span-inline-end`, a width equal to the anchor's, and `position-try-fallbacks: flip-block`. The list sits in the top layer, so its containing block is the viewport: flipping is measured against the viewport, and the list is never clipped by an `overflow: hidden` ancestor or a `<ds-modal>`. Anchor names are tree-scoped, and the anchor and the list share the shadow root, so several selects on one page do not collide.

Fallback, chosen once with `CSS.supports('anchor-name', '--a')`: no `popover` attribute, and the list is `position: absolute; top: 100%` inside the host, as today but without flipping.

`popover="manual"` is used instead of `auto` because `auto`'s light dismiss closes on the combobox's own pointerdown, and the click that follows would reopen the list. Outside clicks keep the existing document listener (fixed in phase 5); Escape is handled by the keydown handler.

*Alternatives*: keep the JS measurement. Rejected: it is the source of the async hook and of the duplicated state. Using a third-party floating library such as Floating UI was also rejected: a runtime dependency for something the platform now does.

### 4. Active option and aria-activedescendant
`activeIndex` is state that resets when the list opens: to the chosen option, or to the first or last option depending on the key. Each `<ds-select-option>` gets `id="ds-select-option-<index>"` and `active` when it is active. The combobox sets `aria-activedescendant` while the list is open. The id is resolved inside the shared shadow root. `scrollIntoView({ block: 'nearest' })` keeps the active option visible. Options get `mousedown` `preventDefault()`, so clicking them never takes focus away from the combobox.

### 5. Numeric variant without `type="number"`
`<input type="text" inputmode="numeric" pattern="[0-9]*">`. `beforeinput` rejects any inserted text that is not digits, and rejects the insertion when the resulting number is larger than the largest option. This keeps the old behaviour, which blocked `e` and the maximum, and makes `role="combobox"` valid for axe.

### 6. Unit tests in Chrome through the shared config
`packages/config/vitest.config.js` switches from `environment: "jsdom"` to `browser: { enabled: true, headless: true, provider: playwright({ launchOptions: { channel: "chrome" } }), instances: [{ browser: "chromium" }] }`, as the story tests already do. Coverage stays on `@vitest/coverage-v8`, which supports Chromium in browser mode. `atomico/test-dom`'s `fixture` works in a real document, so most specs need no change. Specs that relied on jsdom quirks are adjusted, for example the Alert note about jsdom 31 and the Modal attribute fallback. `Button.test.ts` moves from `@open-wc/testing` to `atomico/test-dom`.
*Alternative*: Playwright component testing. Rejected: a second runner, while Vitest browser mode is already in the repo.

### 7. `strict: true` with `strictFunctionTypes: false`
Atomico 1 types `c()` as accepting `(props: FillObject) => Host`. Under `strictFunctionTypes`, a component whose parameter is typed with `Props<typeof X.props>` is rejected, in every package. With that single flag off, 7 errors remain outside ds-select (implicit `any` and string indexes), and the rewrite removes ds-select's 17. The flag lives in the shared base config with a comment, so no package can relax strictness on its own.
*Alternative*: type every component as `(props: any)`. Rejected: it loses the prop types that `strictFunctionTypes` was protecting in the first place.

## Risks / Trade-offs

- **[Risk]** Anchor positioning is newer than Popover. The fallback keeps today's behaviour, except that the list does not flip. → Mitigation: one `CSS.supports` check, and the fallback path is covered by a unit test that forces it.
- **[Risk]** The top-layer list renders outside the host's stacking context, so a consumer's `z-index` rules on `ds-select` no longer affect it. → Mitigation: this is the purpose of the change. Documented in the changeset.
- **[Risk]** Browser-mode unit tests are slower: one Chrome per package. → Mitigation: the packages already run in parallel under `pnpm -r`. Accept the cost, measured in the PR.
- **[Risk]** Behaviour changes that a consumer might rely on: no `ChangeSelect` or `SearchSelect` on mount, and `placeholder` no longer echoes the chosen label. → Mitigation: both are listed as fixes in the changeset, as a minor bump together with the additive `detail`.
- **[Trade-off]** `strictFunctionTypes` stays off until Atomico 2.

## Migration Plan

1. Land behind the phase 5 PR (stacked branch); there is no runtime flag.
2. The changeset bumps `ds-select` minor and the rest patch.
3. Rollback: revert the PR. There are no data or storage changes.

## Open Questions

- Should Escape on a closed filterable select also clear the chosen value (APG optional behaviour)? Proposed: no, to avoid destructive keys. Revisit in phase 7.

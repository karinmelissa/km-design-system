## 1. Unit tests in the browser

- [x] 1.1 Switch `packages/config/vitest.config.js` to Vitest browser mode (Playwright, Chrome channel, headless), keeping coverage and thresholds
- [x] 1.2 Run every package's specs in Chrome and fix the ones that relied on jsdom (Alert jsdom note, Modal attribute fallback)
- [x] 1.3 Rewrite `ds-button/src/components/Button.test.ts` with `atomico/test-dom` instead of `@open-wc/testing`
- [x] 1.4 Remove `jsdom` and `@open-wc/testing` from the catalog, the root and every package; `pnpm install`
- [x] 1.5 Remove the `showModal()`/`close()` fallback from ds-modal and assert on the real dialog in its spec

## 2. ds-select rewrite

- [x] 2.1 Derive the chosen option from `value` + `options`; stop writing `placeholder`; initial value from `options[].selected` without events
- [x] 2.2 Dispatch `ChangeSelect` (`{ value, label }`) and `SearchSelect` (`{ query }`) from handlers only
- [x] 2.3 Keyboard per the APG combobox table, `activeIndex` state, `aria-activedescendant`, `active` on the option, focus kept on the combobox
- [x] 2.4 List as a `popover="manual"` anchored with CSS anchor positioning and `flip-block`; absolute fallback without anchor support; remove the position helpers from `hooks.ts` (it keeps only `useClickListenerEffect`, so the `./components/hooks` export still resolves)
- [x] 2.5 Numeric variant: `type="text" inputmode="numeric"`, digits only, maximum from the options
- [x] 2.6 ds-select-option: no event on mount, `active` prop, no bullets, remove the invalid `//` CSS comment, `mousedown` keeps focus
- [x] 2.7 Update `Select.spec.tsx` to the spec scenarios (events, keyboard, outside click, positioning, numeric variant, fallback path)

## 3. Stories

- [x] 3.1 Select: play functions for keyboard pick, Escape, filter without results; filterable number story without axe violations
- [x] 3.2 Checkbox: play for indeterminate → checked
- [x] 3.3 Alert: play for the close button
- [x] 3.4 Modal: play for Escape and focus inside the open dialog

## 4. TypeScript strict

- [x] 4.1 `strict: true` and documented `strictFunctionTypes: false` in `packages/config/tsconfig.base.json`
- [x] 4.2 Fix the remaining strict errors in ds-button, ds-input and ds-alert
- [x] 4.3 `pnpm run typecheck` passes with 0 errors

## 5. Docs and release

- [x] 5.1 AGENTS.md: remove the `aria-allowed-role` known debt; component-creation-guide: unit tests run in Chrome
- [x] 5.2 Changesets: ds-select minor; ds-modal, ds-button, ds-input, ds-alert patch
- [x] 5.3 `pnpm run build-all`, `pnpm run docs`, `check:tokens`, `check:components`, `docs:check`, lint, typecheck, `test-all`, `test:stories`, `storybook build`

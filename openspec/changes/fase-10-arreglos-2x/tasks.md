## 1. Formatting and line endings

- [x] 1.1 Add `prettier` to the root devDependencies, `.prettierrc.json` (`printWidth: 100`), `.prettierignore`, `.editorconfig` and `.gitattributes` (`* text=auto eol=lf`)
- [x] 1.2 Add `format` and `format:check` scripts, Prettier in lint-staged and a "Formatting" step in CI
- [x] 1.3 Commit the tooling; then run `pnpm run format` and `git add --renormalize .` in a formatting-only commit; check that style files and stories render the same (lint, typecheck, test-all)
- [x] 1.4 Add the formatting commit to `.git-blame-ignore-revs` and mention it in the README

## 2. ds-button form actions

- [x] 2.1 Move the props to `Button.type.ts` with the new `type` prop; make the element form-associated (`form: true`) and follow a disabled fieldset (`useFormDisabled`)
- [x] 2.2 On click of the inner element: `type="submit"` → `internals.form?.requestSubmit()`, `type="reset"` → `internals.form?.reset()`, nothing when disabled, loading or fieldset-disabled
- [x] 2.3 Disabled or loading link: no `href`, `role="link"`, `aria-disabled="true"`, `tabindex="-1"`
- [x] 2.4 Loading: spinner `aria-hidden`, label kept and visually hidden; remove the debt line from AGENTS.md
- [x] 2.5 Rename `Button.test.ts` to `Button.spec.tsx` and add specs: default type does not submit, submit, validation blocks submit, reset, loading/disabled do not submit, fieldset, disabled link, name while loading
- [x] 2.6 Stories: "In a form" (submit and reset with a play function reading FormData), disabled link, loading name

## 3. ds-input HTML types and native input event

- [ ] 3.1 Fix `InputModeType`, `AutocompleteMode`, `autocapitalize` and `type` unions in `types.ts`/`Input.type.ts`
- [ ] 3.2 Stop calling `stopPropagation`/`stopImmediatePropagation` in the input and change handlers
- [ ] 3.3 Specs: native `input` reaches a parent once with the host as target; `type="email"` reports `typeMismatch`; extend `scripts/jsx-types-check` with the valid values
- [ ] 3.4 Story: email field

## 4. Text props and alert type

- [ ] 4.1 ds-alert `closeLabel`, ds-modal `closeLabel` (moving Modal props to `Modal.type.ts`), ds-input `showPasswordLabel`/`hidePasswordLabel`, ds-checkbox and ds-select `requiredMessage`, with the current Spanish defaults
- [ ] 4.2 ds-alert renders an unknown `type` as `info`
- [ ] 4.3 Specs for each new prop (default and custom value) and for the alert fallback; story args for the new props
- [ ] 4.4 AGENTS.md: rule "every built-in text is a prop; 2.x defaults are Spanish"

## 5. Release and checks

- [ ] 5.1 Changesets (minor: ds-button, ds-input, ds-alert, ds-modal, ds-checkbox, ds-select)
- [ ] 5.2 `pnpm run build-all`, `pnpm run docs` and commit README API sections and `llms.txt`
- [ ] 5.3 lint, typecheck, format:check, test-all, test:stories, check:components, check:tokens, check:contrast, check:jsx-types, docs:check

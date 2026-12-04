---
"@karinmelissa/ds-select": major
---

2.0: Atomico 2, `ds-*` events and no framework wrappers.

**Removed:** the `./react`, `./preact` and `./vue` wrapper exports and the `@atomico/react`/`@atomico/vue` peers. Use the tag directly (React 19, Vue, Preact render custom elements natively) and import `@karinmelissa/ds-select/jsx` for typed React 19 JSX. React 18 sets attributes, not properties, and ignores custom events on custom elements: use a `ref` there.

**Runtime:** Atomico 2 (`atomico ^2.2.0`); `@atomico/hooks` is no longer a dependency.

**Form-associated:** new `name` prop; the selected value goes into `FormData`; `form.reset()` restores the initial value; a disabled `<fieldset>` disables it; `required` sets `valueMissing`.

**Breaking:** `label` defaults to `""` instead of `null`.

**Events:** `ds-change` and `ds-search` on `<ds-select>`, `ds-option-click` on `<ds-select-option>`. `ChangeSelect`, `SearchSelect` and `OptionClick` are still dispatched right after, deprecated; removed in 3.0.

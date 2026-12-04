---
"@karinmelissa/ds-checkbox": major
---

2.0: Atomico 2, `ds-*` events and no framework wrappers.

**Removed:** the `./react`, `./preact` and `./vue` wrapper exports and the `@atomico/react`/`@atomico/vue` peers. Use the tag directly (React 19, Vue, Preact render custom elements natively) and import `@karinmelissa/ds-checkbox/jsx` for typed React 19 JSX. React 18 sets attributes, not properties, and ignores custom events on custom elements: use a `ref` there.

**Runtime:** Atomico 2 (`atomico ^2.2.0`); `@atomico/hooks` is no longer a dependency.

**Form-associated:** with a `name`, the checked value goes into `FormData`; `form.reset()` restores the initial state; a disabled `<fieldset>` disables it; new `required` prop (`valueMissing` validity). `value` now defaults to `"on"`, like a native checkbox. The host exposes `form`, `validity`, `validationMessage`, `willValidate`, `checkValidity()` and `reportValidity()`.

**Events:** `ds-change` with `detail: { checked, value, name }`. `ChangeCheckbox` is still dispatched right after, deprecated; removed in 3.0.

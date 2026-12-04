---
"@karinmelissa/ds-input": major
---

2.0: Atomico 2, `ds-*` events and no framework wrappers.

**Removed:** the `./react`, `./preact` and `./vue` wrapper exports and the `@atomico/react`/`@atomico/vue` peers. Use the tag directly (React 19, Vue, Preact render custom elements natively) and import `@karinmelissa/ds-input/jsx` for typed React 19 JSX. React 18 sets attributes, not properties, and ignores custom events on custom elements: use a `ref` there.

**Runtime:** Atomico 2 (`atomico ^2.2.0`); `@atomico/hooks` is no longer a dependency.

**Form-associated:** the value goes into `FormData` under `name`; `form.reset()` restores the initial value; a disabled `<fieldset>` disables it; the inner field validity (`required`, `type="email"`, `pattern`…) is mirrored on the host (`validity`, `checkValidity()`…).

**Breaking:** the `form` prop is removed. To associate with a form outside the element, use the native `form="<form id>"` attribute, which form-associated elements support.

**Events:** `ds-input` and `ds-change`. `OnInput` and `OnChange` are still dispatched right after, deprecated; removed in 3.0.

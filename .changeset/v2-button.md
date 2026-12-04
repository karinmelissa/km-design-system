---
"@karinmelissa/ds-button": major
---

2.0: Atomico 2, `ds-*` events and no framework wrappers.

**Removed:** the `./react`, `./preact` and `./vue` wrapper exports and the `@atomico/react`/`@atomico/vue` peers. Use the tag directly (React 19, Vue, Preact render custom elements natively) and import `@karinmelissa/ds-button/jsx` for typed React 19 JSX. React 18 sets attributes, not properties, and ignores custom events on custom elements: use a `ref` there.

**Runtime:** Atomico 2 (`atomico ^2.2.0`); `@atomico/hooks` is no longer a dependency.

No API change beyond the above.

# Migrating from 1.x to 2.0

2.0 is a major release of every component package (`ds-alert`, `ds-button`, `ds-checkbox`,
`ds-chip`, `ds-input`, `ds-modal`, `ds-select`). It also adds `ds-icon` (0.1.0) and a minor
release of `ds-tokens` (1.3.0). The full list of changes is in each package's `CHANGELOG.md`; this page
covers what you have to change in your code.

## 1. Update the packages together

Every component now depends on `atomico ^2.2.0` and most depend on `@karinmelissa/ds-icon`.
Mixing 1.x and 2.x components loads two Atomico runtimes, so update them all at once:

```bash
pnpm add @karinmelissa/ds-button@^2 @karinmelissa/ds-input@^2 … @karinmelissa/ds-tokens@latest
```

The packages are published to GitHub Packages; your `.npmrc` needs the scope:

```
@karinmelissa:registry=https://npm.pkg.github.com
```

## 2. Framework wrappers are gone

The `./react`, `./preact` and `./vue` exports and the `@atomico/react` / `@atomico/vue` peer
dependencies are removed. Import the element and use its tag:

```diff
- import { Checkbox } from '@karinmelissa/ds-checkbox/react';
- <Checkbox label="Accept" onChangeCheckbox={…} />
+ import '@karinmelissa/ds-checkbox';
+ import type {} from '@karinmelissa/ds-checkbox/jsx'; // typed props and events in React 19
+ <ds-checkbox label="Accept" onds-change={(e) => setAccepted(e.detail.checked)} />
```

- **React 19** renders custom elements natively (properties and custom events).
- **React 18** sets attributes and ignores custom events on custom elements: use a `ref` and
  `addEventListener`, or upgrade to React 19.
- **Vue:** mark the tags as custom elements (`compilerOptions.isCustomElement: (tag) => tag.startsWith('ds-')`)
  and listen with `@ds-change`.
- **Preact:** use the tag directly.

## 3. Listen to the `ds-*` events

Every event is now `ds-<verb>`, bubbles, crosses the shadow boundary and carries a typed `detail`.
The 1.x names are still dispatched right after the new one, so nothing breaks today, but they are
deprecated and **removed in 3.0**.

| Component        | 1.x event        | 2.0 event         | `detail`                               |
| ---------------- | ---------------- | ----------------- | -------------------------------------- |
| ds-alert         | `CloseAlert`     | `ds-close`        | —                                      |
| ds-checkbox      | `ChangeCheckbox` | `ds-change`       | `{ checked, value, name }`             |
| ds-chip          | `ClickChip`      | `ds-click`        | `{ selected }`                         |
| ds-input         | `OnInput`        | `ds-input`        | the text                               |
| ds-input         | `OnChange`       | `ds-change`       | the text                               |
| ds-modal         | `CloseModal`     | `ds-close`        | — (the `onClose` property still works) |
| ds-select        | `ChangeSelect`   | `ds-change`       | `{ value, label }`                     |
| ds-select        | `SearchSelect`   | `ds-search`       | `{ query }`                            |
| ds-select-option | `OptionClick`    | `ds-option-click` | —                                      |

ds-select's events now fire only on user action: they no longer fire on mount, and the change
event fires only when a _different_ option is picked.

## 4. Form fields work inside `<form>`

`ds-input`, `ds-checkbox` and `ds-select` are form-associated: with a `name` they appear in
`FormData`, follow `form.reset()` and a disabled `<fieldset>`, and report `required` validity
(`validity`, `checkValidity()`, `reportValidity()` on the host).

If you copied values out of the components by hand before submitting, you can drop that code.
Specific changes:

- **ds-input:** the `form` prop is removed. To associate a field with a form outside it, use the
  native `form="<form id>"` attribute.
- **ds-checkbox:** `value` defaults to `"on"`, like a native checkbox; new `required` prop.
- **ds-select:** new `name` prop; `label` defaults to `""` instead of `null`.

In 2.0 `ds-button` did not submit or reset its form. Since 2.1 it takes `type="submit"` or
`type="reset"` (default `"button"`, which does nothing in a form), so a `form.requestSubmit()` in
its click handler can go.

## 5. ds-modal is closed by default

`open` now defaults to `false`. A `<ds-modal>` that relied on opening on load needs the attribute:

```diff
- <ds-modal title="Terms">…</ds-modal>
+ <ds-modal open title="Terms">…</ds-modal>
```

The `./modal.styles` export is removed (it was empty).

## 6. Colours come from the semantic roles

Components read the `--ds-color-*` roles instead of palette steps, so the brand themes and dark
mode apply to them, and every text/background pair meets WCAG AA. Load one theme stylesheet from
`ds-tokens`; it holds the palette, the roles and the dark mode (`data-mode="dark"` on any
ancestor, or the system preference):

```js
import "@karinmelissa/ds-tokens/theme1Css"; // or theme2Css … theme4Css, through your bundler's CSS support
```

Visible differences: primary buttons, links and focus rings are darker (`--ds-color-action` moved
from primary-600 to 700), secondary text is darker, and the error/info alert icons were swapped to
match their meaning. Component token names (`--ds-button--*`, `--ds-chips-*`…) do not change; if
you overrode a primitive such as `--ds-primary-color-600` to restyle a component, override the
role (`--ds-color-action`) or the component token instead.

## 7. Icons

The SVGs inside the components are now `<ds-icon>` elements painted with `currentColor`. Icons
follow the text colour of their context; set `--ds-icon--color` to change them.

## Checklist

- [ ] All `@karinmelissa/ds-*` packages updated together; `.npmrc` has the scope.
- [ ] No imports from `/react`, `/preact` or `/vue`.
- [ ] Listeners moved to `ds-*` events (the old names stop in 3.0).
- [ ] `open` added to modals that must start open.
- [ ] One theme stylesheet loaded; primitive overrides moved to roles.
- [ ] ds-input: no `form` prop.

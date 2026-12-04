# @karinmelissa/ds-input

## 2.0.0

### Major Changes

- 9ee4cfe: 2.0: Atomico 2, `ds-*` events and no framework wrappers.
  
  **Removed:** the `./react`, `./preact` and `./vue` wrapper exports and the `@atomico/react`/`@atomico/vue` peers. Use the tag directly (React 19, Vue, Preact render custom elements natively) and import `@karinmelissa/ds-input/jsx` for typed React 19 JSX. React 18 sets attributes, not properties, and ignores custom events on custom elements: use a `ref` there.
  
  **Runtime:** Atomico 2 (`atomico ^2.2.0`); `@atomico/hooks` is no longer a dependency.
  
  **Form-associated:** the value goes into `FormData` under `name`; `form.reset()` restores the initial value; a disabled `<fieldset>` disables it; the inner field validity (`required`, `type="email"`, `pattern`…) is mirrored on the host (`validity`, `checkValidity()`…).
  
  **Breaking:** the `form` prop is removed. To associate with a form outside the element, use the native `form="<form id>"` attribute, which form-associated elements support.
  
  **Events:** `ds-input` and `ds-change`. `OnInput` and `OnChange` are still dispatched right after, deprecated; removed in 3.0.

### Minor Changes

- c1d168a: Colours come from the semantic roles (`--ds-color-*`) instead of primitive palette steps and hex values, so all four themes and dark mode apply, and text meets WCAG AA. Component token names do not change; their default values do (a visual change).
  
  Placeholder, helper and icons use `--ds-color-text-secondary`; the border `--ds-color-border-control`; the focus outline of the password toggle `--ds-color-focus-ring` (it was nearly invisible). The helper text stays readable when the field is disabled. New token `--ds-input-helper-color-disabled`. The show/hide password icons are `<ds-icon>`. Adds a dependency on `@karinmelissa/ds-icon`.

### Patch Changes

- a0b0265: Las peer dependencies opcionales de los wrappers declaran rangos compatibles (`@atomico/react ^2.0.0`, `@atomico/vue ^0.3.0`) en lugar de `*`. Limpieza interna sin cambios de comportamiento (código muerto en ds-alert, campos de npm en ds-tokens).
- a55756c: Tipos corregidos para TypeScript `strict` (handlers de eventos y mapas de tokens). Sin cambios de comportamiento.
- a0b0265: Corrige custom properties que apuntaban a tokens inexistentes y por eso no tenían efecto:
  
  - ds-button: el borde en hover y en active ahora usa `--ds-button--border-color-hover` y `--ds-button--border-color-active` (antes caía al color del texto). Se quitan variables internas sin uso (`--padding-*`, `--min-height`, `--font-family`).
  - ds-chip: el anillo de foco con teclado vuelve a verse (rol v2 `--ds-color-focus-ring`, con `--ds-primary-color-700` como respaldo).
  - ds-checkbox: interlineado de la etiqueta de 20px.
  - ds-input: peso de fuente `--ds-globals-font-weight-regular-400`.
- Updated dependencies [c1d168a]
  - @karinmelissa/ds-icon@0.1.0

## 1.1.1

### Patch Changes

- 9465512: The README of every package has an API section (properties, attributes, events, slots and CSS custom properties) generated from `custom-elements.json`, and the package description says what the component does and which events it emits.

## 1.1.0

### Minor Changes

- 51e4355: Every package now ships a Custom Elements Manifest (`custom-elements.json`, schema 2.1, referenced by the `customElements` field) with each element's attributes, properties, defaults, events, slots and CSS custom properties. IDEs, Storybook and AI tools can read the real API of the components. The outdated manifests of `ds-button` and `ds-modal` (old VS Code format describing props that no longer exist) are replaced.
- 2b9fdb4: Package hygiene:

  - `exports` only list files that are actually published; stale `./dist/*`, `index2` and test entries were removed, and the `ds-modal` `./components/Modal` path now matches the real file name (it failed on case-sensitive file systems).
  - Every package declares `files`, so only `lib`, `types` and `wrapper` are published.
  - `ds-chip`, `ds-input`, `ds-select`, `ds-alert` and `ds-modal` now declare `"type": "module"` (they already shipped ESM).
  - `ds-tokens` now publishes the `v2/` token files it exports; the `./jsTokens` export, whose file was never generated, was removed.
  - `ds-alert`: fixed the `--ds-globals-color-neutrals-20` token name in the source (font and close icon colours).
  - `ds-input`: `value` is no longer reflected as a host attribute, so typed text (including passwords) is not exposed in the DOM.

- 010be23: Accessibility fixes:

  - `ds-button`: `aria-label` and `name` are forwarded to the inner `<button>`/`<a>`, so icon-only buttons have an accessible name; `aria-busy` is only set while loading.
  - `ds-chip`: operable with Enter and Space, exposes `aria-pressed` and `aria-disabled`, and the close icon is hidden from assistive technology. `ariaLabel` now defaults to empty, so the visible text is used as the name (it used to be announced as "Open chip").
  - `ds-input`: the show/hide password control is a real `<button>` with a label and `aria-pressed`; the input is linked to its label (`aria-labelledby`) and helper text (`aria-describedby`), and gets `aria-invalid` in the error state.
  - `ds-select`: combobox/listbox roles with `aria-expanded`, `aria-controls` and `role="option"`; fixed the `arial-label` typo and duplicated ids; the visible label names the control; Escape closes the list; the filterable input uses `type="text"` instead of the invalid `type="select"`.
  - `ds-alert`: `role="alert"` for error/warning and `role="status"` otherwise; the close control is a `<button>` named "Cerrar alerta"; the title is a `<p class="title">` instead of a `<label>`; slotted action buttons are tinted without assuming exactly three buttons with a `variant` attribute.
  - `ds-modal`: rendered with a native `<dialog>` and `showModal()` (backdrop, focus containment, Escape). Closing sets `open` to `false`, dispatches a `CloseModal` event and calls `onClose` if it was set as a property.

### Patch Changes

- 51e4355: Custom elements are only registered if the tag name is still free, so loading a package twice (two copies in a bundle, micro-frontends) no longer throws `NotSupportedError`.

# @karinmelissa/ds-chip

## 4.0.0

### Major Changes

- 0279af7: KM 1.0: the chip takes the KM style. Mono 13 px (`--ds-type-label`), 8 × 12 px padding, a `--ds-border-width` line in `border-control` on `surface-raised` and `--ds-radius-control` corners, at least 44 px high. Selected, it fills with `action`, text `on-action`, and shows a leading 16 px `check` line icon (hidden from assistive technology: `aria-pressed` carries the state); hover and press use `surface-band` / `surface-sunken`, or the computed action states when selected. Disabled uses `surface-disabled` and `text-disabled`. Focus: a 2 px `focus-ring` outline offset by 2 px.
  
  **Breaking:**
  
  - The selected chip no longer shows a trailing close icon (it read as "remove" without removing); a custom `icon` slot is hidden while selected, replaced by the check.
  - The public CSS API is now `--ds-chip--background`, `-color`, `-border-color`, `-background-selected`, `-color-selected` and `-radius`. Removed: `--ds-chip--background-hover`, `-background-pressed`, `-background-selected-hover`, `-background-disabled`, every `--ds-chip--label-*`, `-icon-color*`, `-skip-color*` and `-border-primary-focused`.

### Patch Changes

- Updated dependencies [0279af7]
  - @karinmelissa/ds-icon@1.0.0

## 3.0.0

### Major Changes

- c122b47: 3.0: one public API. See docs/migration-3.0.md, which comes with a codemod (scripts/codemod-3.0.mjs).
  
  - The 1.x event names (`ChangeCheckbox`, `ClickChip`, `OnInput`, `OnChange`, `ChangeSelect`, `SearchSelect`, `OptionClick`, `CloseAlert`, `CloseModal`) are no longer dispatched. Only the `ds-*` events remain.
  - Renamed props: ds-input `helperMessage` → `helperText`; ds-select `error` → `state="error"`; ds-alert `show` → `open`. Removed: ds-input `inputId`, ds-button `name`.
  - Visible texts default to empty: ds-input `label`, `helperText` and `placeholder`; ds-select `placeholder` and `ariaLabel`; ds-modal `title`.
  - Component tokens are `--ds-<name>--*`: `--ds-chips-*` → `--ds-chip--*`, `--ds-input-*` → `--ds-input--*`, `--ds-select-*` → `--ds-select--*`. ds-button no longer declares unprefixed variables on its host.
  - Exports: `.`, `./jsx` and `./custom-elements.json` only.
  - Accessibility:
    - ds-chip is a native `<button>`.
    - ds-input labels its field with `<label for>`, and its outline is no longer announced as a group.
    - ds-checkbox's helper text is its description, not part of its name.
    - ds-modal has no `aria-labelledby` without a `title`.

### Patch Changes

- 046a5ae: Every package declares its license (MIT) and its repository and folder in `package.json`.
- Updated dependencies [046a5ae]
- Updated dependencies [c122b47]
  - @karinmelissa/ds-icon@0.2.0

## 2.0.0

### Major Changes

- 9ee4cfe: 2.0: Atomico 2, `ds-*` events and no framework wrappers.
  
  **Removed:** the `./react`, `./preact` and `./vue` wrapper exports and the `@atomico/react`/`@atomico/vue` peers. Use the tag directly (React 19, Vue, Preact render custom elements natively) and import `@karinmelissa/ds-chip/jsx` for typed React 19 JSX. React 18 sets attributes, not properties, and ignores custom events on custom elements: use a `ref` there.
  
  **Runtime:** Atomico 2 (`atomico ^2.2.0`); `@atomico/hooks` is no longer a dependency.
  
  **Events:** `ds-click` with `detail: { selected }`. `ClickChip` is still dispatched right after (now with the same detail), deprecated; removed in 3.0.

### Minor Changes

- c1d168a: Colours come from the semantic roles (`--ds-color-*`) instead of primitive palette steps and hex values, so all four themes and dark mode apply, and text meets WCAG AA. Component token names do not change; their default values do (a visual change).
  
  New states: default tinted, hover a stronger tint, selected and pressed filled with the action colour (hover was 2.3:1), selected + hover `--ds-color-action-hover`. New token `--ds-chips-background-selected-hover`. The remove icon is `<ds-icon name="close">`. Adds a dependency on `@karinmelissa/ds-icon`.

### Patch Changes

- a0b0265: Las peer dependencies opcionales de los wrappers declaran rangos compatibles (`@atomico/react ^2.0.0`, `@atomico/vue ^0.3.0`) en lugar de `*`. Limpieza interna sin cambios de comportamiento (código muerto en ds-alert, campos de npm en ds-tokens).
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

# @karinmelissa/ds-select

## 4.0.1

### Patch Changes

- fda552a: Built-in texts live in one place: when a text prop is set to an empty string, the component
  falls back to the prop's default from `<Name>.type.ts` instead of a second copy of the text
  in the view. No change in behaviour or in the texts.

## 4.0.0

### Major Changes

- 0279af7: KM 1.0: the select takes KM's field anatomy, shared with ds-input. The label sits above (`--ds-type-field-label`) instead of in the outline notch; the combobox is a 44 px box on `surface-raised` with a `--ds-border-width` line in `border-control` and `--ds-radius-control` corners, the text keeps 40 px clear of the 20 px chevron; the helper text is below (`--ds-type-caption`). The list is `surface-raised` with a `border` line and `--ds-radius-container` corners, options in `--ds-type-body` with `surface-band` on hover. Error colours the border and helper text; disabled (also by a disabled fieldset) uses `surface-disabled` and `text-disabled`; focus draws a 2 px `focus-ring` outline offset by 2 px.
  
  **Breaking:** the public CSS API is now `--ds-select--width`, `-background`, `-border-color`, `-border-width`, `-radius`, `-text-color`, `-label-color`, `-helper-color`, `-list-background` and `-option-background-hover`. Removed: `--ds-select--label-color-disabled`, `-helper-color-disabled`, `-placeholder-color*`, `-input-color*`, `-input-typing-color`, `-input-border-color*` (use `-border-color`), `-input-icon-color*`, `-option-background-color` (use `-list-background`), `-option-background-color-hover` (use `-option-background-hover`), `-options-border-color`, `-options-font` and `-options-scroll-*`. The label is no longer absolutely positioned over the border.

### Patch Changes

- Updated dependencies [0279af7]
- Updated dependencies [0279af7]
  - @karinmelissa/ds-core@1.0.0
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

### Minor Changes

- 7bdd981: Built-in texts are props, so apps can translate them (the defaults stay in Spanish in 2.x): `closeLabel` on ds-alert ("Cerrar alerta") and ds-modal ("Cerrar"), `showPasswordLabel` / `hidePasswordLabel` on ds-input ("Mostrar contraseña" / "Ocultar contraseña"), `requiredMessage` on ds-checkbox ("Marca esta casilla para continuar.") and ds-select ("Selecciona una opción."). ds-alert renders an unknown `type` as `info` instead of losing its colours and icon. The README API and `./jsx` types list the values of union props declared through a type alias (ds-input `type`, `inputMode`, `autocapitalize`, `autocomplete`; ds-alert `type`).

### Patch Changes

- a4106a6: New `@karinmelissa/ds-core` package with the hooks the form-associated components share (`useFormField`, `useFieldsetDisabled`). ds-input, ds-checkbox, ds-select and ds-button now import them from it instead of keeping their own copies. ds-input renders `inputmode` as an attribute, so Firefox keeps the keyboard hint.
- 046a5ae: Every package declares its license (MIT) and its repository and folder in `package.json`.
- Updated dependencies [a4106a6]
- Updated dependencies [046a5ae]
- Updated dependencies [c122b47]
  - @karinmelissa/ds-core@0.1.0
  - @karinmelissa/ds-icon@0.2.0

## 2.0.0

### Major Changes

- 9ee4cfe: 2.0: Atomico 2, `ds-*` events and no framework wrappers.
  
  **Removed:** the `./react`, `./preact` and `./vue` wrapper exports and the `@atomico/react`/`@atomico/vue` peers. Use the tag directly (React 19, Vue, Preact render custom elements natively) and import `@karinmelissa/ds-select/jsx` for typed React 19 JSX. React 18 sets attributes, not properties, and ignores custom events on custom elements: use a `ref` there.
  
  **Runtime:** Atomico 2 (`atomico ^2.2.0`); `@atomico/hooks` is no longer a dependency.
  
  **Form-associated:** new `name` prop; the selected value goes into `FormData`; `form.reset()` restores the initial value; a disabled `<fieldset>` disables it; `required` sets `valueMissing`.
  
  **Breaking:** `label` defaults to `""` instead of `null`.
  
  **Events:** `ds-change` and `ds-search` on `<ds-select>`, `ds-option-click` on `<ds-select-option>`. `ChangeSelect`, `SearchSelect` and `OptionClick` are still dispatched right after, deprecated; removed in 3.0.

### Minor Changes

- c1d168a: Colours come from the semantic roles (`--ds-color-*`) instead of primitive palette steps and hex values, so all four themes and dark mode apply, and text meets WCAG AA. Component token names do not change; their default values do (a visual change).
  
  The value text uses `--ds-color-text-primary` (it was neutrals-10 on white), the chevron `--ds-color-text-secondary` and is a `<ds-icon name="chevron-down">`; the listbox uses `--ds-color-surface-raised` and the option text colour is set. The helper text stays readable when disabled. Adds a dependency on `@karinmelissa/ds-icon`.
- a55756c: ds-select reescrito por dentro siguiendo el patrón combobox de ARIA APG. Las props, atributos y slots no cambian.
  
  - **Teclado**: ArrowDown/ArrowUp abren la lista y mueven la opción activa, Home/End (no filtrable), Enter y Espacio eligen, Escape y Tab cierran. La opción activa se anuncia con `aria-activedescendant` y el foco se queda en el combobox.
  - **Eventos**: `ChangeSelect` se emite solo cuando la persona elige una opción distinta y `SearchSelect` solo cuando escribe; ya no se emiten al montar. Ahora llevan `detail`: `{ value, label }` y `{ query }` (aditivo).
  - **placeholder**: el componente ya no lo sobrescribe con la opción elegida; la etiqueta elegida se deriva de `value` + `options`. Una opción con `selected: true` fija el `value` inicial sin emitir eventos.
  - **Lista**: popover del top layer anclado al combobox con CSS anchor positioning; se abre encima si no hay sitio debajo. En navegadores sin anchor positioning, posición absoluta bajo el combobox. Ya no la recorta un contenedor con `overflow: hidden` ni la tapa un `z-index` del padre.
  - **variant="number" filtrable**: `<input type="text" inputmode="numeric">` que solo acepta dígitos y no supera la opción mayor (antes `<input type="number">` con `role="combobox"`, una violación axe `aria-allowed-role`).
  - **ds-select-option**: no emite `OptionClick` al montar, sin viñetas, nueva prop reflejada `active` (la opción resaltada con el teclado).
  - `./components/hooks` conserva `useClickListenerEffect`; se quitan `useSelectDropdownNewPositionHook` y `generateOptionsWrapperNewPositionObject`, helpers internos de posición que ya no se usan.
  - Cambio visual menor: el combobox abierto mantiene sus esquinas redondeadas.

### Patch Changes

- a0b0265: Las peer dependencies opcionales de los wrappers declaran rangos compatibles (`@atomico/react ^2.0.0`, `@atomico/vue ^0.3.0`) en lugar de `*`. Limpieza interna sin cambios de comportamiento (código muerto en ds-alert, campos de npm en ds-tokens).
- a0b0265: Corrige una fuga de listeners: cada vez que se abría la lista quedaba un listener de `click` en `document` que nunca se quitaba. También corrige el color del thumb del scroll al pasar el mouse, que apuntaba a un token inexistente (`--ds-globals-color-neutrals-200`).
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

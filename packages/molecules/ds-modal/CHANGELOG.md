# @karinmelissa/ds-modal

## 4.0.1

### Patch Changes

- fda552a: Built-in texts live in one place: when a text prop is set to an empty string, the component
  falls back to the prop's default from `<Name>.type.ts` instead of a second copy of the text
  in the view. No change in behaviour or in the texts.

## 4.0.0

### Major Changes

- 0279af7: KM 1.0: the modal takes the KM style.
  
  - **Panel:** `surface-raised` with a `--ds-border-width` line in `border` and `--ds-radius-container` corners, with no shadow. It is at most 520 px wide and keeps a 24 px margin on small screens.
  - **Signature:** the 6 px `--ds-stripe-signature` bar (accent-1, accent-2, accent-3) sits on top.
  - **Header:** the title is in `heading-3`. The close button is a 44 × 44 px icon-only ds-button.
  - **Body:** text is in `body` on `text-secondary`.
  - **Footer:** actions are aligned right with a 12 px gap. The fixed 80 px footer and its top border are gone.
  - **Entrance:** fades and rises 8 px over `--ds-motion-base`. There is no entrance animation under `prefers-reduced-motion`.
  
  **Breaking:**
  
  - Spacing, sizes and fonts now come from the KM tokens instead of hard-coded values and `--ds-globals-font-family-primary`.
  - The new public CSS API is `--ds-modal--background`, `--ds-modal--border-color`, `--ds-modal--border-width`, `--ds-modal--radius`, `--ds-modal--max-width` and `--ds-modal--scrim`.

### Patch Changes

- Updated dependencies [0279af7]
- Updated dependencies [0279af7]
  - @karinmelissa/ds-button@4.0.0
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

- 046a5ae: Every package declares its license (MIT) and its repository and folder in `package.json`.
- Updated dependencies [7bdd981]
- Updated dependencies [a4106a6]
- Updated dependencies [046a5ae]
- Updated dependencies [c122b47]
  - @karinmelissa/ds-button@3.0.0
  - @karinmelissa/ds-icon@0.2.0

## 2.0.0

### Major Changes

- 9ee4cfe: 2.0: Atomico 2, `ds-*` events and no framework wrappers.
  
  **Removed:** the `./react`, `./preact` and `./vue` wrapper exports and the `@atomico/react`/`@atomico/vue` peers. Use the tag directly (React 19, Vue, Preact render custom elements natively) and import `@karinmelissa/ds-modal/jsx` for typed React 19 JSX. React 18 sets attributes, not properties, and ignores custom events on custom elements: use a `ref` there.
  
  **Runtime:** Atomico 2 (`atomico ^2.2.0`); `@atomico/hooks` is no longer a dependency.
  
  **Events:** `ds-close`. `CloseModal` is still dispatched right after, deprecated; removed in 3.0. The `onClose` callback prop keeps working.

### Minor Changes

- a0b0265: `open` ahora es `false` por defecto: un `<ds-modal>` sin atributos ya no se abre ni bloquea la página al cargar. Para abrirlo, agrega el atributo `open` o asigna `modal.open = true`.
  
  Se elimina el export `./modal.styles`, que solo contenía un `:host {}` vacío.
- c1d168a: Colours come from the semantic roles (`--ds-color-*`) instead of primitive palette steps and hex values, so all four themes and dark mode apply, and text meets WCAG AA. Component token names do not change; their default values do (a visual change).
  
  Dialog surface `--ds-color-surface-raised`, borders `--ds-color-border`, backdrop `--ds-color-scrim`, text `--ds-color-text-primary` (dark mode works). The close icon is `<ds-icon name="close">`. Adds a dependency on `@karinmelissa/ds-icon`.

### Patch Changes

- a55756c: Quita el fallback para entornos sin `showModal()`/`close()` (jsdom): todos los navegadores soportados los tienen. Sin cambios de comportamiento.
- a0b0265: Las peer dependencies opcionales de los wrappers declaran rangos compatibles (`@atomico/react ^2.0.0`, `@atomico/vue ^0.3.0`) en lugar de `*`. Limpieza interna sin cambios de comportamiento (código muerto en ds-alert, campos de npm en ds-tokens).
- Updated dependencies [c1d168a]
- Updated dependencies [a0b0265]
- Updated dependencies [c1d168a]
- Updated dependencies [a55756c]
- Updated dependencies [a0b0265]
- Updated dependencies [9ee4cfe]
  - @karinmelissa/ds-icon@0.1.0
  - @karinmelissa/ds-button@2.0.0

## 1.1.1

### Patch Changes

- 9465512: The README of every package has an API section (properties, attributes, events, slots and CSS custom properties) generated from `custom-elements.json`, and the package description says what the component does and which events it emits.
- Updated dependencies [9465512]
  - @karinmelissa/ds-button@1.1.1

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

- 142f6dd: Build toolchain update (Vite 7, @atomico/vite 3). `ds-button` and `ds-modal` now use the same build configuration as the other packages, so their CSS is minified like the rest. Their `./ds-button` and `./ds-modal` subpath exports are removed: they only re-imported the package's own modules and nothing used them. Import the package root (`@karinmelissa/ds-button`) or `./components/*` instead.

### Patch Changes

- 51e4355: Custom elements are only registered if the tag name is still free, so loading a package twice (two copies in a bundle, micro-frontends) no longer throws `NotSupportedError`.
- Updated dependencies [51e4355]
- Updated dependencies [2b9fdb4]
- Updated dependencies [010be23]
- Updated dependencies [142f6dd]
- Updated dependencies [51e4355]
  - @karinmelissa/ds-button@1.1.0

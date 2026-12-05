# @karinmelissa/ds-button

## 4.0.0

### Major Changes

- 0279af7: KM 1.0: the button takes the KM style.
  
  - New variants `cta-1`, `cta-2` and `cta-3` (calls to action, one per view): `--ds-color-cta-N` with its computed hover and active, text `--ds-color-on-cta-N`.
  - `primary` on `action`; `secondary` transparent with a `--ds-border-width` line in `--ds-color-border` and `text-primary` text; `tertiary` underlined with the border width; both with `surface-band` on hover. Disabled is `surface-disabled` with `text-disabled` in every variant. Focus: a 2 px `focus-ring` outline offset by 2 px.
  - Corners `--ds-radius-control`, type `--ds-type-button`; KM sizes sm 14 px, md 17 px, lg 19 px with `--ds-space-*` padding, always at least 44 px high; icon-only buttons are 44 × 44. Slotted icons are 20 px. Transitions use `--ds-motion-fast`.
  - Styles are static (host attribute rules): no `<style>` element is rebuilt on render.
  - `state` is **deprecated** (KM has no state buttons): it still maps `error`, `warning`, `success` and `info` to the feedback roles and is removed in 5.0. Use a variant.
  
  **Breaking:** the public CSS API is now `--ds-button--background`, `-background-hover`, `-background-active`, `-color`, `-border-color`, `-border-width` and `-radius`. Removed: `--ds-button--background-focus`, `-background-disabled`, `-color-hover`, `-color-active`, `-color-focus`, `-color-disabled`, `-border-color-hover`, `-border-color-active`, `-border-color-focus`, `-border-color-disabled`, `-border-width-focus` and `-text-decoration`. Buttons are taller (44 px minimum) and fill their host's width when the host is sized.

### Patch Changes

- Updated dependencies [0279af7]
  - @karinmelissa/ds-core@1.0.0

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

- 7bdd981: New `type` prop (`button` by default, `submit`, `reset`): the element is form-associated, so `type="submit"` submits its form (running validation) and `type="reset"` resets it; a disabled `<fieldset>` disables it. A link with `disabled` or `loading` drops its `href` and announces `aria-disabled`. While loading, the label stays the accessible name (visually hidden): `ariaLabel` is no longer needed.

### Patch Changes

- a4106a6: New `@karinmelissa/ds-core` package with the hooks the form-associated components share (`useFormField`, `useFieldsetDisabled`). ds-input, ds-checkbox, ds-select and ds-button now import them from it instead of keeping their own copies. ds-input renders `inputmode` as an attribute, so Firefox keeps the keyboard hint.
- 046a5ae: Every package declares its license (MIT) and its repository and folder in `package.json`.
- Updated dependencies [a4106a6]
  - @karinmelissa/ds-core@0.1.0

## 2.0.0

### Major Changes

- 9ee4cfe: 2.0: Atomico 2, `ds-*` events and no framework wrappers.
  
  **Removed:** the `./react`, `./preact` and `./vue` wrapper exports and the `@atomico/react`/`@atomico/vue` peers. Use the tag directly (React 19, Vue, Preact render custom elements natively) and import `@karinmelissa/ds-button/jsx` for typed React 19 JSX. React 18 sets attributes, not properties, and ignores custom events on custom elements: use a `ref` there.
  
  **Runtime:** Atomico 2 (`atomico ^2.2.0`); `@atomico/hooks` is no longer a dependency.
  
  No API change beyond the above.

### Minor Changes

- c1d168a: Colours come from the semantic roles (`--ds-color-*`) instead of primitive palette steps and hex values, so all four themes and dark mode apply, and text meets WCAG AA. Component token names do not change; their default values do (a visual change).
  
  Primary buttons were below AA (2.37–2.72:1 with primary-400); they now use `--ds-color-action` (≥ 6.3:1) with `--ds-color-on-action`. `state` colours come from the feedback roles. The loading spinner uses `currentColor`.

### Patch Changes

- a0b0265: Las peer dependencies opcionales de los wrappers declaran rangos compatibles (`@atomico/react ^2.0.0`, `@atomico/vue ^0.3.0`) en lugar de `*`. Limpieza interna sin cambios de comportamiento (código muerto en ds-alert, campos de npm en ds-tokens).
- a55756c: Tipos corregidos para TypeScript `strict` (handlers de eventos y mapas de tokens). Sin cambios de comportamiento.
- a0b0265: Corrige custom properties que apuntaban a tokens inexistentes y por eso no tenían efecto:
  
  - ds-button: el borde en hover y en active ahora usa `--ds-button--border-color-hover` y `--ds-button--border-color-active` (antes caía al color del texto). Se quitan variables internas sin uso (`--padding-*`, `--min-height`, `--font-family`).
  - ds-chip: el anillo de foco con teclado vuelve a verse (rol v2 `--ds-color-focus-ring`, con `--ds-primary-color-700` como respaldo).
  - ds-checkbox: interlineado de la etiqueta de 20px.
  - ds-input: peso de fuente `--ds-globals-font-weight-regular-400`.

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

- 142f6dd: Build toolchain update (Vite 7, @atomico/vite 3). `ds-button` and `ds-modal` now use the same build configuration as the other packages, so their CSS is minified like the rest. Their `./ds-button` and `./ds-modal` subpath exports are removed: they only re-imported the package's own modules and nothing used them. Import the package root (`@karinmelissa/ds-button`) or `./components/*` instead.

### Patch Changes

- 51e4355: Custom elements are only registered if the tag name is still free, so loading a package twice (two copies in a bundle, micro-frontends) no longer throws `NotSupportedError`.

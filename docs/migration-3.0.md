# Migrating from 2.x to 3.0

3.0 is a major release of the seven component packages (`ds-alert`, `ds-button`,
`ds-checkbox`, `ds-chip`, `ds-input`, `ds-modal`, `ds-select`) and a minor release of
`ds-icon` (0.x). Nothing changes in `ds-tokens`. It makes the public API consistent: one
name per idea, one token naming scheme, no 1.x event names, and a smaller set of exports.
Update every `@karinmelissa/ds-*` package together.

## 1. Run the codemod

The repository ships a dependency-free script that rewrites event names, props and tokens in
the files you give it and reports what it cannot rewrite:

```bash
node path/to/uikit-atomico/scripts/codemod-3.0.mjs --dry src/   # list the changes
node path/to/uikit-atomico/scripts/codemod-3.0.mjs src/         # apply them
```

It walks `.js`, `.jsx`, `.ts`, `.tsx`, `.vue`, `.svelte`, `.html` and style files, skipping
`node_modules`, `dist`, `lib` and dot folders. Review the diff: the rewrites are text-based. Every
"check …" line it prints needs a manual change (sections 3 and 6).

## 2. Events: only `ds-*`

The 1.x names that 2.x still dispatched are gone. Listen to the `ds-*` event, which has the same
`detail`:

| 1.x name (removed) | 3.0 event         |
| ------------------ | ----------------- |
| `ChangeCheckbox`   | `ds-change`       |
| `ClickChip`        | `ds-click`        |
| `OnInput`          | `ds-input`        |
| `OnChange`         | `ds-change`       |
| `ChangeSelect`     | `ds-change`       |
| `SearchSelect`     | `ds-search`       |
| `OptionClick`      | `ds-option-click` |
| `CloseAlert`       | `ds-close`        |
| `CloseModal`       | `ds-close`        |

## 3. Renamed and removed props

| Component | 2.x               | 3.0                                    |
| --------- | ----------------- | -------------------------------------- |
| ds-input  | `helperMessage`   | `helperText` (as in the other fields)  |
| ds-select | `error` (boolean) | `state="error"` (as in ds-input)       |
| ds-alert  | `show`            | `open` (as in ds-modal)                |
| ds-input  | `inputId`         | removed: the inner field's id is fixed |
| ds-button | `name`            | removed: it had no effect              |

The codemod renames them in markup. Properties set from script are only reported:

```diff
- alert.show = false;
+ alert.open = false;
- select.error = hasError;
+ select.state = hasError ? "error" : "default";
```

The JSX types reject the old names, so TypeScript points at any the codemod missed.

## 4. Visible texts default to empty

These props used to show placeholder text when they were not set. They now default to `""`:

- ds-input: `label` ("Label"), `helperText` ("Text message"), `placeholder` ("Placeholder")
- ds-select: `placeholder` ("Placeholder"), `ariaLabel` ("select")
- ds-modal: `title` ("Modal Title")

If you relied on them, set them. A field without `label` (or, in ds-select, `ariaLabel`) has no
accessible name, and a modal without `title` has no name either. The accessibility checks in your
tests will report them.

Built-in accessible and validation texts (`closeLabel`, `showPasswordLabel`,
`hidePasswordLabel`, `requiredMessage`) keep their Spanish defaults.

## 5. Component tokens: `--ds-<name>--*`

Every component's custom properties now follow one scheme. If you override them, rename them
(the codemod does it):

| 2.x             | 3.0              |
| --------------- | ---------------- |
| `--ds-chips-*`  | `--ds-chip--*`   |
| `--ds-input-*`  | `--ds-input--*`  |
| `--ds-select-*` | `--ds-select--*` |

Example: `--ds-chips-background` becomes `--ds-chip--background`, and `--ds-select-label-color`
becomes `--ds-select--label-color`. ds-button no longer declares the unprefixed variables
`--background`, `--color`, `--border-color`… on its host, so content you slot into a button no
longer inherits them. Override `--ds-button--*` instead. CSS does not report unknown custom
properties, so check the rendered result of any override you keep.

## 6. Exports: `.`, `./jsx` and `./custom-elements.json`

Deep imports of internal files (`/components/*`, `/css/*`, `/button.style`…) are removed. Import
the package to register the element. Types come from `./jsx`, and the API description from
`./custom-elements.json`:

```diff
- import { AlertT } from "@karinmelissa/ds-alert/components/Alert.type";
+ import "@karinmelissa/ds-alert";
+ import type {} from "@karinmelissa/ds-alert/jsx";
```

## 7. Markup changes inside the components

These matter if your tests query the shadow root:

- **ds-chip** renders a native `<button type="button" aria-pressed>`, not a `div role="button"`.
  When disabled, the button is `disabled` (there is no `tabindex`/`aria-disabled` any more).
- **ds-input** names its field with a `<label for>`. The outline `<fieldset>` has
  `role="presentation"`, so screen readers no longer announce a group before the field.
- **ds-checkbox** names the box with its label only; the helper text is now its description
  (`aria-describedby`).
- **ds-modal** sets `aria-labelledby` only when it has a `title`.

## Checklist

- [ ] All `@karinmelissa/ds-*` packages updated together.
- [ ] Codemod run, its diff reviewed and every "check" line fixed.
- [ ] No listeners on 1.x event names.
- [ ] `label`/`ariaLabel` and modal `title` set where the old defaults were relied on.
- [ ] Token overrides use `--ds-<name>--*`.
- [ ] No deep imports.

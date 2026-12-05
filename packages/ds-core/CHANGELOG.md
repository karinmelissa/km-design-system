# @karinmelissa/ds-core

## 1.0.0

### Major Changes

- 0279af7: KM 1.0: first stable release. The API is unchanged: `useFormField` and `useFieldsetDisabled`. This version marks the hooks as stable, together with the 4.0 components that use them.

## 0.1.0

### Minor Changes

- a4106a6: New `@karinmelissa/ds-core` package with the hooks the form-associated components share (`useFormField`, `useFieldsetDisabled`). ds-input, ds-checkbox, ds-select and ds-button now import them from it instead of keeping their own copies. ds-input renders `inputmode` as an attribute, so Firefox keeps the keyboard hint.

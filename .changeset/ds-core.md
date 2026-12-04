---
"@karinmelissa/ds-core": minor
"@karinmelissa/ds-input": patch
"@karinmelissa/ds-checkbox": patch
"@karinmelissa/ds-select": patch
"@karinmelissa/ds-button": patch
---

New `@karinmelissa/ds-core` package with the hooks the form-associated components share (`useFormField`, `useFieldsetDisabled`). ds-input, ds-checkbox, ds-select and ds-button now import them from it instead of keeping their own copies. ds-input renders `inputmode` as an attribute, so Firefox keeps the keyboard hint.

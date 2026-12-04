# @karinmelissa/ds-core

Hooks shared by the design system components. It is a dependency of the components, not
something an application imports: install a component and it comes along.

| Hook                    | What it does                                                                                                                                                                                  |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `useFormField()`        | Returns the element's `ElementInternals` and exposes on the host what a native field has: `form`, `validity`, `validationMessage`, `willValidate`, `checkValidity()`, `reportValidity()`. |
| `useFieldsetDisabled()` | `true` while an ancestor `<fieldset disabled>` disables the element; the element's own `disabled` prop is not changed.                                                                       |

Both need a form-associated component: `c(view, { props, styles, form: true })`. `atomico` is a
peer dependency, so the components and ds-core share one runtime.

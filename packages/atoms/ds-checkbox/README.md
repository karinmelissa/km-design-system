# @karinmelissa/ds-checkbox

Checkbox component

<!-- api:start -->
## API

_Generated from `custom-elements.json` by `pnpm run docs`. Do not edit this section by hand._

### `<ds-checkbox>`

#### Properties

| Property | Attribute | Type | Default | Reflects |
|---|---|---|---|---|
| `checked` | `checked` | `boolean` | `false` | yes |
| `disabled` | `disabled` | `boolean` | `false` | yes |
| `indeterminate` | `indeterminate` | `boolean` | `false` | yes |
| `required` | `required` | `boolean` | `false` | yes |
| `label` | `label` | `string` | `""` | yes |
| `helperText` | `helper-text` | `string` | `""` | yes |
| `labelPosition` | `label-position` | `"left" \| "right"` | `"right"` | yes |
| `name` | `name` | `string` | `""` | yes |
| `value` | `value` | `string` | `"on"` | yes |
| `requiredMessage` | `required-message` | `string` | `"Marca esta casilla para continuar."` |  |

#### Events

| Event | Type | Description |
|---|---|---|
| `ds-change` | `CustomEvent<{ checked: boolean; value: string; name: string }>` |  |
| `ChangeCheckbox` | `CustomEvent<{ checked: boolean; value: string; name: string }>` | Deprecated: Use `ds-change`; removed in 3.0. |

#### CSS custom properties

| Property | Description |
|---|---|
| `--ds-checkbox--box-background` |  |
| `--ds-checkbox--box-background-active` |  |
| `--ds-checkbox--box-background-checked` |  |
| `--ds-checkbox--box-background-checked-active` |  |
| `--ds-checkbox--box-background-checked-disabled` |  |
| `--ds-checkbox--box-background-checked-hover` |  |
| `--ds-checkbox--box-background-disabled` |  |
| `--ds-checkbox--box-background-hover` |  |
| `--ds-checkbox--box-background-indeterminate` |  |
| `--ds-checkbox--box-border-color` |  |
| `--ds-checkbox--box-border-color-active` |  |
| `--ds-checkbox--box-border-color-checked` |  |
| `--ds-checkbox--box-border-color-checked-active` |  |
| `--ds-checkbox--box-border-color-checked-disabled` |  |
| `--ds-checkbox--box-border-color-checked-hover` |  |
| `--ds-checkbox--box-border-color-disabled` |  |
| `--ds-checkbox--box-border-color-hover` |  |
| `--ds-checkbox--box-border-color-indeterminate` |  |
| `--ds-checkbox--box-border-radius` |  |
| `--ds-checkbox--box-border-width` |  |
| `--ds-checkbox--box-size` |  |
| `--ds-checkbox--focus-ring-color` |  |
| `--ds-checkbox--focus-ring-width` |  |
| `--ds-checkbox--gap` |  |
| `--ds-checkbox--helper-color` |  |
| `--ds-checkbox--helper-color-disabled` |  |
| `--ds-checkbox--helper-font-size` |  |
| `--ds-checkbox--helper-line-height` |  |
| `--ds-checkbox--icon-color` |  |
| `--ds-checkbox--icon-color-disabled` |  |
| `--ds-checkbox--label-color` |  |
| `--ds-checkbox--label-color-disabled` |  |
| `--ds-checkbox--label-font-family` |  |
| `--ds-checkbox--label-font-size` |  |
| `--ds-checkbox--label-font-weight` |  |
| `--ds-checkbox--label-line-height` |  |
<!-- api:end -->

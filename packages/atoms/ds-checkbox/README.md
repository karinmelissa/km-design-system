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

#### CSS custom properties

| Property | Description |
|---|---|
| `--ds-checkbox--box-background` | Unchecked box background (default: --ds-color-surface-raised) |
| `--ds-checkbox--box-border-color` | Unchecked box border (default: --ds-color-border-control) |
| `--ds-checkbox--box-border-width` | Border width of the box (default: --ds-border-width) |
| `--ds-checkbox--box-radius` | Corner radius of the box (default: --ds-radius-check) |
| `--ds-checkbox--box-size` | Side of the box (default: 20px) |
| `--ds-checkbox--checked-background` | Checked and indeterminate box (default: --ds-color-action) |
| `--ds-checkbox--checked-color` | Check and minus mark (default: --ds-color-on-action) |
| `--ds-checkbox--helper-color` | Helper text (default: --ds-color-text-secondary) |
| `--ds-checkbox--label-color` | Label text (default: --ds-color-text-primary) |
<!-- api:end -->

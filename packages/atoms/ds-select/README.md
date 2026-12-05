

<!-- api:start -->
## API

_Generated from `custom-elements.json` by `pnpm run docs`. Do not edit this section by hand._

### `<ds-select>`

#### Properties

| Property | Attribute | Type | Default | Reflects |
|---|---|---|---|---|
| `required` | `required` | `boolean` | `false` | yes |
| `variant` | `variant` | `"string" \| "number"` | `"string"` | yes |
| `ariaLabel` | `aria-label` | `string` | `""` | yes |
| `name` | `name` | `string` | `""` | yes |
| `label` | `label` | `string` | `""` | yes |
| `helperText` | `helper-text` | `string` | `""` | yes |
| `isOpen` | `is-open` | `boolean` | `false` | yes |
| `state` | `state` | `"default" \| "error"` | `"default"` | yes |
| `disabled` | `disabled` | `boolean` | `false` | yes |
| `options` | `options` | `Array<{ value: string; label: string; selected?: boolean }>` | `[]` | yes |
| `isFilterable` | `is-filterable` | `boolean` | `false` | yes |
| `placeholder` | `placeholder` | `string` | `""` | yes |
| `value` | `value` | `string` | `""` | yes |
| `requiredMessage` | `required-message` | `string` | `"Selecciona una opción."` |  |

#### Events

| Event | Type | Description |
|---|---|---|
| `ds-change` | `CustomEvent<{ value: string; label: string }>` |  |
| `ds-search` | `CustomEvent<{ query: string }>` |  |

#### CSS custom properties

| Property | Description |
|---|---|
| `--ds-select--background` | Box background (default: --ds-color-surface-raised) |
| `--ds-select--border-color` | Box border (default: --ds-color-border-control) |
| `--ds-select--border-width` | Box and list border width (default: --ds-border-width) |
| `--ds-select--helper-color` | Helper text (default: --ds-color-text-secondary) |
| `--ds-select--label-color` | Label (default: --ds-color-text-primary) |
| `--ds-select--list-background` | Options list (default: --ds-color-surface-raised) |
| `--ds-select--option-background-hover` | Hovered and active option (default: --ds-color-surface-band) |
| `--ds-select--radius` | Box corner radius (default: --ds-radius-control) |
| `--ds-select--text-color` | Chosen option and options (default: --ds-color-text-primary) |
| `--ds-select--width` | Width of the field (default: 320px) |

### `<ds-select-option>`

#### Properties

| Property | Attribute | Type | Default | Reflects |
|---|---|---|---|---|
| `key` | `key` | `string` | `""` | yes |
| `value` | `value` | `string` | `""` | yes |
| `label` | `label` | `string` | `""` | yes |
| `selected` | `selected` | `boolean` | `false` | yes |
| `active` | `active` | `boolean` | `false` | yes |

#### Events

| Event | Type | Description |
|---|---|---|
| `ds-option-click` | `CustomEvent` |  |

#### Slots

| Slot | Description |
|---|---|
| (default) | Default slot |
<!-- api:end -->



<!-- api:start -->
## API

_Generated from `custom-elements.json` by `pnpm run docs`. Do not edit this section by hand._

### `<ds-select>`

#### Properties

| Property | Attribute | Type | Default | Reflects |
|---|---|---|---|---|
| `required` | `required` | `boolean` | `false` | yes |
| `variant` | `variant` | `"string" \| "number"` | `"string"` | yes |
| `ariaLabel` | `aria-label` | `string` | `"select"` | yes |
| `name` | `name` | `string` | `""` | yes |
| `label` | `label` | `string` | `""` | yes |
| `helperText` | `helper-text` | `string` | `""` | yes |
| `isOpen` | `is-open` | `boolean` | `false` | yes |
| `error` | `error` | `boolean` | `false` | yes |
| `disabled` | `disabled` | `boolean` | `false` | yes |
| `options` | `options` | `Array<{ value: string; label: string; selected?: boolean }>` | `[]` | yes |
| `isFilterable` | `is-filterable` | `boolean` | `false` | yes |
| `placeholder` | `placeholder` | `string` | `"Placeholder"` | yes |
| `value` | `value` | `string` | `""` | yes |
| `requiredMessage` | `required-message` | `string` | `"Selecciona una opción."` |  |

#### Events

| Event | Type | Description |
|---|---|---|
| `ds-change` | `CustomEvent<{ value: string; label: string }>` |  |
| `ds-search` | `CustomEvent<{ query: string }>` |  |
| `ChangeSelect` | `CustomEvent<{ value: string; label: string }>` | Deprecated: Use `ds-change`; removed in 3.0. |
| `SearchSelect` | `CustomEvent<{ query: string }>` | Deprecated: Use `ds-search`; removed in 3.0. |

#### CSS custom properties

| Property | Description |
|---|---|
| `--ds-select-helper-color` |  |
| `--ds-select-helper-color-disabled` |  |
| `--ds-select-input-border-color` |  |
| `--ds-select-input-border-color-disabled` |  |
| `--ds-select-input-border-color-focus` |  |
| `--ds-select-input-border-color-hover` |  |
| `--ds-select-input-color` |  |
| `--ds-select-input-color-disabled` |  |
| `--ds-select-input-icon-color` |  |
| `--ds-select-input-icon-color-disabled` |  |
| `--ds-select-input-typing-color` |  |
| `--ds-select-label-color` |  |
| `--ds-select-label-color-disabled` |  |
| `--ds-select-option-background-color` |  |
| `--ds-select-option-background-color-hover` |  |
| `--ds-select-options-border-color` |  |
| `--ds-select-options-font` |  |
| `--ds-select-options-scroll-background-color` |  |
| `--ds-select-options-scroll-thumb-background-color` |  |
| `--ds-select-options-scroll-thumb-background-color-hover` |  |
| `--ds-select-placeholder-color` |  |
| `--ds-select-placeholder-color-disabled` |  |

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
| `OptionClick` | `CustomEvent` | Deprecated: Use `ds-option-click`; removed in 3.0. |

#### Slots

| Slot | Description |
|---|---|
| (default) | Default slot |
<!-- api:end -->

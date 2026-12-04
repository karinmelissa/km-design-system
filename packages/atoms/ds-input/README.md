

<!-- api:start -->
## API

_Generated from `custom-elements.json` by `pnpm run docs`. Do not edit this section by hand._

### `<ds-input>`

#### Properties

| Property | Attribute | Type | Default | Reflects |
|---|---|---|---|---|
| `label` | `label` | `string` | `"Label"` | yes |
| `helperMessage` | `helper-message` | `string` | `"Text message"` | yes |
| `inputId` | `input-id` | `string` | `"input1"` | yes |
| `type` | `type` | `"text" \| "password"` | `"text"` | yes |
| `state` | `state` | `"default" \| "error" \| "success"` | `"default"` | yes |
| `disabled` | `disabled` | `boolean` | `false` | yes |
| `placeholder` | `placeholder` | `string` | `"Placeholder"` | yes |
| `value` | `value` | `string` | `""` |  |
| `name` | `name` | `string` |  | yes |
| `dirname` | `dirname` | `string` |  | yes |
| `pattern` | `pattern` | `string` |  | yes |
| `required` | `required` | `boolean` |  | yes |
| `readOnly` | `read-only` | `boolean` |  | yes |
| `autocomplete` | `autocomplete` | `AutocompleteMode` | `"on"` | yes |
| `autofocus` | `autofocus` | `boolean` |  | yes |
| `maxLength` | `max-length` | `number` |  | yes |
| `minLength` | `min-length` | `number` |  | yes |
| `size` | `size` | `number` |  | yes |
| `autocapitalize` | `autocapitalize` | `"none" \| "sentence" \| "words" \| "characters" \| "on" \| "off"` | `"on"` | yes |
| `inputMode` | `input-mode` | `string` |  | yes |
| `spellcheck` | `spellcheck` | `boolean` |  | yes |

#### Events

| Event | Type | Description |
|---|---|---|
| `ds-input` | `CustomEvent<string>` |  |
| `ds-change` | `CustomEvent<string>` |  |
| `OnInput` | `CustomEvent<string>` | Deprecated: Use `ds-input`; removed in 3.0. |
| `OnChange` | `CustomEvent<string>` | Deprecated: Use `ds-change`; removed in 3.0. |

#### Slots

| Slot | Description |
|---|---|
| `start` | Slot "start" |
| `end` | Slot "end" |

#### CSS custom properties

| Property | Description |
|---|---|
| `--ds-input--border-color` |  |
| `--ds-input--border-color-error` |  |
| `--ds-input--border-color-focus` |  |
| `--ds-input--border-color-hover` |  |
| `--ds-input--border-color-success` |  |
| `--ds-input--border-radius` |  |
| `--ds-input--border-style` |  |
| `--ds-input--border-width` |  |
| `--ds-input--border-width-focus` |  |
| `--ds-input--font-color` |  |
| `--ds-input--font-color-placeholder` |  |
| `--ds-input--font-color-state` |  |
| `--ds-input--font-family` |  |
| `--ds-input--font-line-height` |  |
| `--ds-input--font-size` |  |
| `--ds-input--font-weight` |  |
| `--ds-input--gap` |  |
| `--ds-input--height` |  |
| `--ds-input--label-width` |  |
| `--ds-input--letter-spacing-8` |  |
| `--ds-input--min-width` |  |
| `--ds-input--spacing-0` |  |
| `--ds-input--spacing-12` |  |
| `--ds-input--spacing-16` |  |
| `--ds-input--spacing-24` |  |
| `--ds-input--spacing-32` |  |
| `--ds-input--spacing-4` |  |
| `--ds-input--spacing-40` |  |
| `--ds-input-background-color` |  |
| `--ds-input-background-color-hover` |  |
| `--ds-input-border-color-disabled` |  |
| `--ds-input-border-color-focus-error` |  |
| `--ds-input-border-color-focus-success` |  |
| `--ds-input-helper-color-disabled` |  |
| `--ds-input-icon-color` |  |
| `--ds-input-icon-color-disabled` |  |
| `--ds-input-text-color` |  |
| `--ds-input-text-color-disabled` |  |
| `--ds-input-text-color-error` |  |
| `--ds-input-text-color-success` |  |
| `--ds-input-width` |  |
<!-- api:end -->

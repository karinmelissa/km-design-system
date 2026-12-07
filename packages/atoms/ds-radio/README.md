# @karinmelissa/ds-radio

Radio group for a single choice: <ds-radio-group> is the form field (value, required, arrow keys) and holds <ds-radio> options; emits ds-change with value and name.

## Install

```bash
npm install @karinmelissa/ds-radio
```

## Usage

```js
import '@karinmelissa/ds-radio';
```

```html
<ds-radio variant="subtle">Content</ds-radio>
```

The API section below (attributes, properties, events, slots and CSS custom
properties) is generated from `custom-elements.json` by `pnpm run docs`.

<!-- api:start -->
## API

_Generated from `custom-elements.json` by `pnpm run docs`. Do not edit this section by hand._

### `<ds-radio>`

#### Properties

| Property | Attribute | Type | Default | Reflects |
|---|---|---|---|---|
| `value` | `value` | `string` | `""` | yes |
| `label` | `label` | `string` | `""` | yes |
| `checked` | `checked` | `boolean` | `false` | yes |
| `disabled` | `disabled` | `boolean` | `false` | yes |

#### CSS custom properties

| Property | Description |
|---|---|
| `--ds-radio--circle-background` | Circle fill (default: --ds-color-surface-raised) |
| `--ds-radio--circle-border-color` | Circle border (default: --ds-color-border-control) |
| `--ds-radio--circle-size` | Diameter of the circle (default: 20px) |
| `--ds-radio--dot-color` | Dot of the checked option (default: --ds-color-action) |
| `--ds-radio--label-color` | Option text (default: --ds-color-text-primary) |

### `<ds-radio-group>`

#### Properties

| Property | Attribute | Type | Default | Reflects |
|---|---|---|---|---|
| `name` | `name` | `string` | `""` | yes |
| `value` | `value` | `string` | `""` | yes |
| `label` | `label` | `string` | `""` | yes |
| `helperText` | `helper-text` | `string` | `""` | yes |
| `state` | `state` | `"default" \| "error"` | `"default"` | yes |
| `required` | `required` | `boolean` | `false` | yes |
| `disabled` | `disabled` | `boolean` | `false` | yes |
| `requiredMessage` | `required-message` | `string` | `"Selecciona una opción."` |  |

#### Events

| Event | Type | Description |
|---|---|---|
| `ds-change` | `CustomEvent<{ value: string; name: string }>` |  |

#### Slots

| Slot | Description |
|---|---|
| (default) | Default slot |

#### CSS custom properties

| Property | Description |
|---|---|
| `--ds-radio--group-helper-color` | Helper text (default: --ds-color-text-secondary) |
| `--ds-radio--group-label-color` | Legend (default: --ds-color-text-label) |
<!-- api:end -->

# @karinmelissa/ds-switch

On/off switch (role switch) for settings; form-associated like a checkbox, sizes md and sm, start/end slots for icons; emits ds-change with checked, value and name.

## Install

```bash
npm install @karinmelissa/ds-switch
```

## Usage

```js
import '@karinmelissa/ds-switch';
```

```html
<ds-switch variant="subtle">Content</ds-switch>
```

The API section below (attributes, properties, events, slots and CSS custom
properties) is generated from `custom-elements.json` by `pnpm run docs`.

<!-- api:start -->
## API

_Generated from `custom-elements.json` by `pnpm run docs`. Do not edit this section by hand._

### `<ds-switch>`

#### Properties

| Property | Attribute | Type | Default | Reflects |
|---|---|---|---|---|
| `checked` | `checked` | `boolean` | `false` | yes |
| `disabled` | `disabled` | `boolean` | `false` | yes |
| `name` | `name` | `string` | `""` | yes |
| `value` | `value` | `string` | `"on"` | yes |
| `label` | `label` | `string` | `""` | yes |
| `ariaLabel` | `aria-label` | `string` | `""` | yes |
| `size` | `size` | `"md" \| "sm"` | `"md"` | yes |

#### Events

| Event | Type | Description |
|---|---|---|
| `ds-change` | `CustomEvent<{ checked: boolean; value: string; name: string }>` |  |

#### Slots

| Slot | Description |
|---|---|
| `start` | Slot "start" |
| `end` | Slot "end" |

#### CSS custom properties

| Property | Description |
|---|---|
| `--ds-switch--checked-background` | Track when on (default: --ds-color-action) |
| `--ds-switch--checked-thumb-color` | Thumb when on (default: --ds-color-on-action) |
| `--ds-switch--label-color` | Label text (default: --ds-color-text-primary) |
| `--ds-switch--radius` | Corner radius of track and thumb (default: --ds-radius-control) |
| `--ds-switch--track-background` | Track when off (default: --ds-color-surface-raised) |
| `--ds-switch--track-border-color` | Track border and thumb when off (default: --ds-color-border-control) |
<!-- api:end -->

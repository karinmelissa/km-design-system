

<!-- api:start -->
## API

_Generated from `custom-elements.json` by `pnpm run docs`. Do not edit this section by hand._

### `<ds-modal>`

#### Properties

| Property | Attribute | Type | Default | Reflects |
|---|---|---|---|---|
| `title` | `title` | `string` | `"Modal Title"` | yes |
| `subtitle` | `subtitle` | `string` | `""` | yes |
| `open` | `open` | `boolean` | `false` | yes |
| `closeLabel` | `close-label` | `string` | `"Cerrar"` |  |
| `onClose` |  | `function` |  |  |

#### Events

| Event | Type | Description |
|---|---|---|
| `ds-close` | `CustomEvent` |  |
| `CloseModal` | `CustomEvent` | Deprecated: Use `ds-close`; removed in 3.0. |

#### Slots

| Slot | Description |
|---|---|
| (default) | Default slot |
| `footer` | Slot "footer" |
<!-- api:end -->

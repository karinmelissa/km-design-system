

<!-- api:start -->
## API

_Generated from `custom-elements.json` by `pnpm run docs`. Do not edit this section by hand._

### `<ds-alert>`

#### Properties

| Property | Attribute | Type | Default | Reflects |
|---|---|---|---|---|
| `title` | `title` | `string` | `""` | yes |
| `open` | `open` | `boolean` | `true` | yes |
| `type` | `type` | `"error" \| "info" \| "success" \| "warning"` | `"success"` | yes |
| `closeButton` | `close-button` | `boolean` | `false` | yes |
| `closeLabel` | `close-label` | `string` | `"Cerrar alerta"` |  |

#### Events

| Event | Type | Description |
|---|---|---|
| `ds-close` | `CustomEvent` |  |

#### Slots

| Slot | Description |
|---|---|
| `content` | Slot "content" |
| `content-button` | Slot "content-button" |

#### CSS custom properties

| Property | Description |
|---|---|
| `--ds-alert--background` | Background (default: --ds-color-<type>-subtle) |
| `--ds-alert--border-width` | Border width (default: --ds-border-width) |
| `--ds-alert--color` | Border, icon, title and text (default: --ds-color-<type>) |
| `--ds-alert--radius` | Corner radius (default: --ds-radius-container) |
<!-- api:end -->

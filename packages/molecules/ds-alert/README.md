

<!-- api:start -->
## API

_Generated from `custom-elements.json` by `pnpm run docs`. Do not edit this section by hand._

### `<ds-alert>`

#### Properties

| Property | Attribute | Type | Default | Reflects |
|---|---|---|---|---|
| `title` | `title` | `string` | `""` | yes |
| `show` | `show` | `boolean` | `true` | yes |
| `type` | `type` | `"error" \| "info" \| "success" \| "warning"` | `"success"` | yes |
| `closeButton` | `close-button` | `boolean` | `false` | yes |
| `closeLabel` | `close-label` | `string` | `"Cerrar alerta"` |  |

#### Events

| Event | Type | Description |
|---|---|---|
| `ds-close` | `CustomEvent` |  |
| `CloseAlert` | `CustomEvent` | Deprecated: Use `ds-close`; removed in 3.0. |

#### Slots

| Slot | Description |
|---|---|
| `content` | Slot "content" |
| `content-button` | Slot "content-button" |

#### CSS custom properties

| Property | Description |
|---|---|
| `--ds-alert--background-color` |  |
| `--ds-alert--border-width` |  |
| `--ds-alert--content-font` |  |
| `--ds-alert--content-font-size` |  |
| `--ds-alert--font-color` |  |
| `--ds-alert--font-family` |  |
| `--ds-alert--gap-element` |  |
| `--ds-alert--min-width-desktop` |  |
| `--ds-alert--min-width-mobile` |  |
| `--ds-alert--spacing-0` |  |
| `--ds-alert--spacing-16` |  |
| `--ds-alert--spacing-24` |  |
| `--ds-alert--spacing-4` |  |
| `--ds-alert--spacing-8` |  |
| `--ds-alert--title-font` |  |
| `--ds-alert--title-font-size` |  |
| `--ds-alert--title-font-weight` |  |
| `--ds-alert--title-line-height` |  |
| `--ds-icon--close-color` |  |
| `--ds-icon--start-color` |  |
<!-- api:end -->

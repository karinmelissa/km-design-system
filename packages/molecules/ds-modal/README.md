

<!-- api:start -->
## API

_Generated from `custom-elements.json` by `pnpm run docs`. Do not edit this section by hand._

### `<ds-modal>`

#### Properties

| Property | Attribute | Type | Default | Reflects |
|---|---|---|---|---|
| `title` | `title` | `string` | `""` | yes |
| `subtitle` | `subtitle` | `string` | `""` | yes |
| `open` | `open` | `boolean` | `false` | yes |
| `closeLabel` | `close-label` | `string` | `"Cerrar"` |  |
| `onClose` |  | `function` |  |  |

#### Events

| Event | Type | Description |
|---|---|---|
| `ds-close` | `CustomEvent` |  |

#### Slots

| Slot | Description |
|---|---|
| (default) | Default slot |
| `footer` | Slot "footer" |

#### CSS custom properties

| Property | Description |
|---|---|
| `--ds-modal--background` | Panel background (surface-raised) |
| `--ds-modal--border-color` | Panel border colour (border) |
| `--ds-modal--border-width` | Panel border width (--ds-border-width) |
| `--ds-modal--max-width` | Largest panel width (520px) |
| `--ds-modal--radius` | Panel corner radius (--ds-radius-container) |
| `--ds-modal--scrim` | Backdrop colour (scrim) |
<!-- api:end -->

# @karinmelissa/ds-loader

Loading indicator with KM brand animations: bar, composition, console and determinate progress; role status or progressbar, shows after a delay, static under reduced motion.

## Install

```bash
npm install @karinmelissa/ds-loader
```

## Usage

```js
import '@karinmelissa/ds-loader';
```

```html
<ds-loader variant="subtle">Content</ds-loader>
```

The API section below (attributes, properties, events, slots and CSS custom
properties) is generated from `custom-elements.json` by `pnpm run docs`.

<!-- api:start -->
## API

_Generated from `custom-elements.json` by `pnpm run docs`. Do not edit this section by hand._

### `<ds-loader>`

#### Properties

| Property | Attribute | Type | Default | Reflects |
|---|---|---|---|---|
| `variant` | `variant` | `"bar" \| "composition" \| "console" \| "progress"` | `"bar"` | yes |
| `label` | `label` | `string` | `"Cargando"` |  |
| `value` | `value` | `number` | `0` |  |
| `max` | `max` | `number` | `100` |  |
| `delay` | `delay` | `number` | `300` |  |

#### CSS custom properties

| Property | Description |
|---|---|
| `--ds-loader--progress-fill` | Fill of the progress bar (default: --ds-color-action) |
| `--ds-loader--progress-width` | Width of the progress bar (default: 200px) |
| `--ds-loader--text-color` | Console text and progress percentage (default: --ds-color-text-primary) |
<!-- api:end -->

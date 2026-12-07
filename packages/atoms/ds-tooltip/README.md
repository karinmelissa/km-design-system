# @karinmelissa/ds-tooltip

Short help shown on hover and focus of its trigger after a delay; dismissible with Escape and hoverable (WCAG 1.4.13); describes the trigger with aria-description.

## Install

```bash
npm install @karinmelissa/ds-tooltip
```

## Usage

```js
import '@karinmelissa/ds-tooltip';
```

```html
<ds-tooltip variant="subtle">Content</ds-tooltip>
```

The API section below (attributes, properties, events, slots and CSS custom
properties) is generated from `custom-elements.json` by `pnpm run docs`.

<!-- api:start -->
## API

_Generated from `custom-elements.json` by `pnpm run docs`. Do not edit this section by hand._

### `<ds-tooltip>`

#### Properties

| Property | Attribute | Type | Default | Reflects |
|---|---|---|---|---|
| `text` | `text` | `string` | `""` | yes |
| `placement` | `placement` | `"top" \| "bottom" \| "start" \| "end"` | `"top"` | yes |
| `delay` | `delay` | `number` | `300` |  |
| `open` | `open` | `boolean` | `false` | yes |

#### Slots

| Slot | Description |
|---|---|
| (default) | Default slot |

#### CSS custom properties

| Property | Description |
|---|---|
| `--ds-tooltip--background` | Bubble and arrow (default: --ds-color-surface-inverse) |
| `--ds-tooltip--color` | Text (default: --ds-color-text-inverse) |
| `--ds-tooltip--max-width` | Longest line before the text wraps (default: 240px) |
| `--ds-tooltip--radius` | Corner radius (default: --ds-radius-badge) |
<!-- api:end -->

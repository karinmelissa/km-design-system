# @karinmelissa/ds-badge

Short mono uppercase label for categories and states: neutral, cta-1..3 and info/success/warning/error variants; not interactive.

## Install

```bash
npm install @karinmelissa/ds-badge
```

## Usage

```js
import '@karinmelissa/ds-badge';
```

```html
<ds-badge variant="subtle">Content</ds-badge>
```

The API section below (attributes, properties, events, slots and CSS custom
properties) is generated from `custom-elements.json` by `pnpm run docs`.

<!-- api:start -->
## API

_Generated from `custom-elements.json` by `pnpm run docs`. Do not edit this section by hand._

### `<ds-badge>`

#### Properties

| Property | Attribute | Type | Default | Reflects |
|---|---|---|---|---|
| `variant` | `variant` | `"neutral" \| "cta-1" \| "cta-2" \| "cta-3" \| "info" \| "success" \| "warning" \| "error"` | `"neutral"` | yes |

#### Slots

| Slot | Description |
|---|---|
| (default) | Default slot |

#### CSS custom properties

| Property | Description |
|---|---|
| `--ds-badge--background` | Fill (default: transparent; the CTA or -subtle role per variant) |
| `--ds-badge--border-color` | Border (default: --ds-color-border for neutral, transparent otherwise) |
| `--ds-badge--color` | Text (default: --ds-color-text-primary; the on-CTA or state role per variant) |
| `--ds-badge--radius` | Corner radius (default: --ds-radius-badge) |
<!-- api:end -->

# @karinmelissa/ds-avatar

Photo or initials of a person in a circle, sizes sm/md/lg, optional available/away status; named by name and status (role img), initials when the image fails.

## Install

```bash
npm install @karinmelissa/ds-avatar
```

## Usage

```js
import '@karinmelissa/ds-avatar';
```

```html
<ds-avatar variant="subtle">Content</ds-avatar>
```

The API section below (attributes, properties, events, slots and CSS custom
properties) is generated from `custom-elements.json` by `pnpm run docs`.

<!-- api:start -->
## API

_Generated from `custom-elements.json` by `pnpm run docs`. Do not edit this section by hand._

### `<ds-avatar>`

#### Properties

| Property | Attribute | Type | Default | Reflects |
|---|---|---|---|---|
| `name` | `name` | `string` | `""` | yes |
| `src` | `src` | `string` | `""` | yes |
| `size` | `size` | `"sm" \| "md" \| "lg"` | `"md"` | yes |
| `status` | `status` | `"" \| "available" \| "away"` | `""` | yes |
| `availableLabel` | `available-label` | `string` | `"disponible"` |  |
| `awayLabel` | `away-label` | `string` | `"ausente"` |  |

#### CSS custom properties

| Property | Description |
|---|---|
| `--ds-avatar--background` | Behind the initials (default: --ds-color-surface-sunken) |
| `--ds-avatar--color` | Initials (default: --ds-color-text-primary) |
| `--ds-avatar--ring-color` | Border around the status mark (default: --ds-color-surface) |
<!-- api:end -->

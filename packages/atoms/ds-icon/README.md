# @karinmelissa/ds-icon

The design system icon set as a Web Component. Each icon is drawn on a 24 × 24 grid and
painted with `currentColor`, so it takes the text colour of wherever it is placed.

## Install

```bash
npm install @karinmelissa/ds-icon
```

## Usage

```js
import '@karinmelissa/ds-icon';
```

```html
<!-- decorative: hidden from assistive technology -->
<ds-icon name="close"></ds-icon>

<!-- meaningful on its own: role="img" with an accessible name -->
<ds-icon name="warning" label="Warning" size="20"></ds-icon>

<!-- colour from the context or from --ds-icon--color -->
<span style="color: var(--ds-color-error)"><ds-icon name="error"></ds-icon> Payment failed</span>
```

Icons: `close`, `eye`, `eye-off`, `chevron-down`, `success`, `error`, `warning`, `info`.
The set is exported as `icons` (with `iconNames` and the `IconName` type) from the
package entry point. To add an icon, add its path to `src/components/icons.ts` on a
24 × 24 grid.

The API section below (attributes, properties, events, slots and CSS custom
properties) is generated from `custom-elements.json` by `pnpm run docs`.

<!-- api:start -->
## API

_Generated from `custom-elements.json` by `pnpm run docs`. Do not edit this section by hand._

### `<ds-icon>`

#### Properties

| Property | Attribute | Type | Default | Reflects |
|---|---|---|---|---|
| `name` | `name` | `string` |  | yes |
| `size` | `size` | `number` | `24` | yes |
| `label` | `label` | `string` | `""` |  |

#### CSS custom properties

| Property | Description |
|---|---|
| `--ds-icon--color` | Stroke colour (default: currentColor) |
| `--ds-icon--stroke-width` | Stroke width in px (default: the style's --ds-icon-stroke) |
<!-- api:end -->

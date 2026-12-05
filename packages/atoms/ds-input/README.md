

<!-- api:start -->
## API

_Generated from `custom-elements.json` by `pnpm run docs`. Do not edit this section by hand._

### `<ds-input>`

#### Properties

| Property | Attribute | Type | Default | Reflects |
|---|---|---|---|---|
| `label` | `label` | `string` | `""` | yes |
| `helperText` | `helper-text` | `string` | `""` | yes |
| `type` | `type` | `"text" \| "password" \| "email" \| "number" \| "search" \| "tel" \| "url"` | `"text"` | yes |
| `state` | `state` | `"default" \| "error" \| "success"` | `"default"` | yes |
| `disabled` | `disabled` | `boolean` | `false` | yes |
| `placeholder` | `placeholder` | `string` | `""` | yes |
| `value` | `value` | `string` | `""` |  |
| `name` | `name` | `string` |  | yes |
| `dirname` | `dirname` | `string` |  | yes |
| `pattern` | `pattern` | `string` |  | yes |
| `required` | `required` | `boolean` |  | yes |
| `readOnly` | `read-only` | `boolean` |  | yes |
| `autocomplete` | `autocomplete` | `"off" \| "on" \| "email" \| "username" \| "tel" \| "tel-country-code" \| "tel-national" \| "url" \| "bday" \| "bday-day" \| "bday-month" \| "bday-year" \| "impp" \| "photo" \| "name" \| "honorific-prefix" \| "given-name" \| "additional-name" \| "family-name" \| "honorific-suffix" \| "nickname" \| "organization-title" \| "organization" \| "street-address" \| "address-line1" \| "address-line2" \| "address-line3" \| "address-level4" \| "address-level3" \| "address-level2" \| "address-level1" \| "country" \| "country-name" \| "postal-code" \| "cc-name" \| "cc-given-name" \| "cc-additional-name" \| "cc-family-name" \| "cc-number" \| "cc-csc" \| "cc-type" \| "cc-exp" \| "cc-exp-month" \| "cc-exp-year" \| "transaction-amount" \| "transaction-currency" \| "language" \| "sex" \| "new-password" \| "current-password" \| "one-time-code"` | `"on"` | yes |
| `autofocus` | `autofocus` | `boolean` |  | yes |
| `maxLength` | `max-length` | `number` |  | yes |
| `minLength` | `min-length` | `number` |  | yes |
| `size` | `size` | `number` |  | yes |
| `autocapitalize` | `autocapitalize` | `"none" \| "off" \| "on" \| "sentences" \| "words" \| "characters"` | `"on"` | yes |
| `inputMode` | `input-mode` | `"none" \| "text" \| "decimal" \| "numeric" \| "tel" \| "search" \| "email" \| "url"` |  | yes |
| `spellcheck` | `spellcheck` | `boolean` |  | yes |
| `showPasswordLabel` | `show-password-label` | `string` | `"Mostrar contraseña"` |  |
| `hidePasswordLabel` | `hide-password-label` | `string` | `"Ocultar contraseña"` |  |

#### Events

| Event | Type | Description |
|---|---|---|
| `ds-input` | `CustomEvent<string>` |  |
| `ds-change` | `CustomEvent<string>` |  |

#### Slots

| Slot | Description |
|---|---|
| `start` | Slot "start" |
| `end` | Slot "end" |

#### CSS custom properties

| Property | Description |
|---|---|
| `--ds-input--background` | Box background (default: --ds-color-surface-raised) |
| `--ds-input--border-color` | Box border (default: --ds-color-border-control) |
| `--ds-input--border-width` | Box border width (default: --ds-border-width) |
| `--ds-input--helper-color` | Helper text (default: --ds-color-text-secondary) |
| `--ds-input--label-color` | Label (default: --ds-color-text-primary) |
| `--ds-input--radius` | Box corner radius (default: --ds-radius-control) |
| `--ds-input--text-color` | Typed text (default: --ds-color-text-primary) |
| `--ds-input--width` | Width of the field (default: 320px) |
<!-- api:end -->

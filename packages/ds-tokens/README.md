# @karinmelissa/ds-tokens

Tokens del DS KM: cuatro estilos (`terminal`, `groovy`, `tech`, `andalusian`) en claro y oscuro, con roles de color semánticos, una capa de forma y estilos de texto. Referencia completa: [DESIGN-SYSTEM-TOKENS.en.md](../../DESIGN-SYSTEM-TOKENS.en.md).

## Uso

```css
@import "@karinmelissa/ds-tokens/kmCss"; /* los 4 estilos, para cambiar en vivo */
/* o uno solo: @karinmelissa/ds-tokens/terminalCss, groovyCss, techCss, andalusianCss */
```

```html
<html data-style="groovy" data-mode="dark">
```

- `data-style`: el estilo; sin atributo, Terminal. Funciona en cualquier elemento y gana el más cercano.
- `data-mode`: `light` o `dark`; sin atributo, la preferencia del sistema.
- Fuentes (las carga la app): Space Grotesk 400/500/700 y JetBrains Mono 400/600/800.

```js
import { STYLES, MODES, DEFAULT_STYLE } from "@karinmelissa/ds-tokens";
```

## Desarrollo

```bash
pnpm --filter @karinmelissa/ds-tokens build   # build/ y public/themes/css/
pnpm --filter @karinmelissa/ds-tokens test    # tras el build
pnpm run check:contrast                       # pares WCAG AA, 4 estilos x 2 modos
```

- Valores de un estilo: `tokens/themes/<estilo>/` (`primitives.json`, `light.json`, `dark.json`, `shape.json`).
- Nombres de los roles, roles derivados y estados hover/pressed: `roles.js`.
- Escalas globales (espaciado, radios, tipografía): `tokens/globals/`.

Nunca edites `build/`: se genera.

## Migrar desde 1.x

`./theme1Css` … `./theme4Css` siguen un release como alias de Terminal. `--ds-primary-color-*`, `data-brand`, `./v2/*`, los degradados y la elevación ya no existen: la tabla de equivalencias está en la [referencia de tokens](../../DESIGN-SYSTEM-TOKENS.en.md#10-migrating-from-1x).

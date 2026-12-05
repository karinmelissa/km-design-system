# Design System — Token Reference & Guidelines

`@karinmelissa/ds-tokens` 2.x: los tokens del **DS KM**. Una marca, cuatro estilos (Mid-century terminal, Groovy 70s, Tech modern, Andalusian tile), cada uno diseñado en claro y oscuro. Versión en inglés, la de referencia para agentes: [DESIGN-SYSTEM-TOKENS.en.md](DESIGN-SYSTEM-TOKENS.en.md). Referencia visual: Storybook › Tokens.

---

## 1. Capas

```
tokens/globals/**            escalas: espaciado, radios, stroke, tamaños/pesos/familias, interlineados
tokens/themes/<estilo>/
  primitives.json            colores de marca con nombre, hex exactos de KM (teca, ocre, oliva…)
  light.json · dark.json     roles de color → primitiva o literal
  shape.json                 radios, grosor de borde, trazo de iconos, peso de títulos, tracking, movimiento
roles.js                     nombres de los roles (único lugar), roles derivados, hover/pressed, CSS
build.js                     Style Dictionary para los globales + un bloque por estilo
```

**Primitivas → roles → tokens de componente.** Los componentes solo leen roles (`--ds-color-*`), forma (`--ds-radius-*`, `--ds-border-width`, `--ds-motion-*`…) y estilos de texto (`--ds-type-*`). `check:components` falla con una primitiva o un color escrito a mano.

## 2. Estilo y modo

Dos atributos independientes en cualquier elemento; gana el ancestro más cercano.

| Atributo     | Valores                                    | Por defecto                   |
| ------------ | ------------------------------------------ | ----------------------------- |
| `data-style` | `terminal`, `groovy`, `tech`, `andalusian` | Terminal (también en `:root`) |
| `data-mode`  | `light`, `dark`                            | la preferencia del sistema    |

Cada estilo es un bloque `[data-style="…"]` que redeclara todos los tokens. Los roles de color valen `light-dark(claro, oscuro)` y `data-mode` fija `color-scheme`: el modo lo resuelve el elemento que usa el token, así que el `data-mode` más cercano siempre gana, también dentro del shadow DOM.

## 3. Salidas y exports

| Export                                          | Archivo                             | Contenido                                                     |
| ----------------------------------------------- | ----------------------------------- | ------------------------------------------------------------- |
| `./kmCss`                                       | `build/css/km/km.css`               | Los cuatro estilos; Terminal por defecto                      |
| `./terminalCss` … `./andalusianCss`             | `build/css/<estilo>/<estilo>.css`   | Un estilo, también en `:root`                                 |
| `./terminalScss` … `./andalusianScss`           | `build/scss/<estilo>/<estilo>.scss` | Valores claros estáticos                                      |
| `./theme1Css` … `./theme4Css`, `./theme1Scss` … | Terminal                            | Alias **obsoletos** de 1.x, se retiran en 3.0.0               |
| `.`                                             | `index.js`                          | `STYLES`, `MODES`, `DEFAULT_STYLE` para un selector de estilo |
| `./typography`, `./grid`                        |                                     | Presets tipográficos y la retícula                            |

La app carga las fuentes: Space Grotesk (400, 500, 700) y JetBrains Mono (400, 600, 800).

## 4. Roles de color

| Grupo                 | Roles (`--ds-color-…`)                                                                               |
| --------------------- | ---------------------------------------------------------------------------------------------------- |
| Superficies           | `surface`, `surface-band`, `surface-raised`, `surface-sunken`, `surface-disabled`, `surface-inverse` |
| Texto                 | `text-primary`, `text-secondary`, `text-disabled`, `text-label`, `text-inverse`                      |
| Bordes                | `border`, `border-strong`, `border-control` (≥ 3:1), `focus-ring` (≥ 3:1)                            |
| Acción                | `action`, `action-hover`, `action-active`, `action-subtle`, `on-action`                              |
| Acentos (solo formas) | `accent` (= `accent-1`), `accent-1`, `accent-2`, `accent-3`, `block`                                 |
| Call to action        | `cta-N`, `cta-N-hover`, `cta-N-active`, `on-cta-N` (N = 1, 2, 3; uno por vista)                      |
| Feedback              | `{estado}`, `-hover`, `-active`, `-subtle`, `on-{estado}` para success, error, warning, info         |
| Código, velo          | `code-string`, `code-ok`, `scrim`                                                                    |

El mapeo desde los nombres de KM está en Storybook › Tokens › Semantic.

**Hover y pressed** los calcula el build: 12 % y 20 % en OKLCH hacia el color del texto, o los dos en sentido contrario si alguno bajara de 4,5:1; hacia una tinta casi neutra se conserva el tono base. Un valor escrito en el JSON del estilo gana.

**Contraste:** texto 4,5:1 y border-control y focus-ring 3:1 sobre sus superficies, en 4 estilos × 2 modos (`pnpm run check:contrast`, CI); axe revisa cada story en las mismas 8 combinaciones.

## 5. Forma y tipografía

Los valores por estilo están en Storybook › Tokens › Shape y en la [versión en inglés](DESIGN-SYSTEM-TOKENS.en.md#5-shape). Familias: Space Grotesk (`primary`) y JetBrains Mono (`mono`); `secondary` es un alias obsoleto de primary. Estilos de texto `--ds-type-<nombre>-{size,line-height,weight,tracking,family}`: display, heading-1…3, lead, body, button, label, nav, code, y para formularios `field-label` (14 px, 500) y `caption` (13 px).

**Espaciado:** `--ds-space-{1,2,3,4,6,8,12,18,22}` (N × 4 px), en cada estilo; es el único espaciado que leen los componentes. Ningún componente lee `--ds-globals-*` (`check:components` falla).

## 6. Franja de acentos

`--ds-stripe-signature`: `accent-1`, `accent-2` y `accent-3` en tres tramos iguales con cortes duros, declarada en el bloque de cada estilo. Los degradados y la elevación se retiraron en 2.0.0: las capas se separan con `surface-raised`, un borde y `scrim`.

## 7. Migrar desde 1.x

| 1.x                                                | 2.x                                                      |
| -------------------------------------------------- | -------------------------------------------------------- |
| `./theme1Css` … `./theme4Css`                      | `./terminalCss` (o `./kmCss` con `data-style`)           |
| `--ds-primary-color-*`                             | Roles: `--ds-color-action`, `--ds-color-accent-1`…       |
| `data-brand`, `./v2/*`                             | `data-style`, `./kmCss`                                  |
| `--ds-gradient-rainbow`                            | `--ds-stripe-signature`                                  |
| otros `--ds-gradient-*`, `--ds-globals-gradient-*` | ninguno (ilustraciones planas)                           |
| `--ds-globals-elevation-*`                         | `--ds-color-surface-raised` + borde + `--ds-color-scrim` |
| Titillium Web, Baloo 2                             | Space Grotesk, JetBrains Mono                            |

## 8. Añadir un estilo

Crea `tokens/themes/<estilo>/` con los cuatro JSON, añade el nombre a `STYLES` en `roles.js` e `index.js`, y ejecuta `pnpm run build-all` y `pnpm run check:contrast`. Los componentes no cambian.

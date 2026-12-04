# Design System — Token Reference & Guidelines

> **Estado:** Documento vivo. Actualizar cuando se agreguen paletas, escales o convenciones nuevas.

---

## 1. Visión general

Este es un **Multi-Brand Design System**. El mismo conjunto de componentes puede adoptar la identidad visual de cuatro marcas distintas sin cambiar ningún archivo de componente: solo cambia el archivo CSS de tema que se inyecta en la página.

El sistema de tokens está construido con **Style Dictionary 5** y sigue una arquitectura de dos capas:

```
tokens/
├── globals/          → Tokens universales (escala, tipografía, neutros, semánticos)
└── brandsColors/     → Paletas de color por marca (theme1–theme4)
```

Los archivos de build generados (`build/css/themeN/themeN.css`) fusionan ambas capas en un único `:root {}` listo para consumir.

---

## 2. Arquitectura de tokens

### 2.1 Capa Global (theme-agnostic)

Contiene todo lo que **no cambia entre marcas**: escala tipográfica, espaciado, bordes, sombras, colores neutros y colores semánticos (éxito, error, advertencia, información).

Convención de nombre CSS:

```
--ds-globals-{categoría}-{subcategoría}-{escala}
```

Ejemplos:

```css
--ds-globals-spacing-200        /* 1rem */
--ds-globals-font-size-16       /* 1rem */
--ds-globals-color-neutrals-90  /* #3B3936 */
--ds-globals-elevation-shadow-10
```

### 2.2 Capa de Marca (brand layer)

Contiene las paletas de color primario de cada tema. Al compilar, Style Dictionary también crea los alias semánticos `--ds-primary-color-{escala}` apuntando al tema activo.

Convención de nombre CSS:

```
--ds-{themeN}-primary-{escala}   → valor base por tema
--ds-primary-color-{escala}      → alias activo (apunta al tema inyectado)
```

Ejemplos (theme1 activo):

```css
--ds-theme1-primary-50: #244162;
--ds-primary-color-50: var(--ds-theme1-primary-50); /* principal de la marca */
```

> **Regla de oro:** Los componentes siempre consumen `--ds-primary-color-*`, nunca `--ds-themeN-primary-*` directamente. Esto garantiza que el cambio de tema sea transparente.

---

## 3. Sistema de color

### 3.1 Escala de colores de marca (v2)

Las cuatro marcas comparten una **misma escalera perceptual OKLCH** (11 pasos, 50 → 950). Solo el matiz (hue) varía por marca, lo que garantiza que `--ds-brand-500` se perciba con la misma luminosidad en Blue, Teal, Orange y Magenta.

Los valores hex se derivan de OKLCH → sRGB y están almacenados en `packages/ds-tokens/v2/brand-scales.css`.

| Paso    | L     | C     | Uso semántico                                  |
| ------- | ----- | ----- | ---------------------------------------------- |
| **50**  | 0.972 | 0.020 | Fondo de página, superficies de cero elevación |
| **100** | 0.940 | 0.040 | Fondos activos, hover muy sutil                |
| **200** | 0.885 | 0.072 | Fondos de tarjeta, bordes sutiles              |
| **300** | 0.810 | 0.105 | Íconos secundarios, texto sobre fondo claro    |
| **400** | 0.715 | 0.140 | Botones secundarios, estados interactivos      |
| **500** | 0.620 | 0.158 | **Color principal** — CTA, botones primarios   |
| **600** | 0.530 | 0.150 | Hover / pressed del color principal            |
| **700** | 0.450 | 0.130 | Texto sobre fondo de color, íconos oscuros     |
| **800** | 0.375 | 0.105 | Versiones profundas, tono "vintage"            |
| **900** | 0.305 | 0.082 | Fondos oscuros de marca                        |
| **950** | 0.250 | 0.058 | Modo oscuro, sombras de marca                  |

> Los componentes siempre consumen `--ds-brand-{paso}`. Los tokens por marca (`--ds-c-blue-*`, `--ds-c-teal-*`, etc.) son la capa de primitivas — nunca referenciarlos directamente desde componentes.

### 3.2 Paletas de marca actuales (v2)

#### Blue — Hue 255

| Token CSS         | Valor hex | OKLCH                  |
| ----------------- | --------- | ---------------------- |
| `--ds-c-blue-50`  | `#EDF7FF` | oklch(0.972 0.020 255) |
| `--ds-c-blue-100` | `#DAEDFF` | oklch(0.940 0.040 255) |
| `--ds-c-blue-200` | `#BADCFF` | oklch(0.885 0.072 255) |
| `--ds-c-blue-300` | `#92C4FF` | oklch(0.810 0.105 255) |
| `--ds-c-blue-400` | `#63A5F9` | oklch(0.715 0.140 255) |
| `--ds-c-blue-500` | `#3A87E2` | oklch(0.620 0.158 255) |
| `--ds-c-blue-600` | `#226BC0` | oklch(0.530 0.150 255) |
| `--ds-c-blue-700` | `#17559B` | oklch(0.450 0.130 255) |
| `--ds-c-blue-800` | `#124177` | oklch(0.375 0.105 255) |
| `--ds-c-blue-900` | `#0D2F57` | oklch(0.305 0.082 255) |
| `--ds-c-blue-950` | `#0C223D` | oklch(0.250 0.058 255) |

#### Teal — Hue 165

| Token CSS         | Valor hex | OKLCH                  |
| ----------------- | --------- | ---------------------- |
| `--ds-c-teal-50`  | `#EAFAF2` | oklch(0.972 0.020 165) |
| `--ds-c-teal-100` | `#D4F4E5` | oklch(0.940 0.040 165) |
| `--ds-c-teal-200` | `#ADE9CD` | oklch(0.885 0.072 165) |
| `--ds-c-teal-300` | `#7BD7B0` | oklch(0.810 0.105 165) |
| `--ds-c-teal-400` | `#2BBE8D` | oklch(0.715 0.140 165) |
| `--ds-c-teal-500` | `#00A26E` | oklch(0.620 0.158 165) |
| `--ds-c-teal-600` | `#008555` | oklch(0.530 0.150 165) |
| `--ds-c-teal-700` | `#006A42` | oklch(0.450 0.130 165) |
| `--ds-c-teal-800` | `#005133` | oklch(0.375 0.105 165) |
| `--ds-c-teal-900` | `#003B24` | oklch(0.305 0.082 165) |
| `--ds-c-teal-950` | `#002A1A` | oklch(0.250 0.058 165) |

#### Orange — Hue 58 (shifted dark end)

| Token CSS           | Valor hex | OKLCH                 |
| ------------------- | --------- | --------------------- |
| `--ds-c-orange-50`  | `#FFF2E6` | oklch(0.972 0.025 58) |
| `--ds-c-orange-100` | `#FFE4CB` | oklch(0.940 0.050 58) |
| `--ds-c-orange-200` | `#FFCB9E` | oklch(0.885 0.090 58) |
| `--ds-c-orange-300` | `#FFAB68` | oklch(0.810 0.130 58) |
| `--ds-c-orange-400` | `#F39038` | oklch(0.745 0.155 58) |
| `--ds-c-orange-500` | `#E87F0C` | oklch(0.700 0.165 58) |
| `--ds-c-orange-600` | `#C26300` | oklch(0.600 0.150 55) |
| `--ds-c-orange-700` | `#9A4901` | oklch(0.500 0.128 52) |
| `--ds-c-orange-800` | `#753608` | oklch(0.410 0.103 50) |
| `--ds-c-orange-900` | `#552609` | oklch(0.330 0.080 48) |
| `--ds-c-orange-950` | `#3D1C0B` | oklch(0.270 0.058 46) |

#### Magenta — Hue 350

| Token CSS            | Valor hex | OKLCH                  |
| -------------------- | --------- | ---------------------- |
| `--ds-c-magenta-50`  | `#FFF1F8` | oklch(0.972 0.020 350) |
| `--ds-c-magenta-100` | `#FFE0EF` | oklch(0.940 0.042 350) |
| `--ds-c-magenta-200` | `#FFC5E0` | oklch(0.885 0.078 350) |
| `--ds-c-magenta-300` | `#F9A2CB` | oklch(0.810 0.115 350) |
| `--ds-c-magenta-400` | `#E778B0` | oklch(0.715 0.150 350) |
| `--ds-c-magenta-500` | `#CD5394` | oklch(0.620 0.170 350) |
| `--ds-c-magenta-600` | `#AB3B79` | oklch(0.530 0.160 350) |
| `--ds-c-magenta-700` | `#8A2B60` | oklch(0.450 0.140 350) |
| `--ds-c-magenta-800` | `#6A2249` | oklch(0.375 0.112 350) |
| `--ds-c-magenta-900` | `#4E1835` | oklch(0.305 0.088 350) |
| `--ds-c-magenta-950` | `#371326` | oklch(0.250 0.062 350) |

---

### 3.3 Colores neutros globales

Escala de grises de 12 pasos, universal a todos los temas.

| Token CSS                           | Valor     | Uso                 |
| ----------------------------------- | --------- | ------------------- |
| `--ds-globals-color-neutrals-0`     | `#FFFFFF` | Fondo blanco puro   |
| `--ds-globals-color-neutrals-10`    | `#E4E2DD` | Fondos de página    |
| `--ds-globals-color-neutrals-20`    | `#D9D6D0` | Divisores sutiles   |
| `--ds-globals-color-neutrals-30`    | `#CBC7C0` | Bordes inactivos    |
| `--ds-globals-color-neutrals-40`    | `#BEBAB2` | Placeholders        |
| `--ds-globals-color-neutrals-50`    | `#AFAAA3` | Texto deshabilitado |
| `--ds-globals-color-neutrals-60`    | `#99948D` | Iconos secundarios  |
| `--ds-globals-color-neutrals-70`    | `#7F7A73` | Subtítulos          |
| `--ds-globals-color-neutrals-80`    | `#5E5A55` | Cuerpo de texto     |
| `--ds-globals-color-neutrals-90`    | `#3B3936` | Texto principal     |
| `--ds-globals-color-neutrals-100`   | `#292826` | Títulos             |
| `--ds-globals-color-neutrals-black` | `#292929` | Negro funcional     |

### 3.4 Colores semánticos globales

Cada categoría tiene 5 niveles (10–50), del más claro al más oscuro. Los componentes deben consumir estos tokens para estados de validación, nunca colores literales.

#### Success (Verde)

| Token                           | Valor     |
| ------------------------------- | --------- |
| `--ds-globals-color-success-10` | `#E1EDE1` |
| `--ds-globals-color-success-20` | `#C8E0C8` |
| `--ds-globals-color-success-30` | `#6A8A6A` |
| `--ds-globals-color-success-40` | `#4B6B4B` |
| `--ds-globals-color-success-50` | `#2E4E2E` |

#### Error (Rojo)

| Token                         | Valor     |
| ----------------------------- | --------- |
| `--ds-globals-color-error-10` | `#FDEFF1` |
| `--ds-globals-color-error-20` | `#F4C9CF` |
| `--ds-globals-color-error-30` | `#C84D5F` |
| `--ds-globals-color-error-40` | `#A03B4B` |
| `--ds-globals-color-error-50` | `#7A2B3A` |

#### Warning (Amarillo/Tierra)

| Token                           | Valor     |
| ------------------------------- | --------- |
| `--ds-globals-color-warning-10` | `#FBF3DE` |
| `--ds-globals-color-warning-20` | `#F4E2C0` |
| `--ds-globals-color-warning-30` | `#A38850` |
| `--ds-globals-color-warning-40` | `#81673D` |
| `--ds-globals-color-warning-50` | `#5D4B2B` |

#### Info (Azul cyan)

| Token                        | Valor     |
| ---------------------------- | --------- |
| `--ds-globals-color-info-10` | `#D9EDF7` |
| `--ds-globals-color-info-20` | `#B6DEE8` |
| `--ds-globals-color-info-30` | `#5B8A96` |
| `--ds-globals-color-info-40` | `#406875` |
| `--ds-globals-color-info-50` | `#2C4B57` |

---

## 4. Tipografía

### Familias tipográficas

| Token                                | Valor                         | Uso                   |
| ------------------------------------ | ----------------------------- | --------------------- |
| `--ds-globals-font-family-primary`   | `'Titillium Web', sans-serif` | Cuerpo, UI, etiquetas |
| `--ds-globals-font-family-secondary` | `'Baloo 2', cursive`          | Headings, display     |

### Tamaños de fuente (14 pasos)

| Token                       | rem        | px equiv.      |
| --------------------------- | ---------- | -------------- |
| `--ds-globals-font-size-12` | `0.75rem`  | 12px           |
| `--ds-globals-font-size-14` | `0.875rem` | 14px           |
| `--ds-globals-font-size-16` | `1rem`     | 16px — base    |
| `--ds-globals-font-size-18` | `1.125rem` | 18px           |
| `--ds-globals-font-size-20` | `1.25rem`  | 20px           |
| `--ds-globals-font-size-24` | `1.5rem`   | 24px           |
| `--ds-globals-font-size-28` | `1.75rem`  | 28px           |
| `--ds-globals-font-size-32` | `2rem`     | 32px           |
| `--ds-globals-font-size-36` | `2.25rem`  | 36px           |
| `--ds-globals-font-size-40` | `2.5rem`   | 40px           |
| `--ds-globals-font-size-50` | `3.125rem` | 50px           |
| `--ds-globals-font-size-56` | `3.5rem`   | 56px           |
| `--ds-globals-font-size-64` | `4rem`     | 64px           |
| `--ds-globals-font-size-88` | `5.5rem`   | 88px — display |

### Pesos (font-weight)

| Token                                   | Valor | Uso                   |
| --------------------------------------- | ----- | --------------------- |
| `--ds-globals-font-weight-regular-400`  | `400` | Cuerpo, descripciones |
| `--ds-globals-font-weight-semibold-600` | `600` | Subtítulos, énfasis   |
| `--ds-globals-font-weight-bold-700`     | `700` | Headings, CTAs        |

### Altura de línea (line-height, 10 pasos)

| Token                               | Valor    |
| ----------------------------------- | -------- |
| `--ds-globals-font-line-height-16`  | `1rem`   |
| `--ds-globals-font-line-height-24`  | `1.5rem` |
| `--ds-globals-font-line-height-32`  | `2rem`   |
| `--ds-globals-font-line-height-40`  | `2.5rem` |
| `--ds-globals-font-line-height-48`  | `3rem`   |
| `--ds-globals-font-line-height-56`  | `3.5rem` |
| `--ds-globals-font-line-height-64`  | `4rem`   |
| `--ds-globals-font-line-height-72`  | `4.5rem` |
| `--ds-globals-font-line-height-80`  | `5rem`   |
| `--ds-globals-font-line-height-112` | `7rem`   |

---

## 5. Espaciado

Escala de 12 pasos basada en múltiplos de 4px. El nombre del token es el número de escala (no el valor en px).

| Token                      | rem       | px equiv. |
| -------------------------- | --------- | --------- |
| `--ds-globals-spacing-0`   | `0rem`    | 0px       |
| `--ds-globals-spacing-50`  | `0.25rem` | 4px       |
| `--ds-globals-spacing-100` | `0.5rem`  | 8px       |
| `--ds-globals-spacing-150` | `0.75rem` | 12px      |
| `--ds-globals-spacing-200` | `1rem`    | 16px      |
| `--ds-globals-spacing-250` | `1.25rem` | 20px      |
| `--ds-globals-spacing-300` | `1.5rem`  | 24px      |
| `--ds-globals-spacing-400` | `2rem`    | 32px      |
| `--ds-globals-spacing-500` | `2.5rem`  | 40px      |
| `--ds-globals-spacing-600` | `3rem`    | 48px      |
| `--ds-globals-spacing-700` | `3.5rem`  | 56px      |
| `--ds-globals-spacing-800` | `4rem`    | 64px      |

---

## 6. Border Radius

Misma escala numérica que el espaciado (0–800).

| Token                            | Valor                                 |
| -------------------------------- | ------------------------------------- |
| `--ds-globals-border-radius-0`   | `0rem` — sin redondeo                 |
| `--ds-globals-border-radius-50`  | `0.25rem` — sutil                     |
| `--ds-globals-border-radius-100` | `0.5rem` — inputs, cards pequeñas     |
| `--ds-globals-border-radius-150` | `0.75rem`                             |
| `--ds-globals-border-radius-200` | `1rem` — cards medianas               |
| `--ds-globals-border-radius-250` | `1.25rem`                             |
| `--ds-globals-border-radius-300` | `1.5rem`                              |
| `--ds-globals-border-radius-400` | `2rem`                                |
| `--ds-globals-border-radius-500` | `2.5rem`                              |
| `--ds-globals-border-radius-600` | `3rem`                                |
| `--ds-globals-border-radius-700` | `3.5rem`                              |
| `--ds-globals-border-radius-800` | `4rem` — pill / completamente redondo |

---

## 7. Stroke (Border Width)

4 valores de grosor de borde.

| Token                   | Valor      | px equiv. |
| ----------------------- | ---------- | --------- |
| `--ds-globals-stroke-1` | `0.063rem` | ~1px      |
| `--ds-globals-stroke-2` | `0.125rem` | 2px       |
| `--ds-globals-stroke-3` | `0.188rem` | 3px       |
| `--ds-globals-stroke-4` | `0.25rem`  | 4px       |

---

## 8. Elevación

### Sombras (5 niveles de opacidad)

| Token                              | Valor                                   |
| ---------------------------------- | --------------------------------------- |
| `--ds-globals-elevation-shadow-5`  | `0px 4px 20px 0px rgba(36,36,38, 0.05)` |
| `--ds-globals-elevation-shadow-10` | `0px 4px 20px 0px rgba(36,36,38, 0.10)` |
| `--ds-globals-elevation-shadow-15` | `0px 4px 20px 0px rgba(36,36,38, 0.15)` |
| `--ds-globals-elevation-shadow-20` | `0px 4px 20px 0px rgba(36,36,38, 0.20)` |
| `--ds-globals-elevation-shadow-25` | `0px 4px 20px 0px rgba(36,36,38, 0.25)` |

### Overlays (5 niveles)

| Token                              | Valor              | Uso          |
| ---------------------------------- | ------------------ | ------------ |
| `--ds-globals-elevation-overlay-1` | `rgba(0,0,0, 0.9)` | Modal oscuro |
| `--ds-globals-elevation-overlay-2` | `rgba(0,0,0, 0.8)` |              |
| `--ds-globals-elevation-overlay-3` | `rgba(0,0,0, 0.7)` |              |
| `--ds-globals-elevation-overlay-4` | `rgba(0,0,0, 0.6)` |              |
| `--ds-globals-elevation-overlay-5` | `rgba(0,0,0, 0.5)` | Drawer sutil |

---

## 9. Gradientes

Los gradientes globales son alias de los gradientes nombrados:

| Alias (uso en componentes)                     | Gradiente base                | Definición                                                                          |
| ---------------------------------------------- | ----------------------------- | ----------------------------------------------------------------------------------- |
| `--ds-globals-gradient-horizontally-dark`      | purpleblue-horizontally-dark  | `linear-gradient(90deg, #232272 0%, #12122B 100%)`                                  |
| `--ds-globals-gradient-horizontally-light`     | purpleblue-horizontally-light | `linear-gradient(90deg, #232272 0%, #5F5ECF 100%)`                                  |
| `--ds-globals-gradient-vertically-light`       | purpleblue-vertically-light   | `linear-gradient(180deg, #232272 0%, #5F5ECF 100%)`                                 |
| `--ds-globals-gradient-diagonally-transversal` | purplered-diagonally          | `linear-gradient(168deg, #232272 0%, #6A2E92 57.03%, #9A1F87 77.85%, #E60D2E 100%)` |

> **Nota:** Los gradientes actuales tienen una identidad propia (azul-púrpura y púrpura-rojo) independiente de las paletas de marca. Evaluar si cada tema debería tener gradientes propios.

---

## 10. Sistema de grid y layout

Importar con `@karinmelissa/ds-tokens/grid`.

- **12 columnas**
- **6 breakpoints**: `xs` (≤576px) · `sm` (576–768px) · `md` (768–1024px) · `lm` (1024–1280px) · `lg` (1280–1440px) · `xl` (>1440px)
- **Clases**: `.row`, `.col`, `.col-{1-12}`, `.col-{bp}-{1-12}`, `.col-offset-{1-12}`
- **Gutters**: `--gutter-s-x: 0.5rem` / `--gutter-m-x: 1rem` / `--gutter-l-x: 1.5rem`

---

## 11. Tipografía (presets CSS)

Importar con `@karinmelissa/ds-tokens/typography`.

| Clase                                                   | Uso                            |
| ------------------------------------------------------- | ------------------------------ |
| `.weight-regular` / `.weight-semibold` / `.weight-bold` | Peso tipográfico               |
| `h1` – `h5`                                             | Headings con escala responsive |
| `.large` / `.medium` / `.small` / `.extra-small`        | Variantes de cuerpo            |
| `.display-s` / `.display-m` / `.display-l`              | Display / hero text            |

Todas las clases escalan automáticamente en ≤576px.

---

## 12. Cómo consumir los tokens

### En un componente Atomico

```js
import "@karinmelissa/ds-tokens/theme1Css"; // o theme2, theme3, theme4

// Dentro del componente, usar CSS custom properties:
// color: var(--ds-primary-color-50);
// padding: var(--ds-globals-spacing-200);
```

### En SCSS

```scss
@use "@karinmelissa/ds-tokens/theme1Scss" as *;

.button {
  background: var(--ds-primary-color-50);
  padding: var(--ds-globals-spacing-100) var(--ds-globals-spacing-200);
  border-radius: var(--ds-globals-border-radius-100);
}
```

### En JavaScript / TypeScript

```ts
import tokens from "@karinmelissa/ds-tokens/jsTokens";

// tokens.dsPrimaryColor50 → '#244162' (theme1)
```

---

## 13. Convención de nombrado — resumen

```
--ds-{scope}-{categoría}-{subcategoría?}-{escala}
```

| Scope     | Qué contiene                                                             |
| --------- | ------------------------------------------------------------------------ |
| `globals` | Tokens universales (neutral, semántico, tipografía, espacio, elevación…) |
| `themeN`  | Colores primarios crudos del tema N                                      |
| `primary` | Alias activo del color de marca (sin scope `globals`)                    |

---

## 14. Gaps actuales y mejoras sugeridas

| #   | Problema                                                                                              | Propuesta                                                                                           |
| --- | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 1   | Los gradientes son fijos (purple-blue) y no varían por tema                                           | Crear gradientes por tema usando los colores de cada paleta                                         |
| 2   | Solo 7 niveles en la escala de marca (10–70) — falta el nivel `500` explícito que marque el principal | Agregar alias `--ds-primary-color-500` → `var(--ds-primary-color-50)` para mayor claridad semántica |
| 3   | Los colores semánticos (success, error, etc.) no tienen alias por componente                          | Agregar tokens de rol como `--ds-color-feedback-success`, `--ds-color-feedback-error`               |
| 4   | No existe token de color de fondo de superficie (`surface`, `background`)                             | Definir `--ds-color-surface-*` mapeados a neutrals                                                  |
| 5   | La escala de spacing usa números abstractos (50, 100…800) — no intuitivos                             | Considerar alias semánticos (`--ds-spacing-xs`, `--ds-spacing-sm`…) como segunda capa               |
| 6   | Los gradientes actuales no están ligados a ningún tema                                                | Evaluar si los gradientes deben ser brand-specific o mantenerse globales                            |

---

## 15. Agregar una nueva paleta de marca

1. Crear `tokens/brandsColors/theme5/color.json` con la estructura:

```json
{
  "ds": {
    "theme5": {
      "primary": {
        "10": { "value": "#XXXXXX" },
        "20": { "value": "#XXXXXX" },
        "30": { "value": "#XXXXXX" },
        "40": { "value": "#XXXXXX" },
        "50": { "value": "#XXXXXX" },
        "60": { "value": "#XXXXXX" },
        "70": { "value": "#XXXXXX" }
      }
    }
  }
}
```

2. Crear `tokens/brandsColors/theme5/brand.json` referenciando los valores con `{ds.theme5.primary.N}`.

3. Agregar `theme5` al array de temas en `build.js` y `config.js`.

4. Ejecutar `npm run build` en el paquete `ds-tokens`.

5. Exportar el nuevo CSS/SCSS en `package.json` bajo `./theme5Css` y `./theme5Scss`.

> **Invariante obligatoria:** `--ds-primary-color-50` debe ser siempre el color principal identificativo de la marca en cualquier paleta nueva.

---

_Generado a partir de los tokens fuente en `packages/ds-tokens/tokens/` — Style Dictionary 5.0.0_

# Component Architecture — @karinmelissa/uikit

## Estrategia general

El sistema de diseño sigue la metodología de **Atomic Design**, organizando los componentes desde las unidades más primitivas hasta las más complejas:

```
ds-tokens → atoms → molecules → organisms → templates
```

Cada componente es un **paquete npm independiente** dentro de un monorepo de workspaces. Esto significa que cada uno puede ser publicado, versionado y consumido por separado, siguiendo el estándar de librerías como MUI, Radix o Shoelace.

---

## Estructura de capas

### Tokens (`packages/ds-tokens/`)

Fuente de verdad de todos los valores visuales del sistema: los cuatro estilos KM (`data-style`: terminal, groovy, tech, andalusian) en claro y oscuro (`data-mode`), con roles de color, forma (radios, borde, movimiento) y estilos de texto. Generados desde JSON (`tokens/themes/<estilo>/` y `tokens/globals/`) hacia salidas CSS y SCSS. Los componentes los consumen como propiedades CSS custom (`var(--ds-*)`) en tiempo de ejecución.

### Atoms (`packages/atoms/`)

Componentes primitivos de una sola responsabilidad. No dependen de otros componentes del sistema, con una excepción: `ds-icon`, el set de íconos, que cualquier átomo puede usar.

**Ejemplos:**

- `ds-icon` — ícono del set (close, eye, eye-off, chevron-down, success, error, warning, info), pintado con `currentColor`
- `ds-button` — botón base con variantes de estilo, tamaño y estado
- `ds-chip` — etiqueta compacta, generalmente usada para filtros o tags
- `ds-input` — campo de texto con soporte de label, error y estados
- `ds-select` — selector con dropdown posicionado dinámicamente

### Molecules (`packages/molecules/`)

Componentes que componen uno o más átomos para cubrir un patrón de UI más complejo.

**Ejemplos:**

- `ds-alert` — notificación contextual (éxito, error, warning, info) que acepta un `ds-button` mediante slot
- `ds-modal` — diálogo con overlay que importa `ds-button` directamente como dependencia

### Organisms (`packages/organisms/`)

Capa declarada pero aún sin paquetes. Está destinada a secciones de página que componen moléculas y átomos. Requiere definir su estructura canónica antes de agregar el primer organism.

---

## Estructura interna de un paquete

Todo componente —átomo, molécula u organismo— debe seguir esta estructura:

```
packages/{layer}/ds-{name}/
├── src/
│   ├── components/
│   │   ├── {Name}.tsx          ← Componente (PascalCase)
│   │   ├── {Name}.type.ts      ← Tipos de props
│   │   └── {Name}.spec.tsx     ← Tests (Vitest in Chrome, @karinmelissa/config/test-dom)
│   ├── css/
│   │   └── {name}.style.ts     ← Estilos en CSS-in-TS (Atomico css``)
│   └── index.tsx               ← Barrel: export { Name } from './components/{Name}'
├── lib/                        ← Output de build
├── types/                      ← Declaraciones de tipos generadas
│   └── jsx.d.ts                ← Tipos JSX de React 19 (export ./jsx), generados del manifest
├── package.json
├── tsconfig.json
├── tsconfig.build.json
└── vite.config.mts
```

---

## Stack tecnológico

| Concern         | Herramienta                                                                            |
| --------------- | -------------------------------------------------------------------------------------- |
| Framework       | **Atomico** — Web Components via JSX                                                   |
| Lenguaje        | TypeScript (fuentes) + JS (configs)                                                    |
| Bundler         | **Vite** por paquete, builds independientes                                            |
| Estilos         | **CSS-in-TS** con tagged templates de Atomico                                          |
| Tokens          | **Style Dictionary** — JSON → CSS / SCSS / JS                                          |
| Tests           | Vitest browser mode (Chrome) + `@karinmelissa/config/test-dom`                         |
| Storybook       | `@storybook/web-components-vite` (a nivel raíz)                                        |
| Package manager | pnpm workspaces                                                                        |
| Frameworks      | Sin wrappers (2.0): el custom element se usa directo; tipos JSX de React 19 en `./jsx` |

> Los estilos usan `css` tagged templates de Atomico, **no SCSS Modules**. Esto es correcto porque los Web Components requieren que los estilos sean objetos `CSSResult` inyectados en el shadow DOM.

---

## Dependencias entre paquetes

```
ds-tokens ──(CSS custom props)──► ds-button
ds-tokens ──(CSS custom props)──► ds-chip
ds-tokens ──(CSS custom props)──► ds-input
ds-tokens ──(CSS custom props)──► ds-select
ds-tokens ──(CSS custom props)──► ds-alert
ds-tokens ──(CSS custom props)──► ds-modal
ds-button ──(import directo)────► ds-modal
ds-icon   ──(import directo)────► ds-chip, ds-input, ds-select, ds-alert, ds-modal
```

Las dependencias de import entre paquetes son `ds-modal → ds-button` y `ds-icon` en los componentes que muestran íconos. Los tokens llegan siempre por herencia de propiedades CSS en tiempo de ejecución, sin imports de build: los componentes leen solo los **roles semánticos** (`--ds-color-*`, definidos en `packages/ds-tokens/roles.js`), la **forma** (`--ds-radius-*`, `--ds-border-width`, `--ds-motion-*`), los **estilos de texto** (`--ds-type-*`) y el **espaciado** (`--ds-space-*`), nunca un paso de la paleta ni las escalas globales (`--ds-globals-*`; `check:components` falla).

Cada componente publica una API CSS pequeña: propiedades `--ds-<nombre>--<propiedad>` documentadas con `@cssprop` en el JSDoc del componente (llegan a `custom-elements.json`, al README y a Storybook). El resto son ayudantes privados `--_<nombre>-<qué>`. Los estilos son estáticos: variantes y estados son selectores `:host([variant="x"])` sobre props reflejadas, nunca un `<style>` reconstruido en cada render.

---

## Convenciones de nomenclatura

| Elemento               | Convención                      | Ejemplo                   |
| ---------------------- | ------------------------------- | ------------------------- |
| Paquetes npm           | `@karinmelissa/ds-{name}`       | `@karinmelissa/ds-button` |
| Archivos de componente | PascalCase                      | `Button.tsx`              |
| Archivos de tipos      | `{Name}.type.ts`                | `Button.type.ts`          |
| Archivos de estilos    | `{name}.style.ts` en `src/css/` | `button.style.ts`         |
| Archivos de tests      | `{Name}.spec.tsx`               | `Alert.spec.tsx`          |
| Hooks                  | prefijo `use*`                  | `useSelectDropdown`       |

---
"@karinmelissa/ds-button": patch
"@karinmelissa/ds-checkbox": patch
"@karinmelissa/ds-chip": patch
"@karinmelissa/ds-input": patch
---

Corrige custom properties que apuntaban a tokens inexistentes y por eso no tenían efecto:

- ds-button: el borde en hover y en active ahora usa `--ds-button--border-color-hover` y `--ds-button--border-color-active` (antes caía al color del texto). Se quitan variables internas sin uso (`--padding-*`, `--min-height`, `--font-family`).
- ds-chip: el anillo de foco con teclado vuelve a verse (rol v2 `--ds-color-focus-ring`, con `--ds-primary-color-700` como respaldo).
- ds-checkbox: interlineado de la etiqueta de 20px.
- ds-input: peso de fuente `--ds-globals-font-weight-regular-400`.

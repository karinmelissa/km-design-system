---
"@karinmelissa/ds-modal": minor
---

`open` ahora es `false` por defecto: un `<ds-modal>` sin atributos ya no se abre ni bloquea la página al cargar. Para abrirlo, agrega el atributo `open` o asigna `modal.open = true`.

Se elimina el export `./modal.styles`, que solo contenía un `:host {}` vacío.
